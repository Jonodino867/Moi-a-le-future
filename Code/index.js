const Place = document.getElementById("Place");
const Employment = document.getElementById("Employment");
const PassTimes = document.getElementById("PassTimes");
const PlaceDropdown = document.createElement("div");
const EmploymentDropdown = document.createElement("div");
const PassTimesDropdown = document.createElement("div");
const PlaceImage = document.createElement("img");
const EmploymentImage = document.createElement("img");
const PassTimesImage = document.createElement("img");

PlaceImage.style.width = "90%";
PlaceImage.style.height = "auto";
PlaceImage.style.border = "2px solid black";
PlaceImage.style.borderRadius = "8px";
PlaceImage.style.display = "block";
PlaceImage.style.margin = "12px auto 0";
PlaceImage.src = "../Assets/Images/NovaScotiaFlagForSchoolProject.png";

PlaceDropdown.style.backgroundColor = "rgb(84, 186, 255)";
PlaceDropdown.style.border = "2px solid black";
PlaceDropdown.style.borderRadius = "12px";
PlaceDropdown.style.textAlign = "center";
PlaceDropdown.textContent = "Dans 20 ans, j'aimerais encore vivre à Halifax parce que je vis à Halifax depuis toute ma vie. J'adore Halifax.";

EmploymentDropdown.style.backgroundColor = "rgb(84, 186, 255)";
EmploymentDropdown.style.border = "2px solid black";
EmploymentDropdown.style.borderRadius = "12px";
EmploymentDropdown.style.textAlign = "center";
EmploymentDropdown.textContent = "Je serai biologiste marin et entrepreneur. Je posséderai une usine qui fabrique de la mémoire vive (RAM) qui fait 1 000$ par l'heur";

EmploymentImage.style.width = "90%";
EmploymentImage.style.height = "auto";
EmploymentImage.style.border = "2px solid black";
EmploymentImage.style.borderRadius = "8px";
EmploymentImage.style.display = "block";
EmploymentImage.style.margin = "12px auto 0";
EmploymentImage.src = "../Assets/Images/FactoryNoBackgroundForSchoolProject.png";

PassTimesDropdown.style.backgroundColor = "rgb(84, 186, 255)";
PassTimesDropdown.style.border = "2px solid black";
PassTimesDropdown.style.borderRadius = "12px";
PassTimesDropdown.style.textAlign = "center";
PassTimesDropdown.textContent = "Mes passe-temps seront la programmation et le piano. J'adore programmer et jouer du piano. J'ai un Lenovo Legion 5a pour programmer et un piano droit qui a 146 ans.";

PassTimesImage.style.width = "90%";
PassTimesImage.style.height = "auto";
PassTimesImage.style.border = "2px solid black";
PassTimesImage.style.borderRadius = "8px";
PassTimesImage.style.display = "block";
PassTimesImage.style.margin = "12px auto 0";
PassTimesImage.src = "../Assets/Images/PianoPlaceholder.jpg";

Place.addEventListener("mouseenter", () => {
    Place.style.background = "rgb(162, 227, 255)";
    Place.appendChild(PlaceDropdown);
    Place.appendChild(PlaceImage);
});

Place.addEventListener("mouseleave", () => {
    PlaceImage.remove();
    PlaceDropdown.remove();
    Place.style.background = "linear-gradient(to bottom, rgb(84, 186, 255), rgb(0, 162, 255))";
})

Employment.addEventListener("mouseenter", () => {
    Employment.style.background = "rgb(162, 227, 255)";
    Employment.appendChild(EmploymentDropdown);
    Employment.appendChild(EmploymentImage);
});

Employment.addEventListener("mouseleave", () => {
    EmploymentDropdown.remove();
    EmploymentImage.remove();
    Employment.style.background = "linear-gradient(to bottom, rgb(84, 186, 255), rgb(0, 162, 255))";
})

PassTimes.addEventListener("mouseenter", () => {
    PassTimes.style.background = "rgb(162, 227, 255)";
    PassTimes.appendChild(PassTimesDropdown);
    PassTimes.appendChild(PassTimesImage);
});

PassTimes.addEventListener("mouseleave", () => {
    PassTimesDropdown.remove();
    PassTimesImage.remove()
    PassTimes.style.background = "linear-gradient(to bottom, rgb(84, 186, 255), rgb(0, 162, 255))";
});