#!/usr/bin/env bash
# Run as the website owner. The bare repo and deployment state must be outside the web root.
set -euo pipefail
: "${DEPLOY_DIR:?private deployment directory required}"
: "${WEB_ROOT:?website directory required}"
rev=${1:?expected release commit required}
digest=${2:?expected SHA256SUMS checksum required}
[[ $rev =~ ^[0-9a-f]{40}$ && $digest =~ ^[0-9a-f]{64}$ ]]
cd "$DEPLOY_DIR"
state=$PWD
root=$(cd "$WEB_ROOT" && pwd -P)
[[ $root != / && $state != "$root" && $state != "$root/"* ]]
exec 9>.deploy.lock
flock -n 9
git -C releases.git fsck --connectivity-only --no-dangling
git -C releases.git merge-base --is-ancestor "$rev" refs/heads/release
[[ $(git -C releases.git rev-parse "$rev^{commit}") = "$rev" ]]
stage=$(mktemp -d "$state/staging.XXXXXXXX")
trap 'rm -rf -- "$stage"' EXIT
mkdir "$stage/site"
git -C releases.git archive "$rev" | tar -x -C "$stage/site"
(
  cd "$stage/site"
  test -s index.html
  test -z "$(find . -type l -print -quit)"
  test -z "$(find . -mindepth 1 -maxdepth 1 ! -name index.html ! -name crest.svg ! -name app ! -name art ! -name assets ! -name fonts ! -name play -print -quit)"
  find . -type f -printf '%P\0' | LC_ALL=C sort -z | xargs -0 sha256sum > ../files.sha
)
echo "$digest  $stage/files.sha" | sha256sum -c -
cd "$root"
previous=$(cat "$state/live-commit")
[[ $previous =~ ^[0-9a-f]{40}$ ]]
sha256sum --quiet -c "$state/SHA256SUMS"
# Keep older hashed files for tabs that still import modules from the previous version.
rsync -rtc --exclude=/index.html "$stage/site/" ./
grep -v '  index.html$' "$stage/files.sha" | sha256sum --quiet -c -
[[ $(stat -c %d .) = "$(stat -c %d "$stage")" ]]
cp -p index.html "$stage/previous.html"
cp "$state/SHA256SUMS" "$state/$previous.sha"
mv -T "$stage/site/index.html" index.html
if ! sha256sum --quiet -c "$stage/files.sha"; then
  mv -T "$stage/previous.html" index.html
  exit 1
fi
echo "$rev" > "$stage/live-commit"
mv -T "$stage/files.sha" "$state/SHA256SUMS"
mv -T "$stage/live-commit" "$state/live-commit"
printf 'Verified %s files for %s\n' "$(wc -l < "$state/SHA256SUMS")" "$rev"
