const coordinates = listingCoordinates || [74.48, 19.21];

 
const map = new maplibregl.Map({
    style: 'https://tiles.openfreemap.org/styles/liberty',
    center: coordinates, // India
    zoom: 4,
    container: 'map',
});

// Create a popup but do not add it yet
const popup = new maplibregl.Popup({ offset: 25 })
    .setText('Get accurate location after booking!.');

// Create a marker
const marker = new maplibregl.Marker()
    .setLngLat(coordinates)
    .setPopup(popup)  // Attach popup to marker
    .addTo(map);

// Now the popup will automatically appear when the user clicks the marker
