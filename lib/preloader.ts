/**
 * The preloader and the hero meet here. The hero says when its picture is
 * ready; the preloader says when it has lifted, and only then does the
 * hero's own intro play.
 */

let heroReady!: () => void;
let curtainUp!: () => void;

export const whenHeroReady = new Promise<void>((r) => (heroReady = r));
export const whenCurtainUp = new Promise<void>((r) => (curtainUp = r));

export const markHeroReady = () => heroReady();
export const raiseCurtain = () => curtainUp();
