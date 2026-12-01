
const map = new L.Map('map').setView([51.169497, 4.420905], 15);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
    
    }
).addTo(map);

const icon = new L.Icon({
    iconUrl: '../assets/pin.svg',
    iconSize: [48, 48]

});

const marker = new L.marker([51.169497, 4.420905], {
    icon: icon
}).addTo(map);

const popup = new L.Popup()
	.setLatLng(latlng)
	.setContent('B-Solutions')
	.openOn(map);