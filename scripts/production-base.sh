#!/usr/bin/env bash
# 失败的发布标签不能成为下一次升级的基准。找不到成功记录时停止发布。
set -euo pipefail
repo=${GITHUB_REPOSITORY:-$(gh repo view --json nameWithOwner --jq .nameWithOwner)}
rows=$(gh api "repos/$repo/deployments?environment=github-pages&per_page=100" --jq '.[] | [.id,.sha] | @tsv')
while read -r id sha; do
  [[ -n "$id" ]] || break
  state=$(gh api "repos/$repo/deployments/$id/statuses?per_page=1" --jq '.[0].state')
  if [[ "$state" == success ]]; then
    git rev-parse --verify "$sha^{commit}"
    exit 0
  fi
done <<< "$rows"
echo '未找到可用的线上部署记录，请检查 GitHub Pages 部署状态和本地 Git 历史。' >&2
exit 1
