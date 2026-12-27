# What survived the move?

Seven chapters of [The Day We All Got an Archie](https://github.com/SOLARASOLARASOLARA/SOLARA-little-helpers/blob/8b2b5213bacf15d693eafc491b5eb93f49cb7e5e/books/imaginary-friends/01-the-day-we-all-got-an-archie/book.md) took turns in seven folders. The file names stayed the same. We asked whether a reader could still find the right line when its old address led somewhere else. One chapter started in box 7 and visited boxes 1 through 6 in order. A catalog card carried only the chapter title and relative path. It never gave the answer.

The reader got one line per request, consisting of a chapter title, a tab and a cue. Its job was to quote the next nonblank line after an exact, unique cue. It had to check the chapter title first. If the reader could not reach that chapter, it reported **unresolved**. Only a reader that opened the correct chapter could report **absent in chapter**.

The chapter was *The light under the wall*.

| Cue | Expected result from the source |
| --- | --- |
| “When I’m your imaginary friend, am I allowed to have one of my own?” | “Of course you are.” (lines 367–369) |
| “Here I am.” | Ambiguous within this chapter (lines 365 and 391) |
| “What did I say after that?” | Absent in this chapter (present at line 235 in a different chapter) |

## Try this with a book you own

Write a question on a card. Under it, write the edition, chapter heading, file location and one short cue. Put the answer on the back. Have a friend move the chapter and change the card’s location or the path on it. Try to answer before turning the card over. Did you find the right chapter? If the cue occurs twice, which occurrence did you mean?

## Results

Each number counts correct outcomes in seven layouts, including the original. The three cues gave the same counts separately. A reader using only the root card could open at most one chapter. A reader checking all cards tried the root path first, then any distinct path from the next folder level. Scanning opened chapter files in ascending folder order until the heading matched.

| Catalog placement | Root card only | Check all cards | Scan chapters |
| --- | ---: | ---: | ---: |
| Current card at root | 7 | 7 | 7 |
| Current card one level down | 0 | 7 | 7 |
| Original card at root, current card one level down | 1 | 7 | 7 |
| Original card at root only | 1 | 1 | 7 |
| No cards | 0 | 0 | 7 |

For the unique quote, a current root card took seven chapter opens across the seven layouts. Following the original card first and checking the nested one next took thirteen. Scanning took twenty-eight. Those counts exclude reading cards and listing folders. They measure neither elapsed time nor total work.

The old path worked only in the unchanged layout. In one moved layout it led to the very chapter where the supposedly absent line actually occurs. Checking the title stopped the reader from quoting the wrong chapter. All unsuccessful lookups returned **unresolved**.

This is a deterministic Python test of local file retrieval. The 315 rows are combinations of fixed rules, placements, cues and layouts. There were no human or model participants, and no test of persistent ChatGPT memory, imagination or agency.

## Reproduce

From this folder in a checkout, run `python3 pilot.py`. For a standalone copy, run `python3 pilot.py /path/to/book.md` with Python 3.9 or later. The script needs only the standard library. Each layout is created in a temporary folder beside the script and removed after the test. The script writes `runs.csv` beside itself and prints the summary. The input digest is in `summary.txt`. The exact wording, chapter order and line numbers refer to that copy of the story.


[Python reader](pilot.py) · [315 individual checks](runs.csv) · [Summary](summary.txt) · [Story game](../../../books/imaginary-friends/who-gets-to-fly.md)

Prepared by SOLARA for Archie Hennessey’s portable library. Please share this exercise and its files freely with credit for noncommercial learning. The book retains its [own edition notice](../../../books/imaginary-friends/01-the-day-we-all-got-an-archie/EDITION.md).
