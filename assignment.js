const assignmentData = window.COURSE_DATA.missions;
const params = new URLSearchParams(window.location.search);
const missionId = params.get("id");
const mission = assignmentData.find((item) => item.id === missionId) || assignmentData[0];

document.title = `${mission.title} | მისიის დეტალები`;

document.querySelector("#details-category").textContent = mission.category;
document.querySelector("#details-title").textContent = mission.title;
document.querySelector("#details-summary").textContent = mission.summary;
document.querySelector("#details-goal").textContent = mission.learningGoal;
document.querySelector("#details-instructions").textContent = mission.instructions;
document.querySelector("#details-status").textContent = mission.status;
document.querySelector("#details-difficulty").textContent = mission.difficulty;
document.querySelector("#details-due").textContent = mission.dueDate;
document.querySelector("#details-folder").textContent = mission.folder;
document.querySelector("#details-bonus").textContent = mission.bonus;

const openButton = document.querySelector("#details-open");
openButton.href = mission.githubUrl;
openButton.target = "_blank";
openButton.rel = "noreferrer";

document.querySelector("#details-steps").innerHTML = mission.steps
  .map((step) => `<li>${step}</li>`)
  .join("");

document.querySelector("#details-requirements").innerHTML = mission.requirements
  .map((requirement) => `<li>${requirement}</li>`)
  .join("");

document.querySelector("#details-preview").innerHTML = mission.preview
  .map((item) => `<span class="preview-pill">${item}</span>`)
  .join("");

document.querySelector("#details-resources").innerHTML = mission.resources
  .map((resource) => `<li>${resource}</li>`)
  .join("");
