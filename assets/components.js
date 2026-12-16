/* The library. Add a component here (plus its scene in /lab and a stub page in /c) and the
   home grid, filters, counts and prev/next update themselves. */
window.MIL = {
  links: {
    portfolio: 'https://dribbble.com/ibraheemolasupo',
    behance: 'https://www.behance.net/olasupoibraheem',
    linkedin: 'https://www.linkedin.com/in/ibraheemolasupo',
    x: 'https://x.com/Chumskiii'
  },
  components: [
    {
      slug: 'chat', scene: 'chat', batch: '01', tag: 'AI', card: 'wave',
      name: 'AI chat input',
      blurb: 'Send, stream, stop, and switch models mid-thought.',
      about: 'The composer of an AI assistant. Send becomes Stop while the answer streams, you can pick up where you stopped, and the model picker opens right from the composer.',
      tryIt: ['Type a message and press ↵', 'Stop it mid-answer, then hit Continue', 'Open the “Thought” row to see the steps', 'Switch models from the chip under the input'],
      why: [
        'The thread is anchored to the composer, so new messages push history up without a jump.',
        'Send turns into Stop in place: the control you need is already under your cursor.',
        'The answer streams in word by word with a soft fade, never a wall of text.',
        'The model picker grows from its chip, and only the label that changes morphs.'
      ],
      states: [['empty', 'Empty'], ['thinking', 'Thinking'], ['streaming', 'Streaming'], ['stopped', 'Stopped'], ['steps', 'Steps'], ['picker', 'Model picker']]
    },
    {
      slug: 'agent', scene: 'agent', batch: '01', tag: 'AI', card: 'wave',
      name: 'Agent run card',
      blurb: 'Steps run live, one fails, retry, then it folds into a summary.',
      about: 'A card that shows an AI agent working through a task: live step timers, a failure you can retry without leaving the card, and a one-line summary when it’s done.',
      tryIt: ['Click the card to start a run', 'Retry when the last step fails', 'Click the summary to open it again', 'Press R to reset'],
      why: [
        'Each step’s timer ticks live, so the wait always feels accounted for.',
        'The status pill reveals its new label from the left; the dot rides the edge.',
        'A failure stays in its row with the reason and a Retry. No modal.',
        'When it’s done the card folds into a summary. It’s an accordion, so height is allowed to move.'
      ],
      states: [['a-starting', 'Starting'], ['a-running', 'Running'], ['a-attention', 'Needs attention'], ['a-done', 'Done'], ['a-collapsed', 'Collapsed']]
    },
    {
      slug: 'kpi', scene: 'kpi', batch: '01', tag: 'Data', card: 'wave',
      name: 'Usage KPI card',
      blurb: 'Totals roll, bars rise in a wave, and the cap alert confirms inline.',
      about: 'An AI credits card that answers three questions at a glance: how much you’ve used, how fast, and what to do about it.',
      tryIt: ['Switch 7D, 30D and 90D', 'Scrub across the bars', 'Click the cap meter to add usage', 'Hit “Set a limit”, then Undo'],
      why: [
        'Only the digits that change roll, so your eye lands on the difference.',
        'Bars leave together and rise as one wave: one change, not thirty.',
        'The meter turns amber as it crosses 80%, when the meaning changes.',
        'The alert confirms in place. No toast to chase.'
      ],
      states: [['k-30', '30 days'], ['k-7', '7 days'], ['k-hover', 'Hover'], ['k-over', 'Over 80%'], ['k-limit', 'Limit set']]
    },
    {
      slug: 'cmdk', scene: 'cmdk', batch: '01', tag: 'Navigation', card: 'wave',
      name: '⌘K palette',
      blurb: 'Instant where it should be. Drill in, run inline, or ask Atlas.',
      about: 'A command palette for an AI workspace. Everything you do dozens of times a day is instant; motion only shows up where it explains where you are.',
      tryIt: ['Click inside, then type “chu”', 'Arrow down to the export and press ↵', 'Open “Change model ›”, then ⌫ to go back', 'Ask something no command matches'],
      why: [
        'Open, close, typing and ↑↓ are instant. A 100-times-a-day shortcut shouldn’t make you wait.',
        'Drilling in slides forward and going back slides the other way, so you always know which level you’re on.',
        'Actions finish inside their row: spinner, live count, then ✓. No toast.',
        'When nothing matches, Atlas takes the question instead of a dead end.'
      ],
      states: [['x-open', 'Open'], ['x-typing', 'Typing'], ['x-drill', 'Drill in'], ['x-ask', 'Ask Atlas'], ['x-running', 'Running'], ['x-done', 'Done']]
    },
    {
      slug: 'toast', scene: 'toast', tag: 'Feedback', card: 'wave',
      name: 'Toast stack',
      blurb: 'Toasts pile up, fan out on hover, swipe away, and finish their work in place.',
      about: 'Notifications for a SaaS workspace. A new toast pushes the pile back, hovering fans it out and pauses every timer, and a toast that’s still working turns into its own result.',
      tryIt: ['Fire a few toasts from the buttons', 'Hover the pile to fan it out; the timers stop', 'Drag a toast sideways to throw it away', 'Sync HubSpot, then hit Reconnect'],
      why: [
        'Depth is pure transform: each toast behind scales down 5% and lifts 10px, so the pile reads at a glance.',
        'Hovering pauses every timer. You can’t read a toast that’s leaving.',
        'The swipe follows your pointer 1:1, a quick flick is enough, and it leaves the way you threw it.',
        'A working toast finishes in place: its progress bar becomes the countdown, which only starts once the work is done.',
        'Fired from the keyboard, a toast just appears. No motion on keyboard actions.'
      ],
      states: [['t-enter', 'Enter'], ['t-stacked', 'Stacked'], ['t-expanded', 'Expanded'], ['t-working', 'Working'], ['t-swipe', 'Swipe'], ['t-error', 'Error']]
    },
    {
      slug: 'hold', scene: 'hold', tag: 'Feedback', card: 'wave',
      name: 'Hold to delete',
      blurb: 'A destructive button you have to mean: hold it for two seconds, or let go and nothing happens.',
      about: 'A danger-zone card for a SaaS project. Holding the button sweeps a red fill across it; letting go early drains it and explains why. When it fires, the project leaves, the page falls back to its empty state and Undo waits in a toast.',
      tryIt: ['Tap the button once and read what it says', 'Press and hold until it turns into Deleted', 'Hit Undo on the toast to bring the project back', 'Tab to the button and hold Space'],
      why: [
        'The fill is a timer, so it runs linear for 2s. It’s a clip-path, so nothing reflows, and the white label sits under the same clip.',
        'Letting go drains it in 200ms. Backing out should be faster than committing.',
        'A quick tap doesn’t shake; the description changes to tell you to keep holding.',
        'The card says what you’ll lose before you hold, and once it’s gone the page shows its empty state, not a ghost of the card.',
        'Undo comes from the toast stack, so the two components act as one system. Keyboard holds work too, without the press scale.'
      ],
      states: [['h-idle', 'Idle'], ['h-holding', 'Holding'], ['h-almost', 'Almost'], ['h-letgo', 'Let go'], ['h-deleted', 'Deleted'], ['h-empty', 'Empty'], ['h-keyboard', 'Keyboard']]
    },
    {
      slug: 'upload', scene: 'upload', tag: 'Feedback', card: 'wave',
      name: 'Upload dropzone',
      blurb: 'A drop zone that answers while you drag, then shows each file uploading and being read.',
      about: 'An “Add sources” panel for an AI assistant. The zone counts the files you’re carrying and names a type it can’t read before you let go. Files that are too big are stopped on drop, and each file shows two honest phases: uploading, then Atlas reading it.',
      tryIt: ['Drag real PDF, CSV or DOCX files from your desktop onto the zone', 'Drag an image over it and watch it say no', 'Drop a file over 25 MB, then remove it', 'Tab to the zone and press Enter to browse'],
      why: [
        'The drag states are overlays that fade in, so no colour ever animates; the tile lifts 2px, which is all the “yes” it needs.',
        'Size is checked on drop, so the error arrives before you wait for a failed upload, and it says by how much.',
        'Each file has two phases with one bar: bytes up, then pages or rows read. Ready means Atlas can use it, not just that it arrived.',
        'The zone steps aside into a slim row once files arrive, and the panel opens with a clip-path reveal instead of jumping.',
        '“Ask Atlas” only appears once every source is ready. Nothing is uploaded anywhere: the progress is simulated.'
      ],
      states: [['u-idle', 'Idle'], ['u-over', 'Drag over'], ['u-bad', 'Rejected'], ['u-uploading', 'Uploading'], ['u-reading', 'Reading'], ['u-large', 'Too large'], ['u-done', 'Done']]
    },
    {
      slug: 'share', scene: 'share', tag: 'Feedback', card: 'wave',
      name: 'Copy and share',
      blurb: 'Copy confirms in place: the button changes, a highlight shows what was copied, and the line below says who can open it.',
      about: 'A share popover for a report, plus an icon-only copy on an API key. Pick who can view, comment or edit, then copy: the button changes to “Copied” without changing its size, wipes a highlight across the link and tells you who the link works for and what they can do. If the browser blocks the clipboard, it selects the link and tells you what to press.',
      tryIt: ['Open Share, switch Can view to Can edit, then copy the link', 'Hover the copy icon on the API key, then click it', 'Tab to Copy and press Enter: it confirms without motion', 'Click inside the link and press ⌘C'],
      why: [
        '“Copied” is an action confirming itself, so it uses the accent tint, not the green of a status.',
        'The button is fixed-width and its states are stacked layers, so the label change never reflows and no colour animates.',
        'A highlight wipes across the link (clip-path) so you can see exactly what’s on your clipboard.',
        'Copying a link isn’t granting access, so the confirmation says who can open it.',
        'Blocked clipboard? The link is selected and the button says what to press: a next step, not an error. Keyboard copies stay instant.'
      ],
      states: [['s-idle', 'Idle'], ['s-open', 'Open'], ['s-role', 'Role'], ['s-role-changed', 'Can edit'], ['s-copied', 'Copied'], ['s-inline', 'Inline'], ['s-inline-copied', 'Inline copied'], ['s-blocked', 'Blocked'], ['s-keyboard', 'Keyboard']]
    },
    {
      slug: 'invite', scene: 'invite', tag: 'Forms', card: 'wave',
      name: 'Invite teammates',
      blurb: 'Type or paste emails and each one becomes a chip; teammates you know show up with their photo.',
      about: 'An invite field for a workspace. Typing a name suggests teammates, a pasted list splits into chips one after another, and duplicates are dropped with a nudge to the chip you already have. A bad address never blocks the send: it lands in red, you fix it in place, and a faded suggestion offers the rest of the domain. Inspired by the Layers skills chip picker.',
      tryIt: ['Type “ad” and pick a teammate with ↓ and Enter', 'Paste a list like “kemi@growth.co, tunde@growth, ada@growth.co”', 'Click the red chip, press Tab to accept the suggestion, then Enter', 'With the field empty, press Backspace twice'],
      why: [
        'Text becomes a chip right where you typed it, with a small scale-in; everything after it slides over instead of jumping.',
        'The Send button counts only valid chips and rolls just the digit, so a typo never stops the rest from going out.',
        'A bad chip turns back into text in place, so you fix it where it is, not at the end of the field.',
        'Backspace selects the last chip before it removes it: one press to check, a second to delete. Keyboard actions are instant.',
        'Removed chips wipe out to the left (clip-path) and the others close the gap; exits are faster than entries. No colour animates.'
      ],
      states: [['i-empty', 'Empty'], ['i-typing', 'Suggestions'], ['i-chip', 'Chip added'], ['i-pasted', 'Pasted list'], ['i-fixing', 'Fixing'], ['i-backspace', 'Backspace'], ['i-sent', 'Sent']]
    },
    {
      slug: 'meter', scene: 'meter', tag: 'Data', card: 'wave',
      name: 'Usage meter',
      blurb: 'Usage fills toward the cap, a warning arrives with one action, and raising the limit stretches the ceiling.',
      about: 'A monthly credits meter for an AI workspace. A hatched forecast shows where the month will end, so the warning explains itself. Raise the limit and the scale stretches: the bar rescales and the old cap slides to where it now sits, so you can see how much room you bought.',
      tryIt: ['Click the bar to add usage until it crosses 80%', 'Hit “Raise limit” and watch the old cap slide to the middle', 'Undo it, then click the bar until the limit is reached', 'Tab to the bar and press Enter: it works from the keyboard'],
      why: [
        'The amber arrives in the frame the fill crosses the 80% tick. Colours never animate: each tone is a layer that fades in.',
        'The hatched forecast is the reason for the warning, so you see it before you read it.',
        'The card grows for the warning in three slices: the top stays still, the sides stretch and the bottom edge moves down. The border never snaps ahead of what’s inside.',
        'Raising the limit rescales the scale instead of emptying the bar, and the old cap stays behind for a moment as “previous cap”.',
        'Only the digits that change roll. Real usage that ticks often would snap; only meaningful steps animate.'
      ],
      states: [['um-ok', 'On track'], ['um-near', 'Near the limit'], ['um-almost', 'Almost out'], ['um-raised', 'Limit raised'], ['um-reached', 'Limit reached']]
    },
    {
      slug: 'cost', scene: 'cost', tag: 'AI', card: 'wave',
      name: 'Live cost ticker',
      blurb: 'An AI run’s cost counts up as it writes, turns amber past the estimate, and settles into a receipt.',
      about: 'The footer of an AI research run. The cost starts at what reading the sources cost, climbs as the answer streams, and turns amber the moment it passes the estimate you saw before the run. When it finishes, the number becomes a button for a small receipt; stop it early and the receipt opens to show what you were charged.',
      tryIt: ['Click Run (or anywhere on the card) and watch the chip as the answer streams', 'Run it again and hit Stop partway through', 'When it settles, click the amount to open the receipt', 'Click a finished card to run it again, or press R to reset'],
      why: [
        'Tokens arrive dozens of times a second, so the chip only samples 4× a second. The fractions of a cent snap; only the cents roll.',
        'It starts at the input cost, because reading the sources is billed first. It never counts up from $0.',
        'Amber means something: it appears in the sample where the total passes the estimate you were given.',
        'When the run ends, Stop and the estimate leave while the amount slides into place and reveals its chevron, all in one movement.',
        'The receipt grows the card from the bottom edge (no height animation), and its rows arrive 50ms apart.'
      ],
      states: [['ct-start', 'Starting'], ['ct-stream', 'Streaming'], ['ct-over', 'Past the estimate'], ['ct-done', 'Settled'], ['ct-receipt', 'Receipt'], ['ct-stopped', 'Stopped']]
    },
    {
      slug: 'pay', scene: 'pay', tag: 'Feedback', card: 'wave',
      name: 'Hold to pay',
      blurb: 'A mobile payment sheet: hold the button and a ring closes, then the sheet grows into a full-screen receipt.',
      about: 'The positive sequel to Hold to delete, on a phone. Review who you are paying and what it costs, then press and hold: a ring closes inside the button over 1.5 seconds. Let go early and it unwinds; tap and it teaches you to hold. At the end the ring turns into a spinner while it sends, then the sheet grows to fill the screen and becomes the receipt.',
      tryIt: ['Press and hold the button until the ring closes', 'Let go halfway and watch it unwind', 'Just tap it once', 'Tap the dimmed screen to close the sheet, then Review transfer to open it again', 'After it sends, tap Done', 'Tab to the button and hold Space'],
      why: [
        'One value drives it: how long you have held. The ring is two half-rings turning inside clipped halves, so it is all transform and stays smooth on a phone.',
        'A positive action gets a shorter hold (1.5s) than a destructive one (Hold to delete is 2s), and letting go always unwinds fast (200ms).',
        'A tap is not ignored: the line under the button tells you to hold. People tap what they should hold.',
        'The ring and the spinner share one spot, so the same object carries you from holding to sending.',
        'On success the sheet grows into the receipt instead of swapping screens: the surface rises and the avatar, amount, details and button each travel from where they were to where they land, on one curve. Only new things enter: the badge, then the popper, then "Sent to" once the name has landed.',
        'On Android you also feel a tick on press, finish and success.'
      ],
      states: [['hp-review', 'Review'], ['hp-holding', 'Holding'], ['hp-almost', 'Almost there'], ['hp-early', 'Let go early'], ['hp-sending', 'Sending'], ['hp-sent', 'Sent']]
    },
    {
      slug: 'chart', scene: 'chart', tag: 'Data', card: 'wave',
      name: 'Chart range switch',
      blurb: 'Switch between 7, 30 and 90 days and the same line zooms out from today, while only the changing digits roll.',
      about: 'A dashboard card for API requests with a 7d / 30d / 90d switch. Every range is the same daily line on one fixed scale, pinned to today, so switching is a real zoom: older days slide in from the left, the line keeps its shape, and today never moves. The total rolls only the digits that change, and hovering the line shows the exact day.',
      tryIt: ['Switch to 30d, then 90d, then back to 7d', 'Switch again before the zoom finishes', 'Hover the line to read any day', 'Tab to the switch and use the arrow keys'],
      why: [
        'All 90 days are one path. A range is a horizontal scale of it anchored at the right edge, so the switch is transform only and the 2px stroke stays 2px (non-scaling stroke).',
        'The y-axis stays 0–250k for every range, so the zoom is honest: a day is the same height in every view, and today, its dot and its label never move.',
        'The old dates ride the zoom as they fade, and the new ones fade in near the end, so you see where they came from.',
        'The total keeps its digits aligned from the right: the ones that change roll, and when 90 days adds a digit, the rest glide over while the new one fades in.',
        'Hover and arrow keys are frequent, so they get no animation: the tooltip follows the pointer exactly and the arrows switch instantly.'
      ],
      states: [['cr-7d', '7 days'], ['cr-switch', 'Switching'], ['cr-30d', '30 days'], ['cr-90d', '90 days'], ['cr-scrub', 'Scrub']]
    }
  ]
};
