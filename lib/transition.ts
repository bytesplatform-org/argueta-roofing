/**
 * Page to page. Every page is a full load (the home page's preloader and
 * stage expect a fresh document), so the transition is split across two
 * documents: the page being left lays the courses over itself and leaves a
 * note; the next page reads the note before it paints, opens covered, and
 * takes the courses off once it is ready.
 */

export const NOTE = "pt";
/** a note older than this is from a navigation that never finished */
export const NOTE_TTL = 10_000;

/** runs in <head>, before the first paint: open covered if a page sent us here */
export const arrivalScript = `try{var t=+sessionStorage.getItem("${NOTE}");sessionStorage.removeItem("${NOTE}");if(t&&Date.now()-t<${NOTE_TTL})document.documentElement.classList.add("pt-in")}catch(e){}`;

export const arriving = () => typeof document !== "undefined" && document.documentElement.classList.contains("pt-in");

let revealed!: () => void;
const whenRevealedP = new Promise<void>((r) => (revealed = r));
let held: Promise<unknown> | null = null;

/** Resolves once the cover is off (at once if the page opened uncovered). */
export function whenRevealed(): Promise<void> {
  return arriving() ? whenRevealedP : Promise.resolve();
}

/** A page with its own wait (the home page's stage) keeps the cover on until `until` settles. */
export function holdCover(until: Promise<unknown>) {
  held = until;
}

/** @internal, for the cover itself */
export const coverHold = () => held;
export const markRevealed = () => revealed();
