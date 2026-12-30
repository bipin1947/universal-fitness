const trainers = {
    aarav: "Aarav Mehta",
    riya: "Riya Sharma",
    kabir: "Kabir Shah"
};

const weeklySchedule = {

    Monday: [
        ["6:00 AM", "Strength Training", "aarav", "60 min"],
        ["8:00 AM", "Cardio Fitness", "riya", "45 min"],
        ["6:00 PM", "Functional Training", "kabir", "45 min"]
    ],

    Tuesday: [
        ["6:30 AM", "Mobility & Stretching", "riya", "45 min"],
        ["9:00 AM", "Strength Training", "aarav", "60 min"],
        ["7:00 PM", "Group Fitness", "kabir", "45 min"]
    ],

    Wednesday: [
        ["6:00 AM", "Functional Training", "kabir", "45 min"],
        ["8:00 AM", "Cardio Fitness", "riya", "45 min"],
        ["6:00 PM", "Strength Training", "aarav", "60 min"]
    ],

    Thursday: [
        ["7:00 AM", "Group Fitness", "riya", "45 min"],
        ["9:00 AM", "Mobility & Stretching", "kabir", "45 min"],
        ["7:00 PM", "Strength Training", "aarav", "60 min"]
    ],

    Friday: [
        ["6:00 AM", "Strength Training", "aarav", "60 min"],
        ["8:00 AM", "Cardio Fitness", "riya", "45 min"],
        ["6:00 PM", "Functional Training", "kabir", "45 min"]
    ],

    Saturday: [
        ["7:00 AM", "Group Fitness", "riya", "45 min"],
        ["9:00 AM", "Strength Training", "aarav", "60 min"],
        ["5:00 PM", "Mobility & Stretching", "kabir", "45 min"]
    ],

    Sunday: [
        ["8:00 AM", "Mobility & Stretching", "riya", "45 min"],
        ["10:00 AM", "Functional Training", "kabir", "45 min"]
    ]

};


const dayButtons = document.querySelectorAll(".day-filter button");

const classList = document.getElementById("class-list");

const selectedDay = document.getElementById("selected-day");


// Display Schedule

function showSchedule(day) {

    selectedDay.textContent = day;

    dayButtons.forEach(button => {

        button.setAttribute(
            "aria-pressed",
            String(button.dataset.day === day)
        );

    });

    classList.replaceChildren();

    weeklySchedule[day].forEach(([time, name, trainer, duration]) => {

        const row = document.createElement("tr");

        [time, name, trainers[trainer], duration].forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const action = document.createElement("td");

        const link = document.createElement("a");

        link.href = "contact.html?trainer=" + encodeURIComponent(trainer);

        link.className = "btn btn-small";

        link.textContent = "Enquire";

        link.setAttribute("aria-label", "Enquire about " + name);

        action.appendChild(link);

        row.appendChild(action);

        classList.appendChild(row);

    });

}


// Day Button Click

dayButtons.forEach(button => {

    button.addEventListener("click", () => {

        showSchedule(button.dataset.day);

    });

});


// Default Day

showSchedule("Monday");