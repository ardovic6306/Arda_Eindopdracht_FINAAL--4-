var map =
L.map('map').setView([50.8503, 4.3517], 13);

/* TILE LAYER */

L.tileLayer(
'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
{
  maxZoom: 19,

  attribution: '&copy; OpenStreetMap'
}
).addTo(map);

/* CUSTOM ELITECARS ICON */

var logoIcon = L.icon({

  iconUrl: '../Afbeeldingen/Logo/logo.jpg',

  iconSize: [45, 45],

  iconAnchor: [22, 45],

  popupAnchor: [0, -40]
});

/* MARKER 1 */

L.marker(
[50.8503, 4.3517],
{ icon: logoIcon }

).addTo(map)

.bindPopup(
"<b>EliteCars Brussel</b><br>Hoofdgarage"
);

/* MARKER 2 */

L.marker(
[50.8798, 4.7005],
{ icon: logoIcon }

).addTo(map)

.bindPopup(
"<b>EliteCars Leuven</b><br>Showroom"
);