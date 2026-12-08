# test-pr-guard

用来验证 `thejoeymills/pr-guard@v1` 能否在**另一个仓库**里审查 PR。

开 PR 后会看到：
- `pr-guard` job 变红（因为 test 分支里故意写了假密钥和 SQL 拼接）
- PR 下面出现一条 review 评论
