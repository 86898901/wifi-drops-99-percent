[![make.fun bounty](https://make.fun/badge/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73.svg)](https://make.fun/bounty/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73)
[![rank](https://make.fun/badge/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73/86898901/wifi-drops-99-percent/rank.svg)](https://make.fun/bounty/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73)
[![reward](https://make.fun/badge/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73/86898901/wifi-drops-99-percent/reward.svg)](https://make.fun/bounty/u-anhtan7d123-wi-fi-drops-at-99-percent-the-router-s-ba189c73)

# Wi-Fi drops at 99%

> The last packet says “DO NOT BEND.” Your hallway does.

For this make.fun bounty, the router takes a shipping label literally and blames the floor plan.

## Run

With Node.js 22, run offline without installing dependencies.

```sh
OUTPUT_DIR=./output node main.ts
```

The program prints the entry and writes the same line to `./output/entry.txt`. If `OUTPUT_DIR` is unset or empty, it defaults to `/output`.

## Test

```sh
node --test tests/
```

The tests use temporary directories and check the line length, trailing newline, file replacement, and exact match between the file and stdout.
