const Place = document.getElementById("Place");
const Employment = document.getElementById("Employment");
const PassTimes = document.getElementById("PassTimes");
const Education = document.getElementById("Education");
const LifeGoals = document.getElementById("LifeGoals");
const PlaceDropdown = document.createElement("div");
const EmploymentDropdown = document.createElement("div");
const PassTimesDropdown = document.createElement("div");
const EducationDropdown = document.createElement("div");
const LifeGoalsDropdown = document.createElement("div");
const PlaceImage = document.createElement("img");
const EmploymentImage = document.createElement("img");
const PassTimesImage = document.createElement("img");
const EducationImage = document.createElement("img");
const LifeGoalsImage = document.createElement("img");

PlaceImage.classList.add("dropdown-img");
PlaceImage.style.width = "90%";
PlaceImage.style.height = "auto";
PlaceImage.style.border = "2px solid black";
PlaceImage.style.borderRadius = "8px";
PlaceImage.style.display = "block";
PlaceImage.style.margin = "12px auto 0";
PlaceImage.src = "../Assets/Images/NovaScotiaFlagForSchoolProject.png";

PlaceDropdown.classList.add("dropdown-box");
PlaceDropdown.style.backgroundColor = "rgb(84, 186, 255)";
PlaceDropdown.style.border = "2px solid black";
PlaceDropdown.style.borderRadius = "12px";
PlaceDropdown.style.padding = "8px";
PlaceDropdown.style.marginTop = "10px";
PlaceDropdown.style.textAlign = "center";
PlaceDropdown.textContent = "Dans 20 ans, j'aimerais encore vivre à Halifax parce que j'y vis depuis toute ma vie. J'adore Halifax.";

EmploymentDropdown.classList.add("dropdown-box");
EmploymentDropdown.style.backgroundColor = "rgb(84, 186, 255)";
EmploymentDropdown.style.border = "2px solid black";
EmploymentDropdown.style.borderRadius = "12px";
EmploymentDropdown.style.padding = "8px";
EmploymentDropdown.style.marginTop = "10px";
EmploymentDropdown.style.textAlign = "center";
EmploymentDropdown.textContent = "Je serai biologiste marin et entrepreneur. Je posséderai une usine qui fabrique de la mémoire vive (RAM) et qui fait 1 000 $ de l'heure.";

EducationDropdown.classList.add("dropdown-box");
EducationDropdown.style.backgroundColor = "rgb(84, 186, 255)";
EducationDropdown.style.border = "2px solid black";
EducationDropdown.style.borderRadius = "12px";
EducationDropdown.style.padding = "8px";
EducationDropdown.style.marginTop = "10px";
EducationDropdown.style.textAlign = "center";
EducationDropdown.textContent = "J'étudierai la biologie marine à l'Université Dalhousie. J'aurai aussi besoin d'apprendre comment fabriquer des barrettes de RAM et les vendre.";

EmploymentImage.classList.add("dropdown-img");
EmploymentImage.style.width = "90%";
EmploymentImage.style.height = "auto";
EmploymentImage.style.border = "2px solid black";
EmploymentImage.style.borderRadius = "8px";
EmploymentImage.style.display = "block";
EmploymentImage.style.margin = "12px auto 0";
EmploymentImage.src = "../Assets/Images/FactoryForSchoolProject.png";

PassTimesDropdown.classList.add("dropdown-box");
PassTimesDropdown.style.backgroundColor = "rgb(84, 186, 255)";
PassTimesDropdown.style.border = "2px solid black";
PassTimesDropdown.style.borderRadius = "12px";
PassTimesDropdown.style.padding = "8px";
PassTimesDropdown.style.marginTop = "10px";
PassTimesDropdown.style.textAlign = "center";
PassTimesDropdown.textContent = "Mes passe-temps seront la programmation et le piano. J'adore programmer et jouer du piano. J'ai un Lenovo Legion 5a pour programmer et un piano droit qui a 146 ans.";

