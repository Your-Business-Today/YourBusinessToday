#!/usr/bin/env bash
# Puts what the page check saw on its pull request, so anyone can see each page
# without running it: the screenshots are kept in the repository under a ref of
# the pull request's own, refs/page-checks/pull-<number>, which is no branch, so
# nothing builds or deploys it and no clone fetches it, and the report is the one
# comment on the pull request that this script keeps up to date.
#
# GitHub's workflow runs it, in .github/workflows/ci.yml, with GH_TOKEN,
# GITHUB_REPOSITORY and PULL_REQUEST set. Nothing runs it on a person's machine:
# there the report and the screenshots are read in page-checks/.

set -euo pipefail

readonly outputFolder='page-checks'
readonly report="$outputFolder/report.md"
readonly screenshotsPlace='SCREENSHOTS/'
readonly commentOpening='<!-- pages as a person sees them -->'
readonly screenshotsRef="refs/page-checks/pull-${PULL_REQUEST}"

if [ ! -f "$report" ]; then
	echo "The page check wrote no report, so there is nothing to put on the pull request."
	exit 0
fi

keepTheScreenshots() {
	local folder
	folder="$(mktemp -d)"
	cp "$outputFolder"/*.png "$folder"/
	git -C "$folder" init --quiet
	git -C "$folder" add .
	git -C "$folder" -c user.name='page check' -c user.email='page-check@users.noreply.github.com' \
		commit --quiet --message "The pages of pull request ${PULL_REQUEST} as a person sees them"
	git -C "$folder" push --quiet --force "https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" "HEAD:${screenshotsRef}"
	git -C "$folder" rev-parse HEAD
}

writeTheComment() {
	local screenshotsCommit="$1" comment="$2"
	local screenshotsAddress="https://github.com/${GITHUB_REPOSITORY}/blob/${screenshotsCommit}/"
	{
		echo "$commentOpening"
		sed -E "s|src=\"${screenshotsPlace}([^\"]+)\"|src=\"${screenshotsAddress}\\1?raw=true\"|g" "$report"
	} > "$comment"
}

postTheComment() {
	local comment="$1" commentsAddress="repos/${GITHUB_REPOSITORY}/issues/${PULL_REQUEST}/comments" existingId
	existingId="$(gh api "${commentsAddress}?per_page=100" --jq "map(select(.body | startswith(\"${commentOpening}\"))) | first | .id // empty")"
	if [ -n "$existingId" ]; then
		gh api --method PATCH "repos/${GITHUB_REPOSITORY}/issues/comments/${existingId}" -F "body=@${comment}" --silent
		return 0
	fi
	gh api --method POST "$commentsAddress" -F "body=@${comment}" --silent
}

comment="$(mktemp)"
writeTheComment "$(keepTheScreenshots)" "$comment"
postTheComment "$comment"
cat "$comment" >> "${GITHUB_STEP_SUMMARY:-/dev/null}"
echo "The pages are on pull request ${PULL_REQUEST}, as its comment and under ${screenshotsRef}."
