import { createMap, createMarker } from "./map.js";

async function start() {
    // grab the beach json
    const data = await fetch('data.json');
    //convert the json data into array of js objects using .json()
    const beaches = await data.json();
    //create the map inside the div with id 'map'
    const map = createMap('map');
    //create the markers using the map and defined beaches array of js objects
    createMarker(map, beaches);
}

start();