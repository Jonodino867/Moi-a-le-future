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

PlaceImage.style.width = "90%";
PlaceImage.style.height = "auto";
PlaceImage.style.border = "2px solid black";
PlaceImage.style.borderRadius = "8px";
PlaceImage.style.display = "block";
PlaceImage.style.margin = "12px auto 0";
PlaceImage.src = "../Assets/Images/NovaScotiaFlagForSchoolProject.png";

PlaceDropdown.style.backgroundColor = "rgb(84, 186, 255)";
PlaceDropdown.style.padding = "10px";
PlaceDropdown.style.fontSize = "12px"
PlaceDropdown.style.border = "2px solid black";
PlaceDropdown.style.borderRadius = "12px";
PlaceDropdown.style.textAlign = "center";
PlaceDropdown.textContent = "Dans 20 ans, j'aimerais encore vivre à Halifax parce que je vis à Halifax depuis toute ma vie. J'adore Halifax.";

EmploymentDropdown.style.backgroundColor = "rgb(84, 186, 255)";
EmploymentDropdown.style.padding = "10px";
EmploymentDropdown.style.fontSize = "12px"
EmploymentDropdown.style.border = "2px solid black";
EmploymentDropdown.style.borderRadius = "12px";
EmploymentDropdown.style.textAlign = "center";
EmploymentDropdown.textContent = "Je serai biologiste marin et entrepreneur. Je posséderai une usine qui fabrique de la mémoire vive (RAM) qui fait 1 000$ par l'heur";

EducationDropdown.style.backgroundColor = "rgb(84, 186, 255)";
EducationDropdown.style.padding = "10px";
EducationDropdown.style.fontSize = "12px"
EducationDropdown.style.border = "2px solid black";
EducationDropdown.style.borderRadius = "12px";
EducationDropdown.style.textAlign = "center";
EducationDropdown.textContent = "J'étudierai la biologie marine à l'Université Dalhousie. J'aurai besoin d'apprendre comment fabriquer des barrettes de RAM et les vendre.";

EmploymentImage.style.width = "90%";
EmploymentImage.style.height = "auto";
EmploymentImage.style.border = "2px solid black";
EmploymentImage.style.borderRadius = "8px";
EmploymentImage.style.display = "block";
EmploymentImage.style.margin = "12px auto 0";
EmploymentImage.src = "../Assets/Images/FactoryForSchoolProject.png";

PassTimesDropdown.style.backgroundColor = "rgb(84, 186, 255)";
PassTimesDropdown.style.padding = "10px";
PassTimesDropdown.style.fontSize = "12px"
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
PassTimesImage.src = "../Assets/Images/PianoAfterCanvaForSchoolProject.png";

EducationImage.style.width = "90%";
EducationImage.style.height = "auto";
EducationImage.style.border = "2px solid black";
EducationImage.style.borderRadius = "8px";
EducationImage.style.display = "block";
EducationImage.style.margin = "12px auto 0";
EducationImage.src = "../Assets/Images/SchoolForSchoolProject.png";

LifeGoalsDropdown.style.backgroundColor = "rgb(84, 186, 255)";
LifeGoalsDropdown.style.padding = "10px";
LifeGoalsDropdown.style.fontSize = "12px"
LifeGoalsDropdown.style.border = "2px solid black";
LifeGoalsDropdown.style.borderRadius = "12px";
LifeGoalsDropdown.style.textAlign = "center";
LifeGoalsDropdown.textContent = "Mes buts dans la vie seront d'avoir beaucoup d'argent et de posséder un avion. J'aimerais piloter mon avion.";

LifeGoalsImage.style.width = "90%";
LifeGoalsImage.style.height = "auto";
LifeGoalsImage.style.border = "2px solid black";
LifeGoalsImage.style.borderRadius = "8px";
LifeGoalsImage.style.display = "block";
LifeGoalsImage.style.margin = "12px auto 0";
LifeGoalsImage.src = "../Assets/Images/AirplaneForSchoolProjectAfterCanva.png";

Place.addEventListener("mouseenter", () => {
    Place.appendChild(PlaceDropdown);
    Place.appendChild(PlaceImage);
});

Place.addEventListener("mouseleave", () => {
    PlaceImage.remove();
    PlaceDropdown.remove();
})

Employment.addEventListener("mouseenter", () => {
    Employment.appendChild(EmploymentDropdown);
    Employment.appendChild(EmploymentImage);
});

Employment.addEventListener("mouseleave", () => {
    EmploymentDropdown.remove();
    EmploymentImage.remove();
})

PassTimes.addEventListener("mouseenter", () => {
    PassTimes.appendChild(PassTimesDropdown);
    PassTimes.appendChild(PassTimesImage);
});

PassTimes.addEventListener("mouseleave", () => {
    PassTimesDropdown.remove();
    PassTimesImage.remove()
});

Education.addEventListener("mouseenter", () => {
    Education.appendChild(EducationDropdown);
    Education.appendChild(EducationImage);
});

Education.addEventListener("mouseleave", () => {
    EducationDropdown.remove();
    EducationImage.remove();
});

LifeGoals.addEventListener("mouseenter", () => {
    LifeGoals.appendChild(LifeGoalsDropdown);
    LifeGoals.appendChild(LifeGoalsImage);
});

LifeGoals.addEventListener("mouseleave", () => {
    LifeGoalsDropdown.remove();
    LifeGoalsImage.remove();
});