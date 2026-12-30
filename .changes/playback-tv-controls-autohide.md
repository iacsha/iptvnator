---
type: fix
area: playback
---
Auto-hide the player controls on Android TV when the video is maximized. The control bar stayed on screen because D-pad focus rests on a control and pinned it open; a focused control no longer pins on no-hover remotes, so the bar hides after a short idle and the first remote press only brings it back without triggering the focused control.
