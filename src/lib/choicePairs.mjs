// A size with a colour inside it is saved as one choice, "L / Black", under the name "Size / Colour" (see productChoices.js in the client panel).
// The product page then asks for the size first and the colour second. Any other product keeps its one row of buttons.
const JOIN = " / ";

/** The two rows of buttons for a product whose choices are pairs, or null when it has one list. */
export function splitPairs(options, label) {
  const names = String(label ?? "").split(JOIN);
  const pairs = (options ?? []).map(option => String(option).split(JOIN));
  if (names.length !== 2 || pairs.length === 0 || pairs.some(pair => pair.length !== 2 || !pair[0].trim() || !pair[1].trim())) return null;
  return { firstName: names[0], secondName: names[1], firsts: [...new Set(pairs.map(pair => pair[0]))], seconds: [...new Set(pairs.map(pair => pair[1]))] };
}

export const pairOf = (first, second) => (first && second ? `${first}${JOIN}${second}` : "");

/** What to cross out: a size with no colour left, and the colours not left in the chosen size (or in any size before one is chosen). */
export function goneChoices(pairs, options, soldOut, first) {
  const can = (one, two) => options.includes(pairOf(one, two)) && !soldOut.includes(pairOf(one, two));
  return {
    firsts: pairs.firsts.filter(one => !pairs.seconds.some(two => can(one, two))),
    seconds: pairs.seconds.filter(two => !(first ? [first] : pairs.firsts).some(one => can(one, two))),
  };
}
