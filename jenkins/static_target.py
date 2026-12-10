"""Serve the repository's deployable folder temporarily for local CI tests."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

# Expose only docs and keep a repository-style URL prefix.
target = Path(".ci/public")
target.mkdir(parents=True, exist_ok=True)
(target / "qa-helpdesk").symlink_to(Path("docs").resolve(), target_is_directory=True)
handler = partial(SimpleHTTPRequestHandler, directory=str(target))
with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
    Path(".ci/url").write_text(f"http://127.0.0.1:{server.server_port}/qa-helpdesk/")
    server.serve_forever()
