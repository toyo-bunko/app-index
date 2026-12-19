#!/usr/bin/env zsh
# Send dist/ to https://toyobunko-lab.jp/app/.
#
#   zsh scripts/deploy.zsh           dry run (default): lists the files, writes nothing
#   zsh scripts/deploy.zsh --apply   sends the files
#
# Needs: op (1Password CLI), jq, sshpass, rsync, and a finished `npm run build`.
# The destination is shared with the databases, so --delete must never be added.
set -euo pipefail
cd "${0:A:h}/.."

dry=(-n)
[[ "${1:-}" == "--apply" ]] && dry=()

[[ -f dist/index.html && -f dist/en/index.html ]] || { print -u2 "dist/ is missing. Run npm run build first."; exit 1 }
for f in dist/*(DN:t); do
  case "$f" in
    index.html|en|_index) ;;
    *) print -u2 "Unexpected item in dist/: $f"; exit 1 ;;
  esac
done

item=$(op item get "Sakura deploy tatara" --format=json)
field() { print -r -- "$item" | jq -r --arg l "$1" '.fields[] | select(.label == $l) | .value' }
host=$(field host); user=$(field username); port=$(field port); www=$(field www)
# The item describes the epidemic application; this page goes one level up.
[[ "${www%/}" == "~/www/app/epidemic" ]] || { print -u2 "Unexpected destination in 1Password."; exit 1 }
export SSHPASS="$(field password)"
unset item

# No -p and no directory times: the attributes of the shared app/ folder stay as they are.
sshpass -e rsync -rltvi --omit-dir-times $dry -e "ssh -o StrictHostKeyChecking=yes -p ${port:-22}" dist/ "$user@$host:www/app/"
unset SSHPASS
(( ${#dry} )) && print "Dry run only. Nothing was sent." || print "Sent."
