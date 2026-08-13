const map = new mapboxgl.Map({

    accessToken: mapToken,

    container: "map",

    style: "mapbox://styles/mapbox/streets-v12",

    center: listing.geometry.coordinates,

    zoom: 12

});


// ================= MAP CONTROLS =================

map.addControl(
    new mapboxgl.NavigationControl({
        showCompass: true
    }),
    "top-right"
);

map.addControl(
    new mapboxgl.FullscreenControl(),
    "top-right"
);


// ================= MARKER =================

const marker = new mapboxgl.Marker({
    color: "#FF385C"
})

.setLngLat(listing.geometry.coordinates)

.setPopup(

    new mapboxgl.Popup({

        offset: 25,

        closeButton: true,

        closeOnClick: false,

        maxWidth: "300px"

    })

    .setHTML(`

        <div class="map-popup">

            <div class="map-popup-icon">

                <i class="fa-solid fa-location-dot"></i>

            </div>


            <div class="map-popup-content">

                <h4>
                    ${listing.location}
                </h4>

                <p>
                    Exact location provided after booking
                </p>

            </div>

        </div>

    `)

)

.addTo(map);