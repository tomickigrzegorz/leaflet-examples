/* eslint-disable no-undef */
/**
 * TileLayer
 */

// config map
const config = {
  crs: L.CRS.Simple,
  center: [0, 0],
  zoom: 5,
};

// calling map
const map = L.map("map", config);

// Used to load and display tile layers on the map
L.TileLayer.Picsum = L.TileLayer.extend({
  getTileUrl: (coords) => {
    const i = Math.ceil(Math.random() * 40);
    return `https://picsum.photos/seed/${i}/250/250`;
  },
  getAttribution: () =>
    "<a target='_blank' href='https://picsum.photos/'>Lorem Picsum</a>",
});

L.tileLayer.picsum = () => new L.TileLayer.Picsum();
// add to map
L.tileLayer.picsum().addTo(map);
