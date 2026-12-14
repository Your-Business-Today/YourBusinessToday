#!/usr/bin/env bash
# Fetches a shut-down system's export zip from the signed link in EXPORT_LINK and unzips it into the folder
# named, for tools/legacy_archive. A dropped transfer carries on from where it stopped.
set -euo pipefail

export_folder="$1"
zip_file="$RUNNER_TEMP/export.zip"

curl --fail --location --silent --show-error \
  --retry 8 --retry-all-errors --retry-delay 10 --continue-at - \
  --output "$zip_file" "$EXPORT_LINK"

echo "Fetched $(stat -c %s "$zip_file") bytes."
mkdir -p "$export_folder"
unzip -q "$zip_file" -d "$export_folder"
rm "$zip_file"
echo "Unzipped into $export_folder:"
ls "$export_folder"
