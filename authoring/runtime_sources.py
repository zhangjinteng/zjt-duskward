"""Check cached authoring inputs against the current runtime asset tree."""
from hashlib import sha256
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def verify_sources(sources, *, prefix_only=False):
    """Cast records store the manifest prefix, motion and GLB store all 64 digits."""
    files = json.loads((ROOT/'src/config/solo-assets.json').read_text())['files']
    for path, expected in sources.items():
        message = f'Stale source {path}. Regenerate the authoring inputs.'
        if path not in files:
            raise ValueError(message)
        prefix, size = files[path]
        if not expected.startswith(prefix):
            raise ValueError(message)
        file = ROOT/'public/play'/(prefix+path)
        if not file.is_file() or file.stat().st_size != size:
            raise ValueError(message)
        digest = sha256(file.read_bytes()).hexdigest()
        if not digest.startswith(prefix) or expected != (prefix if prefix_only else digest):
            raise ValueError(message)


def cast_sources():
    records = json.loads((ROOT/'authoring/output/cast/input/sources.json').read_text())
    verify_sources({item['path']: item['hash'] for item in records.values()}, prefix_only=True)
    return records
