import '@fontsource/anton/400.css';
import '@fontsource-variable/inter';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/project.css';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { initSmooth } from './modules/smooth.js';
import { initMenu } from './modules/menu.js';
import { initCursor } from './modules/cursor.js';
import { initMagnetic } from './modules/magnetic.js';
import { initReveals } from './modules/reveal.js';
import { initHero } from './modules/hero.js';
import { initStatement } from './modules/statement.js';
import { initNumbers } from './modules/numbers.js';
import { initMarquees } from './modules/marquee.js';
import { initClock } from './modules/clock.js';
import { initTopbar } from './modules/topbar.js';
import { renderProjectGrid, renderProjectPage } from './modules/projects.js';

gsap.registerPlugin(ScrollTrigger);

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.toggle('reduced-motion', reduced);
document.documentElement.classList.add('js');

// 1. Render data-driven markup first so every animation below can find its targets.
renderProjectGrid();
renderProjectPage();
initMarquees();

// 2. Shared chrome.
initSmooth(reduced);
initMenu(reduced);
initClock();
initTopbar();
initCursor(reduced);
initMagnetic(reduced);

// 3. Page motion.
initHero(reduced);
initStatement(reduced);
initNumbers(reduced);
initReveals(reduced);

// Pins depend on final layout: recalculate once fonts and images have settled.
document.fonts?.ready.then(() => ScrollTrigger.refresh());
window.addEventListener('load', () => ScrollTrigger.refresh());
