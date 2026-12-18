# LANTERNFALL DUEL

An original offline browser card game. Serve locally using the unchanged starter:

    node serve.ts

Choose Wanderer (easy), Keeper (normal), or Eclipse (hard), exchange up to two cards, then fight the Ashen Keeper. Click a hand card, then PLAY or a highlighted target. Select a ready creature and click its target to attack. The Keeper's hand is open; its decisions use public boards and its own cards.

Keyboard: Tab or arrows navigate, Enter/Space activate, Escape cancels/closes, E ends your turn, M toggles sound. Concede and replay are included. Refresh returns to the title; only sound, difficulty and tutorial preferences persist. The 1280 × 720 stage scales to fit.

## Capture scenes

- /?shot=table — cover: six-card hand, Meteor Lantern selected, gold target arc, damaged Guard, both boards, large life/shield/energy, open enemy hand, lit intent, resonance preview, chronicle.
- /?shot=title — title, illustrated showcase fan, difficulty controls and suit legend.
- /?shot=victory — bright lanterns and final statistics.
- /?shot=defeat — cold palette, extinguished lanterns, final statistics.

All four scenes use fixed seeds/states and disable animation, sound, interaction and persistence. They do not use wall time or randomness. No screenshot or image files are generated.

## Source map

- src/cards.js: exact 24-card deck and suit/keyword definitions.
- src/state.js: DOM-free rules, targeting, combat, fatigue, resonance and results.
- src/ai.js: legal-action enumeration, evaluation, bounded lethal search and difficulties.
- src/art.js: individual SVG character/spell illustrations and lantern geometry.
- src/hero-portraits.js: original Keeper and Moonwarden miniatures in engraved SVG frames.
- src/cards-view.js: consistent card faces and keyword explanations.
- src/scenery.js: sky, mountains, table, lantern strings, water and embers.
- src/render.js: title, mulligan, table, help and result screens.
- src/input.js: delegated mouse/keyboard controls, modal focus and hover details.
- src/fx.js: impacts, floaters, particles, rings and banners.
- src/audio.js: synthesized sounds, resonance/victory motifs and ambient pad.
- src/shots.js: fixed competition scenes.
- src/main.js: boot, scaling, selection, animation locks and cancellable AI turns.
- style.css: materials, layout, transitions and reduced-motion support.

## Verification

    node game/tests/rules.test.mjs
    node game/tests/boot.test.mjs

The rules suite checks costs, targeting, keywords, shields, limits, fatigue, resonance, result locks, deterministic scenes and nine complete seeded duels. The boot harness checks all entry modes, unavailable storage, difficulty, mulligan, AI scheduling, input locks, mute/cancel, defeat and replay with a minimal DOM adapter and Node built-ins.

No dependencies, external fonts, media files, build step, service worker or game network requests. Art is inline SVG/CSS; sound is WebAudio.

Known limitations: a real Chrome review is still needed for rendered layout and audible mixing; the Node DOM adapter does not render pixels or play audio. The AI uses bounded heuristic search; defensive games can exceed the 7–11-round target. Click-to-target is supported; optional dragging is not implemented. Screenshot files are left for the entrant to capture; the competition dossier cannot complete until those files are supplied.
