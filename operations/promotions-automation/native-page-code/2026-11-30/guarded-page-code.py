#!/usr/bin/env python3
"""Prepare or verify the two-line native page-code addition against exact baseline hashes.

This utility never talks to Wix or GitHub. A prepared file is not proof of installation.
"""
import argparse
import hashlib
import json
from pathlib import Path


def sha(data):
    return hashlib.sha256(data).hexdigest()


def utf16_length(source):
    return len(source.encode('utf-16-le')) // 2


def prepare(data, page, patch):
    if sha(data) != page['baseline_sha256']:
        raise ValueError('Baseline SHA-256 differs; no source change is permitted.')
    source = data.decode('utf-8')
    if utf16_length(source) != page['baseline_utf16_characters']:
        raise ValueError('Baseline character length differs.')
    prefix = patch['prepend_exact']
    marker = page['on_ready_marker']
    addition = page['insert_immediately_after_marker']
    if prefix.rstrip('\n') in source or addition.strip() in source:
        raise ValueError('Promotion import or call already exists; do not apply the patch twice.')
    if source.count(marker) != 1:
        raise ValueError('Expected exactly one approved onReady marker.')
    changed = prefix + source.replace(marker, marker + addition, 1)
    result = changed.encode('utf-8')
    verify(result, page, patch)
    return result


def verify(data, page, patch):
    source = data.decode('utf-8')
    prefix = patch['prepend_exact']
    marker = page['on_ready_marker']
    addition = page['insert_immediately_after_marker']
    if not source.startswith(prefix):
        raise ValueError('First-line import is not exact.')
    if source.count(prefix.rstrip('\n')) != 1:
        raise ValueError('Expected exactly one promotion import.')
    if source.count(addition.strip()) != 1:
        raise ValueError('Expected exactly one page-specific initialization call.')
    remainder = source[len(prefix):]
    if remainder.count(marker + addition) != 1:
        raise ValueError('Initialization call does not immediately follow the approved onReady brace.')
    restored = remainder.replace(marker + addition, marker, 1).encode('utf-8')
    if sha(restored) != page['baseline_sha256']:
        raise ValueError('Removing only the two additions does not restore the exact baseline.')
    if utf16_length(source) != page['expected_updated_utf16_characters']:
        raise ValueError('Updated character length differs.')
    expected = page.get('expected_updated_sha256')
    if expected and sha(data) != expected:
        raise ValueError('Updated source SHA-256 differs.')
    return {'page_key':page['page_key'],'page_id':page['page_id'],'updated_sha256':sha(data),
        'updated_utf16_characters':utf16_length(source),'restored_baseline_sha256':sha(restored),
        'exact_two_additions_only':True}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['prepare','verify'])
    parser.add_argument('--page', required=True)
    parser.add_argument('--input', required=True, type=Path)
    parser.add_argument('--output', type=Path)
    parser.add_argument('--manifest', type=Path, default=Path(__file__).with_name('PATCH-MANIFEST.json'))
    args = parser.parse_args()
    manifest = json.loads(args.manifest.read_text(encoding='utf-8'))
    choices = [p for p in manifest['pages'] if p['page_key'] == args.page or p['page_id'] == args.page]
    if len(choices) != 1:
        raise ValueError('Unknown or ambiguous page identifier.')
    page = choices[0]
    data = args.input.read_bytes()
    if args.action == 'prepare':
        if not args.output:
            raise ValueError('--output is required for preparation.')
        data = prepare(data, page, manifest['patch'])
        args.output.parent.mkdir(parents=True, exist_ok=True)
        with args.output.open('xb') as file:
            file.write(data)
    print(json.dumps(verify(data, page, manifest['patch']), indent=2))


if __name__ == '__main__':
    main()
