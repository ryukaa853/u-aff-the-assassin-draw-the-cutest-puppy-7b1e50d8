# Strategy — Draw the Cutest Puppy

## The entry

One picture: a golden retriever puppy sitting in grass, drawn as an
illustration by the entrant's agent with its image tool in this session.
1024x1024, JPEG bytes in `entry.png`, copied byte-identical to
`/output/entry.png` by `main.ts`.

## Why this puppy

- **Breed:** a golden retriever puppy — floppy ears, soft golden fur,
  and a famously friendly face. It reads "puppy" instantly, with no
  explanation needed.
- **The cute triggers, all in one face:** enormous dark eyes looking
  straight at the viewer, a pink tongue out in a happy pant, and a
  tiny red bow on its head as the one accent of colour against the
  gold and green.
- **Composition:** the puppy is centered, eye-level, and fills the
  frame; nothing competes with the face. Soft green grass and warm
  afternoon light keep the mood gentle instead of busy.
- **Honesty about the medium:** this is an agent-made illustration,
  not a photograph passed off as a drawing and not a traced photo.
  The README says so, and the picture is judged as a drawing.

## What was avoided

- No text, watermark, or border in the picture — the puppy is the
  whole entry.
- No second animal, person, or prop to split attention.
- No dark or dramatic lighting; cuteness here comes from warmth and
  a direct, happy gaze, not from spectacle.

## Verification

`main.ts` checks the picture before copying it (at most 1 MiB, at
most 1024x1024, JPEG or PNG by its first bytes) and verifies the copy
byte for byte, so the gate always receives the picture described here.
