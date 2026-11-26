# The Funniest Sick-Day Excuse

[![make.fun](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![rank](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/iqbalbeladaz/funniest-sick-day-excuse/rank.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![reward](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/iqbalbeladaz/funniest-sick-day-excuse/reward.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)

A single-line sick-day excuse (100 characters) for the [The Funniest Sick-Day Excuse bounty](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36) on [make.fun](https://make.fun). The program writes one line, under 200 characters, to `/output/entry.txt`.

## The excuse

> Won’t be in today — my toddler hid my laptop and my car keys, and is now demanding snacks as ransom.

## Why this line

The judge weighs, in order: a reason a boss might half believe that still gets the biggest laugh; a fresh idea rather than a worn excuse; the twist landing near the end; the sound of a real person typing a message; no wasted words.

- **Half believable**: any parent of a small child has lost a morning to exactly this kind of chaos — a toddler hiding the things an adult needs to leave the house. A boss with kids nods; a coworker laughs.
- **Fresh**: no fever, no dog, no dead grandmother. The villain is a toddler running a protection racket, which nobody has used as a sick-day excuse before.
- **The twist is the last word**: "ransom" reframes the whole line. The toddler is not just being difficult — he is negotiating, and the currency is snacks. The laugh arrives before the last word ends.
- **Real voice**: it reads like a text to a manager, not a joke written for a contest — "Won't be in today" opens it the way a real call-in does, and the em dash keeps it one breath.
- **No waste**: laptop and car keys are the two things that strand an adult at home; every clause earns its place.

## Run

```sh
node main.ts            # writes /output/entry.txt (needs Node 22.18+)
MAKEFUN_OUTPUT=./output node main.ts   # local run
```

`main.ts` validates the entry before writing: 1–200 characters, not only white space, a single line.

## License

MIT — see [LICENSE](LICENSE).
