#!/bin/sh
set -eu
src=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
dest=$HOME/.local/opt/atlas-human
apps=${XDG_DATA_HOME:-"$HOME/.local/share"}/applications
desktop=
if command -v xdg-user-dir >/dev/null 2>&1; then desktop=$(xdg-user-dir DESKTOP); fi
if [ -z "$desktop" ] || [ "$desktop" = "$HOME" ]; then desktop=$HOME/Desktop; fi
if [ -e "$dest" ] || [ -L "$dest" ] || [ -e "$desktop/Atlas-Human.desktop" ] || [ -L "$desktop/Atlas-Human.desktop" ] || [ -e "$apps/atlas-human.desktop" ] || [ -L "$apps/atlas-human.desktop" ]; then
  printf 'Atlas Human or a shortcut already exists. No files were changed.\n' >&2; exit 1
fi
"$src/atlas-human" --verify-assets
# Desktop Entry Exec requires a double-quoted absolute executable path. Reject
# characters requiring additional escaping rather than writing an ambiguous command.
case "$dest" in *[\$\`\\\"%]* ) printf 'Unsupported characters in install path.\n' >&2; exit 1;; esac
mkdir -p -- "$dest/assets" "$apps" "$desktop"
install -m 0755 -- "$src/atlas-human" "$dest/atlas-human"
install -m 0644 -- "$src/atlas-human.svg" "$dest/atlas-human.svg"
cp -R -- "$src/assets/." "$dest/assets/"
awk -v path="$dest" '
  /^Exec=/ {print "Exec=\"" path "/atlas-human\""; next}
  /^Icon=/ {print "Icon=" path "/atlas-human.svg"; next}
  {print}
' "$src/atlas-human.desktop" > "$apps/atlas-human.desktop"
install -m 0755 -- "$apps/atlas-human.desktop" "$desktop/Atlas-Human.desktop"
if command -v gio >/dev/null 2>&1; then gio set "$desktop/Atlas-Human.desktop" metadata::trusted true >/dev/null 2>&1 || :; fi
printf 'Installed Atlas Human. Desktop shortcut: %s\n' "$desktop/Atlas-Human.desktop"
