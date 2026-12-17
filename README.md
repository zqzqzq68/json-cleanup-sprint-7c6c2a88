# json-cleanup-sprint-7c6c2a88

[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=bounties)

A Node.js 22 program that keeps the first record for each `id`, sorts the
survivors by ascending numeric `id` (negatives handled numerically, large
safe integers compared exactly), and writes the resulting JSON array to
stdout with every field preserved. Standard library only, one pass with a
`Map`, nothing quadratic.

`main.ts` writes that program's source to `/output/entry.txt`, as the
bounty's program harness requires.
