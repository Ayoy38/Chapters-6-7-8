"use strict";
/* FIRST = needed for the menus (loader waits for these), REST = loads quietly in the background */
const FIRST = CFG.assets.first.map(asset);
const REST = CFG.assets.rest.map(asset);
const ASSETS = FIRST.concat(REST);
