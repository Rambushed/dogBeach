import {LeafletMap, TileLayer, Marker} from 'leaflet';

export function createMap(containerId) {

    // define the map inside the given containerId and set the view over tasmania
    const map = new LeafletMap(containerId).setView([-41.88, 146.33], 8);

    // use the openstreetmap API to generate the TileLayer
    new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,

    //creates an attribution overlay to accredit the API being used.
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    return map;
}

// takes beaches from a JSON file and makes markers using their data.
export function createMarker(map, beaches) {

    // take the beaches parameter and do this for each beach entry
    beaches.forEach(beach => {
        //create a new marker at given coordinates and add to existing map passed as param
        const marker = new Marker([beach.lat, beach.lng]).addTo(map);
        //create popup window for the marker when tapped with corresponding name from the current array item
        marker.bindPopup(`<b>${beach.name}</b>`);  
    });
};