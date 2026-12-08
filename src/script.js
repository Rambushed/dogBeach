import { createMap, createMarker } from "./map.js";

async function start() {
    const map = createMap('map');
    const marker = createMarker(map)
}

start();