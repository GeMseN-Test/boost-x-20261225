# Boost X 25 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261223-2000.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)
[![make.fun entry](https://make.fun/badge/boost-x-daily-20261223-2000/GeMseN-Test/boost-x-20261225.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261223-2000/GeMseN-Test/boost-x-20261225/rank.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261223-2000/GeMseN-Test/boost-x-20261225/reward.svg)](https://make.fun/bounty/boost-x-daily-20261223-2000)

Four quote posts from @xroot80 for the make.fun Boost X bounty. Organic only — no bought engagement, no pods, no second accounts.

- https://x.com/xroot80/status/2136182339965206898
- https://x.com/xroot80/status/2136182354188103820
- https://x.com/xroot80/status/2136182368083796044
- https://x.com/xroot80/status/2136182382428340545

## What they quote

- The make.fun "Bring the most people" thread, and Pietro Romeo's AI Trainer post (around $39K).
- BroFri's maze speedrun post, and BroFri's route planner post ($2,294).

## Run it

```sh
node main.ts
```

`main.ts` reads `POSTS.json` next to itself and validates it: an object with a `posts` array of 1–4 items, each a string matching `https://x.com/<handle>/status/<id>` with a status id of at least 15 digits, no duplicate URLs or status ids, all posts from the same handle (case-insensitive), and the handle is not `makefunai`. When the `MAKEFUN_OUTPUT_DIR` environment variable is set, it creates that directory if needed and copies `POSTS.json` into it. It then prints a summary with the post count, the handle, and the list of URLs.

## License

MIT
