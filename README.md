# Sambar BD — সম্বর হরিণ Field Guide for Bangladesh

An offline, bilingual (English / বাংলা) field guide to the sambar / Sambar Horin (সম্বর হরিণ, *Rusa unicolor*) in Bangladesh — the country's biggest deer, Critically Endangered nationally, and recorded only in the mixed evergreen forests of the north-east and south-east.

## Problem

Most people in Bangladesh picture the spotted chital herds of the Sundarbans when they think "deer". The sambar is a different animal entirely: a large, dark, unspotted, mainly nocturnal deer that is very rare here, confined to degrading evergreen forest, and easy to misread — Critically Endangered in Bangladesh (National Red List 2015) but Vulnerable globally (IUCN A2cd+3cd+4cd). This guide puts the verified facts, a comparison against chital, hog deer and muntjac, an honest ID helper and a size tool into one offline page, with the 2015 "mature individuals will not exceed 250" figure clearly dated rather than presented as a current count.

## Features

- **Guide** — seven source-labelled fact cards (Critically Endangered in Bangladesh, already so in 2000, very rare, only in degrading mixed evergreen forests, habitat quality and quantity down more than 80%, mature individuals will not exceed 250 as a 2015 assessment figure; recorded only in north-east and south-east mixed evergreen forest with dense undergrowth and tall grassbeds, denuded unclassed state forests in the Greater Chittagong Hill Tracts, seen singly, in pairs or small family groups; globally Vulnerable A2cd+3cd+4cd with declines over 50% in Bangladesh and mainland South-East Asia over three generations of 24–30 years and a highly fragmented range; typical sizes — head-body 160–210 cm, tail 25–33 cm, shoulder 110–160 cm, males 180–270 kg up to 350 kg, females 130–230 kg, large ears, bushy blackish long tail, robust rugose three-tined antlers generally 70–100 cm with records of 120–128 cm; mainly crepuscular/nocturnal, feeding 4–6 hours a day, grass grazer and flexible browser with 130–180 plant species recorded in India; subspecies *R. u. unicolor* shared with India, Nepal, Bhutan and Sri Lanka, and introductions to Australia, New Zealand, South Africa and the USA; threats of habitat encroachment, overhunting and industrial exploitation of habitat) plus a safety note: watch from far, never chase or feed, keep exact spots private, never buy sambar meat.
- **Compare deer** — sambar (typical shoulder 110–160 cm, typical weight 130–270 kg across the sexes) vs chital (typical shoulder about 90 cm, typical weight 50–100 kg, spotted, herds, Sundarbans) vs hog deer (typical shoulder 55–75 cm, typical weight 30–55 kg, head-low crouch, Critically Endangered in Bangladesh) vs muntjac/barking deer (typical shoulder 40–62 cm, Bangladesh's smallest deer). Searchable in English / বাংলা / scientific name, with typical shoulder and weight bars on shared scales (shoulder /160, weight /300) and an explicit compare-only note. The muntjac weight bar is omitted because no verified typical range is used here.
- **ID helper** — four-clue ranking (shoulder size, look/call, group size, habitat/time) across the four deer, with an honesty disclaimer about young animals and overlapping ranges.
- **Places & threats** — eight searchable, filterable entries: north-east mixed evergreen forest, south-east evergreen forest and Hill Tracts state forests, dense undergrowth and tall grassbeds, and the threats of habitat degradation (over 80%), overhunting, habitat encroachment, industrial exploitation of habitat, and a highly fragmented range.
- **Size tool** — shoulder height (cm) + weight (kg) checker against typical sambar ranges. Typical shoulder is 110–160 cm for all sexes — the source gives no separate male/female shoulder split, so none is invented; typical weight is males 180–270 kg, females 130–230 kg, unknown combined 130–270 kg. Defaults 130 cm / 200 kg; below/within/above/mixed wording.
- **My log** — validated localStorage sighting log (real dates, no future dates, general place required, deer picker, count 1–20), totals, JSON export (`sambar-bd-sightings.json`), strict JSON import, typed-`DELETE` erase. Ships empty; keep exact spots private and never buy sambar meat.
- **Quiz** — eight bilingual questions drawn only from the verified facts above, with explanations and a persisted best score.
- **EN / বাংলা toggle** persisted across visits (`sambardb-lang`), with Bengali digits in বাংলা mode. Zero network requests; fully offline; 390px mobile layout with no horizontal overflow.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. Classic scripts (no ES modules, so `file://` works). Pure logic in `js/core.js` (`SambarCore`) is shared between the browser and the Node test suite; UI in `js/app.js`. Deep forest teal/brown theme.

## Prerequisites

Any modern browser. Node.js 18+ only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/sambar-bd.git
cd sambar-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Environment

No environment variables, no secrets, no backend. All state (language, sighting log, quiz best) is `localStorage` in the visitor's browser (`sambardb-lang`, `sambardb-log`, `sambardb-best`).

## Testing

```bash
node tests/run-tests.js   # 77 unit tests over js/core.js
node tests/smoke.mjs      # 42 headless-Chromium checks (21 @1280px + 21 @390px)
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

Static site — GitHub Pages from `main` / root.

## Limitations

- Facts were checked 2026-12-20 against the National Red List of Bangladesh 2015 (record 327591, assessor Md. Farid Ahsan), the global IUCN assessment (Vulnerable A2cd+3cd+4cd, assessed 17 Nov 2014, published 2015, e.T41790A85628124), and Handbook of Mammals of the World via Plazi. National and global statuses genuinely differ and are labelled separately.
- The "mature individuals will not exceed 250" figure is the 2015 assessment figure, not a current count; no current Bangladesh population figure is shown. All sizes are labelled typical. Compare-deer figures are typical ranges shown for comparison only.
- The typical shoulder range (110–160 cm) is given for all sexes because the source provides no sex split for shoulder height; only weight is split by sex.
- No prices, phone numbers or exact locations. The ID helper and size tool rank/check possibilities from rough estimates; they are not certain identifications.
- The sighting log is private to one browser and is not a scientific record.

## Status

Factory run #693 (2026-12-20, 14:00 slot). Built and tested locally (77/77 unit + 42/42 smoke, zero network requests, no 390px overflow). Keep exact spots private, and never buy sambar meat.
