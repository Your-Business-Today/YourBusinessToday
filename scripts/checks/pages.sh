#!/usr/bin/env bash
# Opens every agreed page in a browser, on a desktop and a phone, on made-up
# data, as the step of the same name in .github/workflows/ci.yml does, and
# refuses a page the work changes that nothing was agreed about.
#
#   scripts/checks/pages.sh [the commit the work started from]
#
# The site it opens reads a stand-in database on this machine alone, so no
# database anyone uses is touched and no secret is read. The browser is
# Playwright's Chromium: a cloud session has it already, and on any other
# machine `npx playwright install chromium` fetches it. Where there is none the
# check is named in the file NOT_CHECKED_HERE names and the checks go on.

set -euo pipefail

readonly cannotBeHadHere=69
readonly notCheckedHere="${NOT_CHECKED_HERE:-/dev/stderr}"

status=0
node scripts/pages/check-pages.mjs "$@" || status=$?
if [ "$status" -eq "$cannotBeHadHere" ]; then
	echo "the pages as a person sees them, for want of a browser to open them in" >> "$notCheckedHere"
	exit 0
fi
exit "$status"
