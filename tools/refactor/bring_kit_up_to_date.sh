#!/usr/bin/env bash
# Brings this repository up to the kit's released version: the first step of a refactor round and of end of day,
# so no repository is left behind on an old kit. Compares the version the repository carries
# (tools/refactor/kit-version) with VERSION on the kit's main, never its staging. Level: says so in one line.
# Behind: runs the bootstrap from that main here, and says to commit the carry as its own commit before any
# other step. Ahead of main (the kit itself): left as it is, never carried backwards. Exits 0 in each case, and 69 when the kit's main cannot be read from this machine. Usage:
#   tools/refactor/bring_kit_up_to_date.sh
set -euo pipefail

KIT_REPOSITORY="${PROJECT_PROCESS_KIT_REPOSITORY:-https://github.com/Your-Business-Today/project-process}"
KIT_RELEASE_BRANCH="main"
CANNOT_READ_THE_KIT=69
ROOT="$(git rev-parse --show-toplevel)"
CARRIED_VERSION_FILE="$ROOT/tools/refactor/kit-version"

carriedVersion="none"
[ -f "$CARRIED_VERSION_FILE" ] && carriedVersion="$(cat "$CARRIED_VERSION_FILE")"

releasedKit="$(mktemp -d)/project-process"
trap 'rm -rf "$(dirname "$releasedKit")"' EXIT
if ! git clone --quiet --depth 1 --branch "$KIT_RELEASE_BRANCH" "$KIT_REPOSITORY" "$releasedKit" 2>/dev/null; then
  echo "Cannot read the kit's $KIT_RELEASE_BRANCH, so cannot tell whether kit v$carriedVersion is the latest. Say so in the report and go on."
  exit "$CANNOT_READ_THE_KIT"
fi
releasedVersion="$(cat "$releasedKit/VERSION")"

if [ "$carriedVersion" = "$releasedVersion" ]; then
  echo "On kit v$releasedVersion, the latest released."
  exit 0
fi

newerOfTheTwo="$(printf '%s\n%s\n' "$carriedVersion" "$releasedVersion" | sort -V | tail -n 1)"
if [ "$newerOfTheTwo" = "$carriedVersion" ]; then
  echo "On kit v$carriedVersion, ahead of the released v$releasedVersion (the kit's own repository, or a carry not yet released): left as it is."
  exit 0
fi

echo "On kit v$carriedVersion, behind the released v$releasedVersion: bringing it up from the kit's $KIT_RELEASE_BRANCH."
bash "$releasedKit/bootstrap.sh" --kit "$releasedKit" --repo "$ROOT"
echo "Brought up to kit v$releasedVersion. Commit the carry on its own, \"Carry kit $releasedVersion\", before any other step."
