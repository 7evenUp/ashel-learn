# Progressive slots example

The paid `implementing-slots` route passes `SlotsExample` into the optional
`PostLayout.example` column. Other articles keep their ordinary layout.

The MDX article owns progression through `<SlotsStep stage="…" />` checkpoints.
Place a checkpoint after the explanation or code that introduces a behavior;
it can sit halfway through a section. `steps.ts` defines their order and labels.
Checkpoint IDs must be unique and follow that order in the article.

`useSlotsStep` follows the last checkpoint above the reading line in either
scroll direction, including anchor navigation and layout changes. At the bottom
of the article it activates the final checkpoint even if that section is short.

`SlotsDemo` uses the source project's sizes, assets, Motion animations, outcomes
and stop timings. The `outcomes` stage intentionally removes blur too early,
matching the bug explained in the article; `individual-blur` fixes it. The sound
section currently has no implementation code in the article, so its demo uses
the provided project's completed behavior.

Animations start only on a click. Changing stages, resetting, hiding the document
or collapsing the mobile example cancels animations, scheduled stops and sounds.
Reduced motion preserves the controls and outcomes without reel animation.
Audio is initialized and decoded only after the reader enables it.
