# Zoe Babysitter 👶💖🦄

A gentle iPad game for Zoe (5): take care of three cartoon babies. A Games by Dad game.

Play: https://howibrettyourmother.github.io/zoe-babysitter/?kid=zoe (also on Zoe's hub).

- **Nursery home:** each baby has a need bubble (bottle, moon, teddy, stroller, duck, unicorn). Tap it to go and help. Tap a name tag to change the baby's name.
- **Feed:** drag food to the baby; the rainbow meter fills.
- **Walk:** stroller walks through the flower park, rainbow town and duck pond. Tap the cute things (Doodle drops by).
- **Play:** peekaboo, bubbles, block tower (the baby knocks it down), and a picture matching game.
- **Unicorn ride:** pick a unicorn color, then fly through a rainbow sky catching stars.
- **Bath:** scrub with the soap, then rinse with the shower.
- **Bedtime:** tuck in each baby, then turn off the lamp. The music gets calmer.
- **Dress up:** ten baby hats, unlocked with stickers. **Sticker book:** one sticker per finished activity, 16 in all. Stickers also unlock five unicorn colors.

There are no fail states and no reading. Every instruction is spoken, and there is no counting, letters or math.

Tech: plain DOM/CSS + WebAudio, no build step. The stage is 1280×800, scaled to fit, iPad landscape first. Saves are in localStorage under `zbs_zoe_save` (the hub backs up `zbs_*`). It works offline through `sw.js`; bump `V` on every release.

Assets: art made with image generation, backgrounds removed with rembg. Voice is ElevenLabs (Belle B, eleven_v3). The intro song, music loops and baby/animal sound effects are ElevenLabs Music/SFX. The UI sounds are the shared hub SFX pack. There are no real photos of kids.
