# Get the gist

Pick a topic and describe the word. Tap Correct (or swipe right) if your team gets it, swipe left to skip.
The topic stays the same for the whole round. End the round to review the cards, then play again or change topic.

Set the round timer on the home screen, from off to 5 minutes. When it runs out the round ends by itself.
Tap the time during a round to pause. The default, step and maximum are at the top of `src/timer.js`.

## Run it locally

Needs Node 22.12 or newer.

    npm install
    npm run dev

To open it on a phone on the same Wi-Fi, run `npm run dev -- --host` and use the Network address it prints.

Words live in `src/words.js`.

## Hosting

Netlify builds from the GitHub repo using `netlify.toml`. Every push to `main` goes live.
