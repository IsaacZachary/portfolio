#!/usr/bin/env python3
"""Writes offline-manifest.json: every file the 'Save site offline' button caches.
Run before each deploy that adds images, docs or content files. Videos are left out (too large)."""
import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXT = ('.webp', '.png', '.jpg', '.jpeg', '.svg', '.js', '.mjs', '.pdf', '.json', '.ico', '.woff2')
DIRS = ['assets/v2', 'assets/vendor/pdfjs', 'docs', 'pdf']
files, total = [], 0
for d in DIRS:
    for base, _, names in os.walk(os.path.join(ROOT, d)):
        for n in sorted(names):
            if n.lower().endswith(EXT):
                p = os.path.join(base, n); total += os.path.getsize(p)
                files.append('/' + os.path.relpath(p, ROOT).replace(os.sep, '/'))
files = ['/', '/index.html', '/manifest.webmanifest', '/favicon.ico'] + sorted(set(files))
json.dump({'bytes': total, 'files': files}, open(os.path.join(ROOT, 'offline-manifest.json'), 'w'), separators=(',', ':'))
print(len(files), 'files,', round(total / 1e6, 1), 'MB')
