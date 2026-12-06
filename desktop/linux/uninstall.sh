#!/bin/sh
# Muse4AI for Linux - takes this copy out of the application menu, the PATH and the session's autostart.
# Only entries that point into this folder are removed; another copy on the machine keeps its own.
# Your data (~/.config/MuseStudio: accounts, queue, employees, settings) is kept. Delete this folder yourself after.
set -eu

dir_of() {
  case $1 in
    /*/*) printf '%s\n' "${1%/*}" ;;
    /*) printf '/\n' ;;
    */*) printf '%s\n' "${1%/*}" ;;
    *) printf '.\n' ;;
  esac
}
here=$(CDPATH= cd -- "$(dir_of "$0")" && pwd -P)
say() { printf '%s\n' "$@"; }
exec_arg() {
  case $1 in
    *[!A-Za-z0-9_+,./:@=-]*)
      printf '"%s"' "$(printf '%s' "$1" | sed -e 's/[\\"`$]/\\&/g' -e 's/\\/\\\\/g' -e 's/%/%%/g')"
      ;;
    *) printf '%s' "$1" ;;
  esac
}

for a in "$@"; do
  case $a in
    --help | -h)
      sed -n '2,4p' "$0" | sed 's/^# \{0,1\}//'
      exit 0
      ;;
    *)
      printf 'uninstall.sh: unknown option: %s (try --help)\n' "$a" >&2
      exit 1
      ;;
  esac
done
[ -n "${HOME-}" ] || { printf 'uninstall.sh: HOME is not set\n' >&2; exit 1; }

mine=$(exec_arg "$here/muse4ai")
# A desktop entry is this copy's when its Exec line starts with this copy's launcher.
remove_entry() {
  if [ -f "$1" ] && grep -qF -- "Exec=$mine" "$1"; then
    rm -f "$1"
    say "Removed $1"
  elif [ -f "$1" ]; then
    say "Kept $1 (it belongs to another copy of Muse4AI)"
  fi
}
remove_entry "${XDG_DATA_HOME:-$HOME/.local/share}/applications/muse4ai.desktop"
remove_entry "${XDG_CONFIG_HOME:-$HOME/.config}/autostart/muse4ai.desktop"

link=$HOME/.local/bin/muse4ai
if [ -L "$link" ]; then
  if [ "$(readlink "$link")" = "$here/bin/muse4ai" ]; then
    rm -f "$link"
    say "Removed $link"
  else
    say "Kept $link (it points to another copy of Muse4AI)"
  fi
fi

say "" "Your data is kept in ${XDG_CONFIG_HOME:-$HOME/.config}/MuseStudio" \
  "Quit Muse4AI if it is running ($here/muse4ai --quit), then delete this folder: $here"
