#!/usr/bin/env python3
"""Serve the local dist build. Run npm run build, then python3 serve.py --port 8080."""
import argparse
import http.server
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent / "dist"
EXTRA_TYPES = {
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".pack": "application/octet-stream",
    ".bin": "application/octet-stream",
    ".mp3": "audio/mpeg",
    ".ttf": "font/ttf",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".webmanifest": "application/manifest+json",
}


def byte_range(value, size):
    """Return inclusive bounds for a single range, or None for a full response."""
    match = re.fullmatch(r"bytes=(\d*)-(\d*)", value.strip(), re.IGNORECASE)
    if not match or not any(match.groups()):
        return None
    first, last = match.groups()
    start = int(first) if first else max(size - int(last), 0)
    end = min(int(last), size - 1) if first and last else size - 1
    if start > end:
        raise ValueError("Unsatisfiable byte range")
    return start, end


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_file(self):
        path = Path(self.translate_path(self.path))
        if path.is_dir():
            path = path / "index.html"
        path = path.resolve()
        if ROOT not in path.parents or not path.is_file():
            self.send_error(404, "Not Found")
            return

        size = path.stat().st_size
        try:
            bounds = byte_range(self.headers.get("Range", ""), size) if self.command == "GET" else None
        except ValueError:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return
        start, end = bounds or (0, size - 1)
        content_type = EXTRA_TYPES.get(path.suffix.lower()) or self.guess_type(str(path))
        self.send_response(206 if bounds else 200)
        self.send_header("Content-Type", content_type)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(end - start + 1))
        self.send_header("Cache-Control", "no-cache")
        if bounds:
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.end_headers()
        if self.command == "HEAD":
            return

        with path.open("rb") as stream:
            stream.seek(start)
            remaining = end - start + 1
            while remaining > 0:
                chunk = stream.read(min(65536, remaining))
                if not chunk:
                    break
                self.wfile.write(chunk)
                remaining -= len(chunk)

    do_GET = send_file
    do_HEAD = send_file

    def do_POST(self):
        self.send_error(405, "Method Not Allowed")


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--port", type=int, default=8080)
    ap.add_argument("--host", default="127.0.0.1")
    args = ap.parse_args()
    if ROOT.is_symlink() or not (ROOT / "index.html").is_file():
        ap.error("请先在项目根目录运行 npm run build，生成 dist/index.html")
    with http.server.ThreadingHTTPServer((args.host, args.port), Handler) as server:
        print(f"Duskward 预览 http://{args.host}:{server.server_port}/  ({ROOT})")
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
