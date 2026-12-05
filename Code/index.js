const Place = document.getElementById("Place");

const PlaceDropdown = document.createElement("div");

PlaceDropdown.textContent = "Dans 20 ans, j'aimerais encore vivre à Halifax parce que je vis à Halifax depuis toute ma vie. J'adore Halifax."

Place.addEventListener("mouseenter", () => {
    Place.style.background = "rgb(162, 227, 255)";
    Place.appendChild(PlaceDropdown);
});

Place.addEventListener("mouseleave", () => {
    PlaceDropdown.remove();
    Place.style.background = "linear-gradient(to bottom, rgb(84, 186, 255), rgb(0, 162, 255))";
})