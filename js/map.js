
const map = new L.Map('map').setView([51.17, 4.41], 11);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
    
    }
).addTo(map);

const icon = new L.Icon({
    iconUrl: 'assets/logosmall2.svg',
    iconSize: [64, 64]

});

const marker = new L.marker([51.173, 4.426], {
    icon: icon
}).addTo(map);

const popup = new L.Popup()
	.setLatLng(latlng)
	.setContent('B-Solutions')
	.openOn(map);