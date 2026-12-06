#!/bin/sh
# Makes site/icon-192.png and site/icon-512.png (the icons a phone shows when the site is
# added to the home screen) with the Chrome installed on this Mac. Run only if the mark changes.
set -e
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
python3 pwa/make-icons.py site/index.html "$tmp/icon.html"
for size in 192 512; do
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
    --hide-scrollbars --force-device-scale-factor=1 --window-size=$size,$size \
    --user-data-dir="$tmp/chrome" --screenshot="$PWD/site/icon-$size.png" "file://$tmp/icon.html"
done
rm -rf "$tmp"
