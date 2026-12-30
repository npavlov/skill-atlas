#!/bin/zsh
set -eu
cd -- "${0:A:h}"
python3 - "$@" <<'PY'
import json
import os
import subprocess
import sys
import time
import urllib.request
from pathlib import Path

url = 'http://127.0.0.1:18761/'
directory = Path.cwd() / 'app'

def is_running():
    try:
        with urllib.request.urlopen(url + 'manifest.webmanifest', timeout=1) as response:
            return json.load(response).get('name') == 'Skills Atlas — CTO Learning Paths'
    except (OSError, ValueError):
        return False

if not is_running():
    process = subprocess.Popen(
        [sys.executable, '-m', 'http.server', '18761', '--bind', '127.0.0.1', '--directory', str(directory)],
        cwd=str(directory), stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        start_new_session=True, close_fds=True,
    )
    for attempt in range(40):
        if is_running():
            break
        if process.poll() is not None:
            break
        time.sleep(0.1)
    if not is_running():
        sys.exit('Could not open Skills Atlas on port 18761. Check whether another application is using this port.')
print(url, flush=True)
if '--serve-only' not in sys.argv:
    subprocess.run(['open', url], check=True)
PY
