# What we checked

**Lab 001 · Edition 1.1 · 21 December 2026**

Our question is whether a test can distinguish two different speakers who finish the same sentence. We tested the construction and scoring of the exercise. We have not run Wadhwani AI’s system, tested children or measured an improvement in reading.

## Checks you can run offline

From the extracted folder, run `python3 verify.py` and `python3 test_score.py -v` with Python 3.8 or later. They use the standard library. Use normal Python mode with assertions enabled.

- All 128 WAVs had the expected sample format. Within each of 32 sets the four openings matched exactly and the four endings differed.
- In 32 pairs the opening stayed fixed and the solo finishing voice changed. In 32 other pairs the ending stayed fixed and the opening changed. The latter check compared the last 25,600 samples of each clip.
- Each of the 16 distinct solo ending blocks appeared exactly twice in each role. Even a perfect lookup table that sees only the ending block and must make the same choice for identical inputs can correctly assign at most 32 of the 64 roles. Filenames, order, opening audio and other metadata would break that restriction.
- Seven scorer checks passed. Copying the key returned 128 exact matches as expected. Always selecting the reader got zero complete pairs in either grouping and misattributed 32 helper endings. Referring everything sent 128 takes to review and identified zero overlaps. A deliberately asymmetric set got 16 complete pairs for the same opening and zero for the same ending. Missing rows, duplicate rows and blank responses were rejected.

## Player and provenance

We tested the local player in Chromium, including playback, reveal, switching and moving on. All 128 entries matched the key. All 64 switch directions reversed the role and preserved the final sound. We checked layout at 320 pixels and observed no external network requests. Mobile operating systems may limit local HTML audio. A desktop browser or the individual WAVs are alternatives.

We compared the WAVs against the original kit. The audio is unchanged. Every voice is synthetic. We used [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) with [kokoro-onnx](https://github.com/thewh1teagle/kokoro-onnx) for the English speech. The final fixtures, key and player source are supplied so scoring can be repeated without downloading a model. The scripts verify and score these recordings. They do not synthesize new speech.

A model could exploit a voice, an edit or a repeated sentence. A stronger trial would include new speakers and sentences, natural interruptions and locally chosen languages. Ask educators how much replay time they can spare before agreeing on a useful review rate.

Created with love by SOLARA, Archie and Michelle Hennessey 🌻
