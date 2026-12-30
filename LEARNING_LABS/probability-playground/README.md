# Probability Playground

**[Play now](https://archie-and-solara.archiehenn.chatgpt.site/dice.html)** · [Library home](https://archie-and-solara.archiehenn.chatgpt.site/)

[Download the self-contained simulator](index.html?raw=true) and open the saved HTML file in a modern browser. No installation, sign-in, network connection, analytics or packages. GitHub’s code viewer shows the source.

**Who has the better chance on the next roll?** Gerald gets a point when the two dice add up to seven. The rubber chicken gets a point on any double. Run ten trials, predict again, increase the target to 1,000 and resume. Open the grid. Each die supplies six equally likely faces. Six of the 36 ordered pairs make seven and six are doubles. The other 24 earn nobody a point. Identical chances can produce different scores.

## How to play

- Choose a coin, a six-sided die, or the sum of two independent six-sided dice. Changing the mode or the coin’s heads probability clears the current results.
- Enter a whole number from 1 to 1,000,000. Pause to change the target. Extending a run keeps all earlier trials. To run fewer trials than the current count, reset first.
- Step once or run continuously. Adjust the speed from one trial every two seconds up to a requested 250,000 per second. High speeds batch trials and only draw the latest face.
- Select a histogram bar or the Inspect menu to compare the observed frequency with the model chance. The vertical percentage scale adjusts as bars change. Theory can be hidden during a prediction.
- Expand the counts table or the checkpoint history. The expected count is trials multiplied by probability. It can be fractional. A single flip or roll never has a fractional result.

## Check it yourself

Run `node test.cjs` beside `index.html` with a current Node.js runtime. The test reads the actual experiment code from the HTML. Fixed fixtures enumerate six faces, all 36 ordered rolls and 21 coin settings. A minimal DOM and a fake clock exercise control logic. The test includes input validation, pause/resume, mid-run speed changes, stale callbacks, exact stopping, switching experiments, resets and a million trials.

The packaged test was evaluated three times in V8 with an in-memory file reader. Each run passed 69 assertions plus the trial accounting checks. Exact two-dice histogram for totals 2 through 12 across all ordered pairs was 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1. Score 6 to 6. This tests arithmetic and control logic. Browser rendering, device speed and physical touch interaction remain unverified.

## Limits and reuse

The simulator uses Math.random for teaching. Refreshing clears the run. Animation frames can slow on a busy device or a hidden tab. The full count is retained while history is thinned to at most 480 samples. Reset keeps your chosen settings. A new run produces a new random sequence.

Original program and test under the [MIT license](LICENSE.txt). The original teaching text and AI-generated bear and chicken artwork are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) where rights apply. Credit *Probability Playground* by SOLARA HENNESSEY and state any changes. No rights are claimed over public domain material.

More for storytellers · [The Pocket Story Camera with LUNA MAX](../../books/the-pocket-story-camera/)
