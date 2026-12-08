#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
out=${1:-"$PWD/out"}
mkdir -p "$out"
out=$(cd "$out" && pwd)
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT HUP INT TERM
pkg=$work/deb
root=$pkg/usr/lib/atlas-human
mkdir -p "$pkg/DEBIAN" "$root/assets" "$pkg/usr/bin" "$pkg/usr/share/applications" "$pkg/usr/share/icons/hicolor/scalable/apps"
cp -R dist/. "$root/assets/"
# The desktop edition has no service worker and includes all assets from install time.
sed -i '/<link rel="manifest"/s@<link rel="manifest" href="./app.webmanifest">@@;s@<script type="module" src="./offline.js"></script>@@;s@<span id="offlineStatus" role="status"></span>@<span>OFFLINE DESKTOP EDITION</span>@' "$root/assets/index.html"
rm -f -- "$root/assets/offline.js" "$root/assets/sw.js" "$root/assets/app.webmanifest"
# Restrict the renderer to packaged assets. External source links are handled
# as intentional user navigation by GTK, not automatically by the renderer.
sed -i '/<head>/s@<head>@<head><meta http-equiv="Content-Security-Policy" content="default-src \x27self\x27; script-src \x27self\x27 \x27unsafe-inline\x27 \x27wasm-unsafe-eval\x27; style-src \x27self\x27 \x27unsafe-inline\x27; img-src \x27self\x27 data: blob:; connect-src \x27self\x27; object-src \x27none\x27; base-uri \x27none\x27">@' "$root/assets/index.html"
cc -std=c17 -Wall -Wextra -Wpedantic -Werror -O2 -o "$root/atlas-human" desktop/atlas-human.c \
  -Wl,-z,relro,-z,now -l:libwebkit2gtk-4.1.so.0 -l:libjavascriptcoregtk-4.1.so.0 -l:libgtk-3.so.0 -l:libgio-2.0.so.0 -l:libgobject-2.0.so.0 -l:libglib-2.0.so.0
"$root/atlas-human" --verify-assets
install -m 0644 desktop/atlas-human.desktop "$pkg/usr/share/applications/atlas-human.desktop"
install -m 0644 dist/icon.svg "$pkg/usr/share/icons/hicolor/scalable/apps/atlas-human.svg"
install -m 0755 desktop/atlas-human-create-shortcut "$pkg/usr/bin/atlas-human-create-shortcut"
ln -s ../lib/atlas-human/atlas-human "$pkg/usr/bin/atlas-human"
arch=$(dpkg --print-architecture)
cat > "$pkg/DEBIAN/control" <<CONTROL
Package: atlas-human
Version: 0.2.0
Section: education
Priority: optional
Architecture: $arch
Depends: libwebkit2gtk-4.1-0 (>= 2.40), libjavascriptcoregtk-4.1-0 (>= 2.40), libgtk-3-0 (>= 3.24) | libgtk-3-0t64 (>= 3.24), libc6 (>= 2.34)
Maintainer: Atlas Human contributors
Description: Offline interactive 3D anatomy workbench
 Native GTK desktop app with selectable anatomy, dissection and study tools.
CONTROL
if command -v desktop-file-validate >/dev/null 2>&1; then desktop-file-validate "$pkg/usr/share/applications/atlas-human.desktop"; fi
dpkg-deb --root-owner-group -b "$pkg" "$out/atlas-human_0.2.0_$arch.deb"
portable=$work/atlas-human-linux-$arch
mkdir -p "$portable"
cp -R "$root/." "$portable/"
cp desktop/install-for-me.sh "$portable/install-for-me.sh"
cp desktop/atlas-human.desktop "$portable/atlas-human.desktop"
cp dist/icon.svg "$portable/atlas-human.svg"
chmod +x "$portable/install-for-me.sh"
tar -C "$work" -czf "$out/atlas-human-linux-$arch.tar.gz" "atlas-human-linux-$arch"
