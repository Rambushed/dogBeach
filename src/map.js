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

export function createMarker(map) {
    //create a new marker at given coordinates and add to existing map passed as param
    const marker = new Marker([-42.88, 147.33]).addTo(map);

    //create popup window for the marker when tapped
    marker.bindPopup("<b>Test Marker</b><br>cool.").openPopup();

    //add marker to map
    marker.addTo(map);
};