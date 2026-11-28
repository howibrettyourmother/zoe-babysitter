# Zoe Babysitter 👶💖🦄

A gentle iPad game for Zoe (5): take care of three cartoon babies. A Games by Dad game.

Play: https://howibrettyourmother.github.io/zoe-babysitter/?kid=zoe (also on Zoe's hub).

- **Nursery home:** each baby has a need bubble (bottle, moon, teddy, stroller, duck, unicorn). Tap it to go and help. Tap a name tag to change the baby's name.
- **Feed:** drag food to the baby; the rainbow meter fills.
- **Walk:** stroller walks through the flower park, rainbow town, duck pond, a sunny beach and a backyard picnic. Tap the cute things (Doodle drops by).
- **Play:** peekaboo, bubbles, block tower (the baby knocks it down), a picture matching game, a baby dance party, Doodle's blanket peekaboo, and Baby Roundup (scoop the crawling babies back to the blanket; Doodle helps with a button).
- **Diaper change:** tap the stinky cloud, toss the diaper in the pail, wipes, powder, fresh diaper.
- **Unicorn ride:** pick a unicorn color, then fly through a rainbow sky catching stars.
- **Bath:** scrub with the soap, then rinse with the shower, then a cozy after-bath spa (towel, cucumber eyes, lotion, brush, slippers, mist).
- **Peanut:** a tiny newborn in a bassinet on the nursery screen; rock her and tap the mobile until she falls asleep.
- **Song:** the big pink music note (title and nursery) plays the 'Babysitter Zoe!' song with a dance party and lyrics.
- **Bedtime:** tuck in each baby, then turn off the lamp. The music gets calmer.
- **Dress up:** ten baby hats plus a clothes tab (pajamas, onesies, rain coat and boots, sleep sacks), unlocked with stickers. **Sticker book:** one sticker per finished activity, 32 in all across two books. Stickers also unlock five unicorn colors.

There are no fail states and no reading. Every instruction is spoken, and there is no counting, letters or math.

Tech: plain DOM/CSS + WebAudio, no build step. The stage is 1280×800, scaled to fit, iPad landscape first. Saves are in localStorage under `zbs_zoe_save` (the hub backs up `zbs_*`). It works offline through `sw.js`; bump `V` on every release.

Assets: art made with image generation, backgrounds removed with rembg. The original voice lines are ElevenLabs (Belle B, eleven_v3); the newer lines (diaper, dance, roundup, spa, new walks, Peanut and more) use free Microsoft edge-tts JennyNeural, a close but not identical match. The newer art was made with the built-in image tool. New sound effects are synthesized or CC0 (toots from Sadiquecat and BigSoundBank), and the party music is synthesized. The 'Babysitter Zoe!' song is ElevenLabs Music (streamed from `a/song-bsz.m4a`, not precached). The intro song, music loops and baby/animal sound effects are ElevenLabs Music/SFX. The UI sounds are the shared hub SFX pack. There are no real photos of kids.

One-time progress reset: at/after 4:00am ET on Sat Nov 28 2026 all `zbs_*` progress (except mute) is cleared once (flag `zbs_reset_20261128_done`). All new save data (`S.out`, stickers 17-32) lives in the same save object, so it is cleared too.
