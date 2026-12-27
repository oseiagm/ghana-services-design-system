---
title: Image and video
group: Content
status: Draft
summary: "Shows a picture, video or sound with a caption, credit and transcript."
also: "figure, transcript, audio"
use:
  - "The picture, video or sound tells people something the text does not."
avoid:
  - when: "It is only decoration."
    instead: "Leave it out. It costs people data."
  - when: "It contains text."
    instead: "Write the text on the page."
demos:
  - { id: main, title: "Image" }
  - { id: video, title: "Video with a transcript", note: "The recording is not real, so it will not play." }
keyboard:
  - { key: "Tab", action: "Moves to the player controls and the transcript" }
  - { key: "Enter or Space", action: "Opens or closes the transcript" }
access:
  built:
    - "The caption belongs to the picture for screen readers."
    - "The transcript opens without JavaScript."
  you:
    - "Write alt text, captions and transcripts."
    - "Never play sound or video by itself."
words:
  - { good: "A tall stone arch with a black star on top", bad: "Image of arch.jpg", why: "Describe what matters in the picture." }
tokens: [text-muted, action, focus, focus-band]
changes:
  - { date: 2026-12-27, text: "Added a React version." }
  - { date: 2026-12-27, text: "First version." }
---

## Always add words

- For a picture, write what it shows in the alt text. If it adds nothing, leave the alt text empty.
- For a video, add captions and a transcript.
- For sound, add a transcript.

## Respect people's data

Say how long a video is and how large. Never play it by itself, and set `preload="none"` so that nothing downloads until someone presses play.

## Real people

Get permission from the people in your photos, and from a parent or guardian for a child.
