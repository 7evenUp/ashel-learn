# Progressive slots example

The `/posts/implementing-slots` route passes `SlotsExample` into the optional
`PostLayout.example` column. Other articles keep their ordinary layout.

The MDX article owns progression through `<SlotsStep stage="…" />` checkpoints.
Place a checkpoint after the explanation or code that introduces a behavior;
it can sit halfway through a section. `steps.ts` defines their order and labels.
Checkpoint IDs must be unique and follow that order in the article.

`hooks/useSlotsStep` reads the article's checkpoints again on scrolling, resizing
and DOM changes, so streamed MDX is included. At the bottom it activates the
final checkpoint even if that section is short.

`SlotsDemo` composes preparation screens and `components/SlotsMachine`.
`hooks/useSlotsPlayback` owns animation resources and playback state;
`SlotsScene` draws the reels and `SlotsControls` displays actions and status.
`steps.ts` owns progression, `constants.ts` owns geometry and timing.
The `outcomes` stage intentionally removes blur too early,
matching the bug explained in the article; `individual-blur` fixes it. The sound
section currently has no implementation code in the article, so its demo uses
the provided project's completed behavior.

Animations start only on a click. Changing stages, resetting, hiding the document
or collapsing the mobile example cancels animations, scheduled stops and sounds.
Reduced motion preserves the controls and outcomes without reel animation.
`hooks/useSlotsSound` owns the sound preference and loading state.
`lib/SlotsAudio` creates audio only after a click, shares pending loads and
aborts them on cleanup. Sounds and the final playback state follow animation
completion; timers only delay the second and third jackpot reels.

Application UI uses Tailwind and `cn`; `PostLayout` owns its responsive columns
and example placement. The feature has no global stylesheet.

Run `pnpm test:slots` for the audio cleanup, retry, caching and reopening checks.
