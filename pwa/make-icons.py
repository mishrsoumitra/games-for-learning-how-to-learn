"""Writes the page that pwa/make-icons.sh photographs to make site/icon-192.png and
site/icon-512.png: the school's mark (the tab icon the pages already use) on white, kept
inside the middle 58% so phones can crop it to a circle. Usage: make-icons.py site/index.html out.html"""
import re
import sys
import urllib.parse

html = open(sys.argv[1], encoding="utf-8").read()
match = re.search(r'<link rel="icon"[^>]*href="data:image/svg\+xml,([^"]+)"', html)
svg = urllib.parse.unquote(match.group(1)).replace(
    "<svg ", '<svg style="width:58vw;height:58vw" ', 1
)
page = (
    '<!doctype html><html><body style="margin:0;background:#fff;width:100vw;height:100vh;'
    'display:flex;align-items:center;justify-content:center;overflow:hidden">'
    + svg
    + "</body></html>"
)
open(sys.argv[2], "w", encoding="utf-8").write(page)
