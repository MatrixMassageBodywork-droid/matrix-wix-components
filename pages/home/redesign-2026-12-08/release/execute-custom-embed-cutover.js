async function () {
  function fileJson(name) {
    const entry = files.find((item) => item.path === name);
    if (!entry || entry.encoding === 'base64') {
      throw new Error('Missing plain JSON execution file: ' + name);
    }
    return JSON.parse(entry.content);
  }

  const manifest = fileJson('CUSTOM-EMBED-RELEASE-MANIFEST.json');
  const context = fileJson('RELEASE-EXECUTION-CONTEXT.json');
  const expectedCommit = '2c0a0e740677d3e3ce5edefb19e0ecb4a63669c3';
  const expectedRendererHash = 'b0601a93624ef722b86783cd4e02b2af726e049a8209654b7a2c71516d742efc';
  if (context.phase !== 'PUBLISH_CONFIRMED_READY_FOR_EMBED_CUTOVER'
      || !context.finalVisualQaReceipt
      || !context.nativePublishReceipt
      || !context.publishedRevision
      || context.sourceCommit !== expectedCommit
      || manifest.sourceCommit !== expectedCommit
      || manifest.rendererSha256 !== expectedRendererHash) {
    return {
      status: 'NOT_EXECUTED_RELEASE_STATE_NOT_READY',
      mutations: 0,
      reason: 'Fill only confirmed final Preview and native Publish facts before this cutover.'
    };
  }

  function stable(value) {
    if (Array.isArray(value)) return '[' + value.map(stable).join(',') + ']';
    if (value && typeof value === 'object') {
      return '{' + Object.keys(value).sort().map((key) => JSON.stringify(key) + ':' + stable(value[key])).join(',') + '}';
    }
    return JSON.stringify(value);
  }

  function comparable(entity) {
    const result = {};
    const keys = ['id', 'revision', 'name', 'enabled', 'loadOnce', 'position', 'domain', 'pageFilter', 'embedData'];
    for (const key of keys) {
      if (Object.prototype.hasOwnProperty.call(entity, key)) result[key] = entity[key];
    }
    return result;
  }

  function exact(actual, expected) {
    return stable(comparable(actual)) === stable(comparable(expected));
  }

  async function readOne(id) {
    const response = await wix.request({
      scope: 'site',
      method: 'GET',
      url: 'https://www.wixapis.com/embeds/v1/custom-embeds/' + id
    });
    const entity = response.data && response.data.customEmbed;
    if (response.status !== 200 || !entity || entity.id !== id) {
      throw new Error('Unexpected GetCustomEmbed response for ' + id);
    }
    return entity;
  }

  const beforeById = new Map(manifest.allSixBefore.map((entity) => [entity.id, entity]));
  const afterById = new Map(manifest.allSixExpectedAfter.map((entity) => [entity.id, entity]));
  const allIds = [...beforeById.keys()];
  if (allIds.length !== 6 || manifest.orderedPatches.length !== 3) {
    throw new Error('Expected exactly six guarded reads and three owned patches.');
  }
  const reads = await Promise.allSettled(allIds.map(readOne));
  const preflight = reads.map((result, index) => {
    const id = allIds[index];
    if (result.status !== 'fulfilled') return { id, state: 'READ_FAILED', error: String(result.reason) };
    return {
      id,
      state: exact(result.value, beforeById.get(id)) ? 'EXACT_BEFORE' : exact(result.value, afterById.get(id)) ? 'EXACT_AFTER' : 'DRIFT',
      revision: result.value.revision
    };
  });
  if (preflight.some((row) => row.state === 'DRIFT' || row.state === 'READ_FAILED')) {
    return { status: 'STOP_PREWRITE_DRIFT_OR_READ_FAILURE', mutations: 0, preflight };
  }
  const targetIds = manifest.orderedPatches.map((patch) => patch.id);
  const targetStates = preflight.filter((row) => targetIds.includes(row.id));
  if (targetStates.every((row) => row.state === 'EXACT_AFTER')) {
    return { status: 'ALREADY_APPLIED_AND_VERIFIED_NO_REPEAT', mutations: 0, preflight };
  }
  if (targetStates.some((row) => row.state === 'EXACT_AFTER')) {
    return { status: 'STOP_PRIOR_PARTIAL_CUTOVER_RECONCILE_RECEIPT', mutations: 0, preflight };
  }

  const results = [];
  for (const patch of manifest.orderedPatches) {
    let fresh;
    try {
      fresh = await readOne(patch.id);
    } catch (error) {
      return { status: 'STOP_FRESH_GUARD_READ_FAILED', completed: results, nextId: patch.id, error: String(error) };
    }
    if (!exact(fresh, beforeById.get(patch.id))) {
      return { status: 'STOP_CONCURRENT_DRIFT', completed: results, nextId: patch.id, actualRevision: fresh.revision };
    }
    // Body changes only HTML. Its pageFilter is deliberately omitted because that field is read-only.
    const patchBody = JSON.parse(JSON.stringify(patch.body));
    patchBody.customEmbed.revision = fresh.revision;
    if (Object.prototype.hasOwnProperty.call(patchBody.customEmbed, 'pageFilter')) {
      throw new Error('Read-only pageFilter must not be sent in the PATCH body.');
    }
    let mutationResponse = null;
    let mutationError = null;
    try {
      mutationResponse = await wix.request({
        scope: 'site',
        method: 'PATCH',
        url: patch.url,
        body: patchBody
      });
    } catch (error) {
      mutationError = String(error);
    }
    // Read persistence even after a transport error; never repeat an uncertain mutation.
    let readback;
    try {
      readback = await readOne(patch.id);
    } catch (error) {
      return { status: 'STOP_UNCERTAIN_PERSISTENCE_DO_NOT_RETRY', completed: results, attemptedId: patch.id, mutationError, readbackError: String(error) };
    }
    if (!exact(readback, afterById.get(patch.id))) {
      return {
        status: 'STOP_PATCH_READBACK_MISMATCH',
        completed: results,
        attemptedId: patch.id,
        mutationError,
        actualRevision: readback.revision,
        stillExactBefore: exact(readback, beforeById.get(patch.id))
      };
    }
    const responseEntity = mutationResponse && mutationResponse.data && mutationResponse.data.customEmbed;
    results.push({
      id: patch.id,
      beforeRevision: fresh.revision,
      afterRevision: readback.revision,
      htmlExact: true,
      settingsAndHomeScopeExact: true,
      responseExact: responseEntity ? exact(responseEntity, afterById.get(patch.id)) : null,
      persistenceResolvedAfterTransportError: Boolean(mutationError),
      mutationError,
      expectedHtmlSha256: patch.afterHtmlSha256
    });
  }

  const finalReads = await Promise.allSettled(allIds.map(readOne));
  const finalVerification = finalReads.map((result, index) => ({
    id: allIds[index],
    verified: result.status === 'fulfilled' && exact(result.value, afterById.get(allIds[index])),
    revision: result.status === 'fulfilled' ? result.value.revision : null,
    protected: manifest.protectedIds.includes(allIds[index])
  }));
  return {
    status: finalVerification.every((row) => row.verified) ? 'THREE_EMBEDS_SAVED_VERIFIED_PUBLIC_QA_PENDING' : 'STOP_FINAL_READBACK_FAILURE',
    sourceCommit: manifest.sourceCommit,
    nativePublishedRevision: context.publishedRevision,
    rendererUrl: manifest.finalRendererUrl,
    mutationCount: results.length,
    results,
    finalVerification,
    publishedBrowserQaPerformedByThisFunction: false
  };
}
