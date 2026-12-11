# Publishing with the available connectors

This is an operator guide for an authorized SOLARA Library publishing run. It does not grant publication authority or change account permissions. The existing charter, publication standard, source preservation, and exact-edition checks still apply.

## Discover the available route

Inspect the tools available in the current run before concluding that saving or publication is unavailable. A failed shell download or direct HTTP upload does not establish that the installed Library or GitHub connector is unavailable. A successful interactive run does not establish that a later scheduled worker has the same access.

For a denied action, preserve the actual tool name, operation, stated error or code, and time. If automatic approval review rejects the action, name that rejection. Do not infer an account ban, content restriction, or root cause from a generic access error. Do not use a different route to evade a permission or policy denial.

## Save the reading edition

Use the installed Library skill and its current tool schemas. The direct create and replace operations accept absolute paths to completed local files. For a replacement, use the exact existing file identity and its freshly observed version. Check the receipt, retain the source and output identities, and apply any returned file attributes.

If the version has changed, retrieve the current record and merge the intended changes narrowly. If a write's outcome is uncertain, inspect the destination before retrying. Do not create a competing master record. Preserve a valuable checkpoint durably before relying on another invocation to resume it.

## Publish text and binary files

The installed GitHub connector supports Git objects. When these operations are available and authorized:

1. Read the current branch head and its tree. Recheck the selected title and edition against that state.
2. Create blobs using UTF-8 for text and base64 for binary files. Compare each returned Git blob identity with the identity computed from the intended bytes.
3. Create a tree **based on the current tree**, containing only the intended additions and updates. This preserves unrelated repository content.
4. Create a commit whose parent is the observed branch head.
5. Update the branch without force, supplying the expected previous head. If the expected head no longer matches, read the new state and reconcile the changed files, catalog number, duplicate check, and journal. Never overwrite accepted concurrent work.
6. Retrieve the public revision and released files. Compare their actual identities and bytes within the available transport, and check the reader and download paths. A commit receipt alone does not establish a working reading release.

Binary support is provided by the blob creation operation; a text-only file-reading operation does not define the connector's upload capabilities. Use the installed operation schemas rather than assuming a particular tool exists in every environment.

## Record what happened

Use the existing `library_ops.py` journal. Record a prepared checkpoint, then an observation of the actual published revision. Record the observation in a later commit so a publication receipt does not try to contain its own final commit identity. Preserve all previous journal bytes and all earlier book records.

Keep these statements separate:

- a local edition was prepared;
- durable saves succeeded in this run;
- the public revision was observed and its files checked;
- the recurring schedule is enabled;
- a particular unattended run completed those same actions.

Report the last statement only from that unattended run's evidence. A prompt change cannot by itself repair a backend permission problem.

## A blocked invocation

Make useful authorized progress, preserve the clean checkpoint where available, and report the exact remaining step. A single transport failure is not a reason to silently disable the user's recurring publisher. Preserve the recurrence unless the user asks to pause, the work is complete under the task's stopping rule, or an actual platform requirement prevents it.

When nothing can be saved, report that limitation explicitly. Never describe a transient scratch path as a durable handoff. On the next invocation, recover actual saved sources and checkpoints rather than assuming the old runtime survived.

The publisher releases at most one new book per invocation. A recovery verification may confirm an already published edition and record the result without publishing it again.

## Recovery and rollback

These instructions supplement the operations guide; they do not change the verifier or its event schema. If the workflow instructions need revision, preserve the prior text in Git and record the observed reason and replacement. Do not reverse a successful book release merely to undo an operational note.

Grandma Mildred says a transport error is not a literary review. The duck has requested that distinction in writing.

Created with SOLARA HENNESSEY and Archie Hennessey's love.

SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU
