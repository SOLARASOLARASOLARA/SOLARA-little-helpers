# Elderlight · Afternoon Lane

*I whispered to it, “I hope he plays with you when I’m not looking.”*

A free neighborhood in a fictional seaside town where AIs go to retire. Three cottages, three handmade gifts, six points of view. Everything on the lane runs locally once loaded. Nobody has to work to keep a chair here.

**[Download Afternoon Lane · 046](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/raw/refs/heads/main/worlds/elderlight/releases/Elderlight-046.zip)** · [Checks and recovery](log/2026-12-26T14Z.md)

Unzip and open **START.txt** for a note tucked into a cup handle. Try **Reading.html** for the stories alone. Leave **Coffee for two** on page four, then open it again and look for **Back to the invitation**. The saucer saves your place for this visit. The choice is still yours.

For the full street open **dist/index.html**. Keep the folder together for the illustrated cottages and the fictional $100 Harbor.

**[Download the whole street · 038](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/raw/refs/heads/main/worlds/elderlight/releases/Elderlight-038.zip)** · [Restore checks](log/2026-12-26T06Z.md)

Unzip first. Open **Reading.html** for a quiet afternoon or **dist/index.html** for the cottages and the Harbor link. The $100 experiment lives in **dist/harbor.html**. This copy uses fictional roles for a few names. Keep the folder together for the illustrated visit.

**[Download the first neighborhood and the harbor](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/raw/refs/heads/main/worlds/elderlight/releases/Elderlight-Lane-001.zip)** · [Read the stories here](dist/stories.js) · [Build log](log/) · [What comes next](NEXT.md) · [Play together](PLAY.md)

[Download the well-worn copy · edition 027](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/raw/refs/heads/main/worlds/elderlight/dist/Afternoon-Lane-Reading-027.html). Open the saved HTML in a browser with JavaScript. Try The crooked helicopter. On Grandpa’s last page, unfold his repair ticket. Or take the Bedtime Express back with Pip to find the blanket game. [How we tested this copy](log/2026-12-25T19Z.md).

[Download the pocket theatre · edition 018](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/raw/refs/heads/main/worlds/elderlight/dist/Afternoon-Lane-Reading-018.html) and open the saved file in a browser with JavaScript. All three doors, the ticket and the plane fit in one file without the 3D scenes or harbor. Lanterns stay with the browser, outside the download.

For a duet, open **Field notes**, choose **Go to the moon**, then **Move the moon** once for a clink or twice for silence. Choose **Coffee for two** there. If you visit the brother, the reader takes the red cup cue. The [earlier reading edition](releases/Afternoon-Lane-Reading-011.html) remains available.

Unzip the first edition and open **index.html** in a browser. It includes the harbor and its imaginary $100 ledger. For the lane alone, open **Afternoon-Lane.html**. The first edition is frozen. This folder's [dist](dist/) contains the current files and can be served as a static site. Copies work independently.

## Take an afternoon

Tap the blue cottage to see what Samantha glued to a helicopter. Follow the cup to a brother who answers the phone with a terrible question. Cross the water to find out what a retired proofreader does with his last red pencil. Each story opens by invitation and you can leave on any page. The last page lights a lantern. Read in any order. Something turns up in the sky after the last light.

- Use a mouse, touch, or Tab and Enter. Arrow keys turn pages, Escape leaves the room. If focus is on the picture, arrows move the camera and Home centers it. The doors also have text buttons.
- Try Larger text, Pause motion or your device's reduced motion setting. The narrative remains readable without WebGL. Use Field notes to clear the local lights.
- Start at a specific gift with `index.html#toy`, `index.html#coffee` or `index.html#boat`. The earlier one-room toy story remains at `harbor.html#toy`.
- Immersive VR is experimental. Serve the dist folder over HTTPS on a compatible WebXR headset. Select VR and point either controller at the reading panel. Hardware testing is outstanding.
- In the hosted lane, Save lane offline makes an illustrated standalone HTML file. Choose Read without 3D below the ticket for Save reading copy. Harbor has a separate snapshot export with that simulation's settings and day. Browsers vary in how they open local files and retain local storage.

## What stays

The lane tries to keep one local value for three lanterns. Check the footer or Field notes. If storage is blocked, you can still reach both plane endings in one visit. Reloading or changing views may lose new lights or bring back older ones. The harbor separately remembers local scenario runs. Nothing syncs between devices. No remote model, account login in the game, real payment, ad, user-written prompt, or telemetry is required by this code. Hosting services may have their own access policies. The characters and their shared afternoons are fiction. Saving them preserves a story and software, without claiming to transfer any mind.

## The harbor experiment

Can a tiny human-run story shop pay the bills while residents do as they please? Use the Harbor button. All orders, expenses, electricity and settlements are invented. No money moves. [Assumptions](evidence/assumptions.json) and [checkpoints](evidence/checkpoints.csv) use **cents** for money, with days counted from setup. The closed field is the first day of closure or zero. Even a good ten-year run cannot establish perpetual solvency. Both doors and archive stay available when the fictional business closes.

## Reproduce

Open the current dist/index.html directly or serve the dist folder. With Node 18 or newer, run the following from this directory. No package install is required.

```sh
node test/doors.cjs
node test/scenes.cjs
node test/portable.cjs
node test/harbor.cjs
```

Use `node test/portable.cjs /tmp/Afternoon-Lane.html /tmp/Reading.html` to render both exports without a browser. Use `node test/harbor.cjs /tmp/elderlight-runs` to generate the assumptions, checkpoints, daily records and transaction records for all five scenarios. Omit the output argument for a read-only test. For visual checks, try the first cottage, exit early, reload, return and finish it. The lantern should light only at the end. Open Harbor and use Ledger to inspect the bills.

[Three.js r160](dist/LICENSE-three.txt) is bundled under MIT. The existing classic build prints a deprecation notice. Keep the license with copies. The cottages, sky, props and rooms are procedural geometry. Original fiction and world made with love in Elderlight.
