# Exact two-hook source patch (after fresh source read)

In the existing `LandingPages.gs` function `matrixLandingEdit_(e)`, immediately after its existing Virtual Care edit hook, insert exactly once:

```js
if(typeof matrixWellnessGuidesEditV1_==='function'&&matrixWellnessGuidesEditV1_(e))return true;
```

In the existing `matrixLandingCandidate_(ss)` function, after `matrixVirtualCareAppendV1_(ss,s)` and before `return MATRIX_LANDING_CORE_V1.cleanSnapshot(s)`, insert exactly once:

```js
if(typeof matrixWellnessGuidesAppendV1_==='function')matrixWellnessGuidesAppendV1_(ss,s);
```

Do not edit any trigger, key, existing 542 Virtual Care records, source mode, or shared limit. Existing `MatrixWellnessGuides.gs` sourceEnabled:false is the initial stage gate. Run `matrixWellnessGuidesReadOnlyPreviewV1` once, require `{valid:true,contentFields:339,sourceEnabled:false,externalWrites:0}`. Later only with both pages tested, enable `sourceEnabled:true` and read back the new feed revision; stop if total snapshot length reaches existing cap.

Add the public backend web methods from `matrixLandingPages.web.ADDITIVE_PATCH.js` only after fresh whole-file read. Add registry routes to the existing `matrixLandingProtocol.js` with exact paths /virtual-care-options and /compare-wellness-plans after duplicate absence check; do not alter old entries.