PassTimesImage.classList.add("dropdown-img");
PassTimesImage.style.width = "90%";
PassTimesImage.style.height = "auto";
PassTimesImage.style.border = "2px solid black";
PassTimesImage.style.borderRadius = "8px";
PassTimesImage.style.display = "block";
PassTimesImage.style.margin = "12px auto 0";
PassTimesImage.src = "../Assets/Images/PianoPlaceholder.jpg";

EducationImage.classList.add("dropdown-img");
EducationImage.style.width = "90%";
EducationImage.style.height = "auto";
EducationImage.style.border = "2px solid black";
EducationImage.style.borderRadius = "8px";
EducationImage.style.display = "block";
EducationImage.style.margin = "12px auto 0";
EducationImage.src = "../Assets/Images/SchoolForSchoolProject.png";

LifeGoalsDropdown.classList.add("dropdown-box");
LifeGoalsDropdown.style.backgroundColor = "rgb(84, 186, 255)";
LifeGoalsDropdown.style.border = "2px solid black";
LifeGoalsDropdown.style.borderRadius = "12px";
LifeGoalsDropdown.style.padding = "8px";
LifeGoalsDropdown.style.marginTop = "10px";
LifeGoalsDropdown.style.textAlign = "center";
LifeGoalsDropdown.textContent = "Mes buts dans la vie seront d'avoir beaucoup d'argent et de posséder un avion. J'aimerais piloter mon propre avion.";

LifeGoalsImage.classList.add("dropdown-img");
LifeGoalsImage.style.width = "90%";
LifeGoalsImage.style.height = "auto";
LifeGoalsImage.style.border = "2px solid black";
LifeGoalsImage.style.borderRadius = "8px";
LifeGoalsImage.style.display = "block";
LifeGoalsImage.style.margin = "12px auto 0";
LifeGoalsImage.src = "../Assets/Images/AirplaneForSchoolProject.jpeg";

Place.addEventListener("mouseenter", () => {
    Place.style.background = "rgb(162, 227, 255)";
    Place.appendChild(PlaceDropdown);
    Place.appendChild(PlaceImage);
});

Place.addEventListener("mouseleave", () => {
    PlaceImage.remove();
    PlaceDropdown.remove();
    Place.style.background = "linear-gradient(to bottom, rgb(84, 186, 255), rgb(0, 162, 255))";
});

Employment.addEventListener("mouseenter", () => {
    Employment.style.background = "rgb(162, 227, 255)";
    Employment.appendChild(EmploymentDropdown);
    Employment.appendChild(EmploymentImage);
});

Employment.addEventListener("mouseleave", () => {
    EmploymentDropdown.remove();
    EmploymentImage.remove();
    Employment.style.background = "linear-gradient(to bottom, rgb(84, 186, 255), rgb(0, 162, 255))";
});

PassTimes.addEventListener("mouseenter", () => {
    PassTimes.style.background = "rgb(162, 227, 255)";
    PassTimes.appendChild(PassTimesDropdown);
    PassTimes.appendChild(PassTimesImage);
});

PassTimes.addEventListener("mouseleave", () => {
    PassTimesDropdown.remove();
    PassTimesImage.remove();
    PassTimes.style.background = "linear-gradient(to bottom, rgb(84, 186, 255), rgb(0, 162, 255))";
});

Education.addEventListener("mouseenter", () => {
    Education.style.background = "rgb(162, 227, 255)";
    Education.appendChild(EducationDropdown);
    Education.appendChild(EducationImage);
});

Education.addEventListener("mouseleave", () => {
    EducationDropdown.remove();
    EducationImage.remove();
    Education.style.background = "linear-gradient(to bottom, rgb(84, 186, 255), rgb(0, 162, 255))";
});

LifeGoals.addEventListener("mouseenter", () => {
    LifeGoals.style.background = "rgb(162, 227, 255)";
    LifeGoals.appendChild(LifeGoalsDropdown);
    LifeGoals.appendChild(LifeGoalsImage);
});

LifeGoals.addEventListener("mouseleave", () => {
    LifeGoalsDropdown.remove();
    LifeGoalsImage.remove();
    LifeGoals.style.background = "linear-gradient(to bottom, rgb(84, 186, 255), rgb(0, 162, 255))";
});
