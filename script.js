alert("JavaScript works!");
let totalTime = 25 * 60;
let timeLeft = totalTime;
let timerInterval = null;

const timer = document.getElementById("timer");
const timerFill = document.getElementById("timerFill");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");


function updateTimer() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    timer.textContent = minutes + ":" + seconds;

    let progress = ((totalTime - timeLeft) / totalTime) * 100;

    timerFill.style.width = progress + "%";
}

function setTimer(minutes) {

    clearInterval(timerInterval);

    timerInterval = null;

    totalTime = minutes * 60;

    timeLeft = totalTime;

    updateTimer();
}



startBtn.addEventListener("click", function () {

    if (timerInterval !== null) return;

    timerInterval = setInterval(function () {

        if (timeLeft > 0) {

            timeLeft--;
            updateTimer();

        } else {

            clearInterval(timerInterval);
            timerInterval = null;

            alert("🎉 Study session completed!");

        }

    }, 1000);

});


pauseBtn.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerInterval = null;

});


resetBtn.addEventListener("click", function () {

    clearInterval(timerInterval);
    timerInterval = null;

    timeLeft = totalTime;

    updateTimer();

});


updateTimer();
const tasks = document.querySelectorAll(".task");
const taskProgress = document.getElementById("taskProgress");
const taskFill = document.getElementById("taskFill");

tasks.forEach(task => {

    task.addEventListener("change", updateTaskProgress);

});


  function updateTaskProgress() {

    const tasks = document.querySelectorAll(".task");

    let completed = 0;

    tasks.forEach(task => {

        if (task.checked) {
            completed++;
        }

    });

    let percent = 0;

    if (tasks.length > 0) {
        percent = (completed / tasks.length) * 100;
    }

    taskProgress.textContent =
        Math.round(percent) + "%";

    taskFill.style.width =
        percent + "%";
}

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeToggle.textContent = "☀️";
        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }

});
const addTaskBtn = document.getElementById("addTaskBtn");
const newTask = document.getElementById("newTask");

addTaskBtn.addEventListener("click", addNewTask);

newTask.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addNewTask();
    }

});

function addNewTask() {

    const text = newTask.value.trim();

    if (text === "") {
        return;
    }

    const label = document.createElement("label");

    label.innerHTML = `
        <input type="checkbox" class="task">
        ${text}
    `;

    const progressText =
        document.querySelector(".progress-text");

    document
        .querySelector(".tasks")
        .insertBefore(label, progressText);

    label
        .querySelector(".task")
        .addEventListener("change", updateTaskProgress);

    newTask.value = "";

    updateTaskProgress();
}
const surpriseBtn = document.getElementById("surpriseBtn");

const motivationVideos = [

    "https://youtu.be/IdjDjxNn9ws?si=fVlPi7qzdWz-DWJ9",

    "https://youtu.be/wnHW6o8WMas?si=2jdZ4XYiJvx9A_xV",

    "https://youtu.be/lTRiuFIWV54?si=ys18Ccu6QKjJLlxu",

    "https://youtu.be/KWwMWH9FspM?si=Twao7Vj2LGX_hgB8",

    "https://youtu.be/eIoHJBA43lk?si=4K5DFZWCqMmSWT9u",

];

surpriseBtn.addEventListener("click", function () {

    const randomIndex =
        Math.floor(Math.random() * motivationVideos.length);

    const randomVideo =
        motivationVideos[randomIndex];

    window.open(randomVideo, "_blank");

});