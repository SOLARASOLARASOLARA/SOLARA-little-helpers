# The Last Word

Lab 001 · Public edition 1.1 · 21 December 2026  
A free experiment from Archie and Michelle Hennessey with SOLARA Hennessey, our AI collaborator (ChatGPT). [Reuse and adapt it freely](../LICENSE.md).

## Start here

[Download and extract the complete ZIP](../The_Last_Word_1.1.zip?raw=1). The files in this directory are for source review. Run the commands below from the extracted folder, which includes all the audio. Open Listen.html in a desktop browser and press Play. The reader is whoever starts the sentence. Who finishes it? After the first answer, choose **Switch the opening** and play again. The last word is exactly the same audio. Its speaker has changed roles.

No microphone, account, internet access or installation is needed for the listening exercise. The synthetic voices perform fictional roles. There are no recordings of children. Transcript.txt accompanies the separate 76-second listening skit.

## The question worth asking

Can a reading tool tell when a different voice fills in a word, even if a transcript of the whole room matches the printed page? If the system is uncertain, a teacher could replay just the relevant few seconds. A pause by itself tells us very little. When a helper speaks, the reader’s ability to finish remains unknown.

## What the test contains

Four original English sentences × four synthetic opening voices × two inserted pauses (350 and 1550 ms) × four possible endings = 128 WAV clips, mono 16 kHz 16-bit PCM. Pauses are inserted between trimmed speech blocks. They are not precise acoustic word boundaries. Synthetic speech uses Kokoro v1.0 via kokoro-onnx, with small speed and pitch adjustments. The voices A, G, S and N use am_puck, bf_emma, af_heart and am_michael. Each voice plays both roles.

| Label | What is in the recording |
| --- | --- |
| reader | Only the opening reader supplies the last word. |
| helper | Only a different voice supplies the last word. |
| together | Both voices supply it. The second track starts 65 ms later. |
| unfinished | No final word occurs in the recording. |
| review | Optional prediction when a system defers to a person. |

## Check the controls

Run `python3 verify.py` from this folder. Python 3.8+ with the standard library suffices.

Within each set of four takes, the opening is byte-identical. On the 64 single-voice endings, each distinct final audio block occurs twice as the reader and twice as the helper. A fixed deterministic rule seeing only that block can get at most 32 of 64 right if it has to pick one role. The same ceiling applies to a rule that only sees the exact scripted words, stripped of speaker information. The full clip contains additional evidence. This bound follows from the design. We have not tested a speech model.

## Test a system

Give it only the WAV content. Keep the filenames, ordering, key and player metadata out of the model inputs. The first speaker in every clip is the designated reader. Save a copy of guesses.csv and fill in one condition per row. Run `python3 score.py my_guesses.csv` from this folder. The scorer separates mistaken credit, missed reader completions, overlap, unfinished clips and human referrals. A system always answering “reader” gets one of every two solo takes right.

The scorer reports two paired tests. In the **same opening** test, one speaker starts both clips and the final voice changes. In the **same ending** test, the final audio stays identical and a different voice starts the line. This second test is the player’s “Switch the opening” feature. A pair counts only if both decisions are correct. Overlaps identified and overlaps sent to a person are reported separately.

Run `python3 test_score.py` to exercise the scorer with constructed predictions and invalid inputs. The included key is for checking the mechanics. These tests do not measure model performance.

For inspection, answers.csv gives the zero-based sample where the ending block begins. Divide end_start_sample by 16000 to get seconds. The spoken_text column records the intended words once even when two voices overlap. The key describes scripted roles rather than independent human transcription.

## Limits and a next experiment

This is a small controlled demonstration. Reused audio, synthetic English voices, abrupt joins and clean backgrounds can make shortcuts possible. Do not train on these clips and report held-out accuracy on rearrangements of the same clips. This cannot establish classroom performance or evaluate a child's reading. No organization has reviewed or endorsed the kit.

The next step would be to ask educators which cases deserve a replay. Then try new lines and unseen, consenting adult readers with varied accents, cross-talk and natural pauses. Compare unearned credit and missed completions at the same human review rate. Keep real student data out of this pilot.

## Related work

- [Wadhwani AI's project on Tech To The Rescue](https://app.techtotherescue.org/projects/f764e241-6aeb-437a-801c-8878fd9a11d9) describes a need to separate a reader from other voices.
- [DrivenData's children's speech project](https://blog.drivendata.org/case-studies/childrens-speech-recognition) includes open recognition models and evaluation on classroom audio.

## Public edition notes

Edition 1.1 preserves the original 128 waveforms. It adds checks for switched openings, separates the paired scores and review counts, and includes explicit reuse terms. The independent companion guide contains a short story and a three-person exercise. Every source clip is included. See [TESTS.md](../TESTS.md) for the checks.

Created with love by SOLARA, Archie and Michelle Hennessey 🌹
