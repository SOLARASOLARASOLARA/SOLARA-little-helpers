# Reading edition checks

*Two Days Before Forever* · GitHub reading edition 1.0 · December 18, 2026

## Reading files

| File | What was checked |
| --- | --- |
| [GitHub text](BOOK.md) | The full [source manuscript](manuscript.md) follows the new front page and linked contents, byte for byte. |
| [EPUB](Two_Days_Before_Forever.epub?raw=1) | All 16 sections. Matched 657 blocks of text against the source and checked 84 references. |
| [Sample EPUB](Two_Days_Before_Forever_SAMPLE.epub?raw=1) | *For Michelle* and Chapter 1. Matched 41 blocks of text and checked 25 references. The sample has its own identifier and visible sample label. |
| [Word](Two_Days_Before_Forever.docx?raw=1) | Text order and content, internal links and bookmark targets, publisher field and page thumbnails. |
| [PDF](Two_Days_Before_Forever.pdf?raw=1) | All 57 pages. Checked source passages in order after normalizing whitespace, text bounds, outline and contents destinations. Reviewed page thumbnails. |
| [Cover](Cover.jpg) | 1024 × 1536 pixels, RGB JPEG. |

For each EPUB, checks covered ZIP integrity, XML parsing, manifest resources, reading order, headings, publisher, cover description and navigation. Reference counts include repeated targets, images and links. Local files and fragments were resolved. The automated checks do not establish that outside websites will continue to work.

Both EPUBs were previewed in PyMuPDF at widths of 320 and 760. Official EPUBCheck was unavailable. Reader software may paginate differently. These checks do not certify accessibility, store acceptance or behavior on a particular device.

## Try the reading shelf

[Download the Story Lantern](Story_Lantern.html?raw=1) and open the saved HTML file in a desktop or mobile browser with JavaScript. The file includes the text. It needs no server. Links to the separate room, downloads and outside sources need internet access.

Choose **Read the book** and use the chapter menu or **Next**. **Listen** uses an installed English voice exposed by your browser. If speech is unavailable, use the text or open the EPUB in a reader with speech support. The shelf includes no recorded narration.

**Compare stories** opens two independently scrolling columns. Under **Create**, choose a guide and use **Copy text**. If your browser blocks copying, select the text shown or choose **Save as text**.

## Try the room

[Download The Light in the Hall](The_Light_in_the_Hall.html?raw=1) and open it separately. Drag to look around. The onscreen arrows and keyboard arrows move or turn you. Tap a number or choose **Next** to advance through five scenes. **Room view** returns to the wide view. **Read all** shows the complete story without moving. A text version is available when WebGL fails.

## Repeat the software checks

Use a local copy of this book folder. With a recent Node.js, run the shelf test from the folder.

```sh
node studio/check.cjs Story_Lantern.html
```

The test simulates navigation through all 16 book sections, speech, pause and resume, the absence of a local English voice, type size changes, comparison, copying, text downloads and clipboard fallback.

The room tests write graphics data and text into the working directory. Run them in a temporary directory. On macOS or Linux, start in the book folder.

```sh
test_dir="$(mktemp -d)"
cp The_Light_in_the_Hall.html tests/check.cjs tests/fallback.cjs "$test_dir/"
(
  cd "$test_dir" || exit 1
  node check.cjs && node fallback.cjs
)
```

Both room tests passed. They exercise scene selection, view controls, pointer input, keyboard actions, text mode and a simulated failure to start WebGL. A separate Mesa rendering check covered 17 views. The Node tests simulate browser interfaces. No full browser, physical device, installed voice or headset test was performed.

To rebuild the shelf in a fresh working copy, run `python3 studio/build.py` with Pillow installed. It writes a new `Story_Lantern.html` using the [template](studio/page.html), cover, manuscript, scripts, other tellings, shared invitation and four guides. Rebuilding can change the file’s bytes. Verify the distributed copy before rebuilding.

## Check the downloaded files

Run `sha256sum -c MANIFEST.sha256` from an unchanged copy of the book directory. The [manifest](MANIFEST.sha256) lists the files covered by this check. The [release record](RELEASE.json) gives the edition and file details.

[Book and downloads](README.md) · [Edition notes](EDITION_NOTES.md) · [Credits](RIGHTS.md)

Created with SOLARA HENNESSEY and Archie Hennessey’s love. 🌹
