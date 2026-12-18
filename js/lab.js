// Real-lab readings: the owner measures something with their own meter and types the number.
// The app checks it against what that thing can really read (no self-grading).
// Lab item: { label, unit, min, max, notes: [{ below, say }] } — notes are checked in order.

// Is a real meter reading believable for this item? Returns { ok, msg }.
export function checkLab(item, value) {
  if (value < 0) return { ok: false, msg: 'A **minus sign** means the probes are swapped: red is on **−**. Swap them and measure again.' };
  if (value < item.min) return { ok: false, msg: 'That is almost nothing. Check: dial on **V**, screen says **DC**, black in **COM**, red in **VΩ**, probe tips pressed on the metal ends.' };
  if (value > item.max) return { ok: false, msg: `That is more than a ${item.label} can make. Check the decimal point, and that the dial isn’t on **mV**.` };
  const note = item.notes.find((n) => value < n.below) || item.notes.at(-1);
  return { ok: true, msg: note.say };
}

