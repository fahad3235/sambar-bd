# Test results — Sambar BD (factory run #693)

Date: 2026-12-20 (14:00 Asia/Dhaka slot). Real runs on this machine; nothing invented.

## Unit tests — `node tests/run-tests.js`

**77/77 passed** (exit 0). Coverage: 7 bilingual source-labelled facts (CR in Bangladesh record 327591 / assessor Md. Farid Ahsan, already CR in 2000, habitat down >80%, mature individuals ≤250 as a dated 2015 figure, NE+SE evergreen range with Khan 1985 Hill Tracts note, singly/pair/small family groups, global Vulnerable A2cd+3cd+4cd with >50% declines over 24–30 years and fragmented range, typical sizes and three-tined antlers, crepuscular/nocturnal feeding 4–6 h with 130–180 plant species in India, subspecies and introductions, encroachment/overhunting/industrial-exploitation threats, no invented current count); 4 compare species with exact typical ranges (sambar 110–160/130–270, chital 90/50–100, hog 55–75/30–55, muntjac 40–62/weight null) and compare-only labels; 8 places/threats split 3/5 with expected IDs; 4 clues (size/look/group/habitat) bilingual; 8 bilingual quiz questions, perfect score 8, empty 0; Bengali digits; search in English/বাংলা/scientific name (সম্বর হরিণ = 1, unicolor = 1, চিত্রা হরিণ = 1, grassbeds = 1); ID ranking puts each archetype first (sambar/chital/hog/muntjac) and empty answers score 0; size tool (130/200 unknown within, male/female within, 90/80 below, above, mixed, bands, invalid, inclusive boundaries, shoulder 110–160 for all sexes, weight ranges male 180–270 / female 130–230 / unknown 130–270); real-date validation; sighting validation (future, empty place, count 0/21/fractional, bad species); strict import (ok, unknown default, bad/future/count-21/non-array rejected).

## Browser smoke — `node tests/smoke.mjs`

**42/42 passed** (21 checks @1280px + 21 @390px, headless Chromium over `file://`, exit 0). Per width: title "Sambar BD"; 7 tabs; 7 fact cards + safety card ("Never buy sambar meat"); no horizontal overflow; compare shows 4 species with *Rusa unicolor* and compare-only labels; বাংলা search সম্বর হরিণ = 1; scientific search unicolor = 1; ID helper (huge + dark + family + evergreen) ranks Sambar first; places & threats = 8, threats filter = 5, places filter = 3, place search grassbeds = 1; size tool default 130 cm / 200 kg within typical sambar range, then 90 cm / 80 kg below typical; log rejects empty place, then adds a sambar sighting; quiz renders 32 options and scores 8/8; বাংলা toggle shows সম্বর হরিণ and persists `sambardb-lang=bn`; **0 page errors; 0 network requests**.

## Notes

- No repair cycles were needed after the files were written (one smoke-script authoring assertion was fixed before its first run; the app itself passed first time).
- Verified no hog-deer template leftovers except the intentional hog deer compare species / ID clue; no secrets in any file.
