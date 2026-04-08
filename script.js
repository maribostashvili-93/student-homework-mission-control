const { course, missions, helpTopics, resources, quizzes, onboarding, repoGuide } =
  window.COURSE_DATA;

const missionGrid = document.querySelector("#mission-grid");
const missionSearch = document.querySelector("#mission-search");
const missionFilter = document.querySelector("#mission-filter");
const completedCount = document.querySelector("#completed-count");
const pendingCount = document.querySelector("#pending-count");
const activeTrack = document.querySelector("#active-track");
const heroWelcome = document.querySelector("#hero-welcome");
const heroProgressText = document.querySelector("#hero-progress-text");
const heroProgressBar = document.querySelector("#hero-progress-bar");
const mentorTipButton = document.querySelector("#mentor-tip");
const mentorTipText = document.querySelector("#mentor-tip-text");
const helpAccordion = document.querySelector("#help-accordion");
const resourceGrid = document.querySelector("#resource-grid");
const quizGrid = document.querySelector("#quiz-grid");
const onboardingList = document.querySelector("#onboarding-list");
const drawerHelpList = document.querySelector("#drawer-help-list");
const helpToggle = document.querySelector("#help-toggle");
const helpClose = document.querySelector("#help-close");
const helpDrawer = document.querySelector("#help-drawer");
const drawerBackdrop = document.querySelector("#drawer-backdrop");
const repoTitle = document.querySelector("#repo-title");
const repoText = document.querySelector("#repo-text");
const upcomingList = document.querySelector("#upcoming-list");

heroWelcome.textContent = course.welcome;
repoTitle.textContent = repoGuide.title;
repoText.textContent = repoGuide.text;

function renderOnboarding() {
  onboardingList.innerHTML = onboarding.map((item) => `<li>${item}</li>`).join("");
}

function renderHelp() {
  helpAccordion.innerHTML = helpTopics
    .map(
      (topic, index) => `
        <article class="accordion-item">
          <button type="button" aria-expanded="${index === 0 ? "true" : "false"}">
            ${topic.title}
          </button>
          <p ${index === 0 ? "" : "hidden"}>${topic.body}</p>
        </article>
      `
    )
    .join("");

  drawerHelpList.innerHTML = helpTopics
    .map((topic) => `<li><strong>${topic.title}:</strong> ${topic.body}</li>`)
    .join("");

  helpAccordion.querySelectorAll(".accordion-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.nextElementSibling;
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      panel.hidden = expanded;
    });
  });
}

function renderResources() {
  resourceGrid.innerHTML = resources
    .map(
      (resource) => `
        <article class="resource-card">
          <p class="eyebrow">რესურსი</p>
          <h3>${resource.title}</h3>
          <p>${resource.text}</p>
          <a href="${resource.link}" target="${
            resource.link.startsWith("http") ? "_blank" : "_self"
          }" rel="noreferrer">გახსნა</a>
        </article>
      `
    )
    .join("");
}

function renderUpcoming() {
  const upcoming = missions
    .filter((mission) => mission.status !== "დასრულებული")
    .slice(0, 4);

  upcomingList.innerHTML = upcoming
    .map(
      (mission) => `
        <article class="upcoming-item">
          <div class="upcoming-date">${mission.dueDate}</div>
          <div class="upcoming-copy">
            <strong>${mission.title}</strong>
            <span>${mission.status} • ${mission.difficulty}</span>
          </div>
        </article>
      `
    )
    .join("");
}

function missionProgressWidth(status) {
  if (status === "დასრულებული") return 100;
  if (status === "მუშაობაში") return 58;
  return 16;
}

function renderMissions() {
  const searchTerm = missionSearch.value.trim().toLowerCase();
  const filterValue = missionFilter.value;
  const filtered = missions.filter((mission) => {
    const matchesSearch =
      mission.title.toLowerCase().includes(searchTerm) ||
      mission.summary.toLowerCase().includes(searchTerm) ||
      mission.category.toLowerCase().includes(searchTerm);
    const matchesFilter = filterValue === "all" || mission.status === filterValue;
    return matchesSearch && matchesFilter;
  });

  if (!filtered.length) {
    missionGrid.innerHTML =
      '<div class="empty-state">ამ ფილტრით და საძიებო სიტყვით შესაბამისი მისია ვერ მოიძებნა.</div>';
    return;
  }

  missionGrid.innerHTML = filtered
    .map(
      (mission) => `
        <article class="mission-card">
          <div class="mission-top">
            <div class="mission-emoji">${mission.emoji}</div>
            <div class="mission-copy">
              <h3>${mission.title}</h3>
              <p>${mission.summary}</p>
            </div>
          </div>
          <div class="mission-meta">
            <span class="status-tag">${mission.status}</span>
            <span class="difficulty-tag">${mission.difficulty}</span>
            ${mission.isNew ? '<span class="new-tag">ახალი</span>' : ""}
          </div>
          <div class="preview-box">
            ${mission.preview
              .map((item) => `<span class="preview-pill">${item}</span>`)
              .join("")}
          </div>
          <div class="mission-meta mission-foot">
            <span>${mission.category}</span>
            <span>დედლაინი: ${mission.dueDate}</span>
          </div>
          <div class="progress-track">
            <span style="width: ${missionProgressWidth(mission.status)}%"></span>
          </div>
          <div class="mission-actions">
            <a class="mission-link primary-button" href="${mission.githubUrl}" target="_blank" rel="noreferrer">დავალების გახსნა</a>
            <a class="mission-link secondary-button" href="assignment.html?id=${mission.id}">დეტალები</a>
          </div>
        </article>
      `
    )
    .join("");

  missionGrid.querySelectorAll(".mission-card").forEach((card, index) => {
    card.addEventListener("mouseenter", () => {
      mentorTipText.textContent = filtered[index].mentorTip;
    });
  });
}

function renderProgress() {
  const completed = missions.filter((mission) => mission.status === "დასრულებული").length;
  const active = missions.filter((mission) => mission.status !== "დასრულებული").length;
  const currentMission =
    missions.find((mission) => mission.status === "მუშაობაში") || missions[1];
  const percentage = Math.round((completed / missions.length) * 100);

  completedCount.textContent = String(completed);
  pendingCount.textContent = String(active);
  activeTrack.textContent = currentMission.category;
  heroProgressText.textContent = `${completed} / ${missions.length} დასრულებული`;
  heroProgressBar.style.width = `${percentage}%`;
}

function renderQuizzes() {
  quizGrid.innerHTML = quizzes
    .map(
      (quiz) => `
        <article class="quiz-card" data-quiz-id="${quiz.id}">
          <p class="eyebrow">${quiz.topic}</p>
          <h3>${quiz.title}</h3>
          <form>
            ${quiz.questions
              .map(
                (question, index) => `
                  <section class="quiz-question" data-question-index="${index}">
                    <strong>${index + 1}. ${question.prompt}</strong>
                    ${question.options
                      .map(
                        (option, optionIndex) => `
                          <button class="quiz-option" type="button" data-option-index="${optionIndex}">
                            ${option}
                          </button>
                        `
                      )
                      .join("")}
                  </section>
                `
              )
              .join("")}
            <button class="primary-button quiz-submit" type="submit">პასუხების შემოწმება</button>
          </form>
          <div class="quiz-result" aria-live="polite"></div>
        </article>
      `
    )
    .join("");

  quizGrid.querySelectorAll(".quiz-card").forEach((card) => {
    const quiz = quizzes.find((item) => item.id === card.dataset.quizId);
    const selections = {};

    card.querySelectorAll(".quiz-option").forEach((button) => {
      button.addEventListener("click", () => {
        const questionEl = button.closest(".quiz-question");
        const questionIndex = Number(questionEl.dataset.questionIndex);

        questionEl.querySelectorAll(".quiz-option").forEach((optionButton) => {
          optionButton.classList.remove("selected");
        });

        button.classList.add("selected");
        selections[questionIndex] = Number(button.dataset.optionIndex);
      });
    });

    card.querySelector("form").addEventListener("submit", (event) => {
      event.preventDefault();
      let score = 0;
      const feedback = [];

      quiz.questions.forEach((question, index) => {
        if (selections[index] === question.answer) {
          score += 1;
        } else {
          feedback.push(question.explanation);
        }
      });

      const result = card.querySelector(".quiz-result");
      result.textContent = `ქულა: ${score}/${quiz.questions.length}. ${
        feedback[0] || "შესანიშნავია, ეს ქვიზი სწორად გაიარე."
      }`;
    });
  });
}

function toggleDrawer(open) {
  helpDrawer.classList.toggle("open", open);
  helpDrawer.setAttribute("aria-hidden", String(!open));
  drawerBackdrop.hidden = !open;
}

mentorTipButton.addEventListener("click", () => {
  const nextMission =
    missions.find((mission) => mission.status !== "დასრულებული") || missions[0];
  mentorTipText.textContent = nextMission.mentorTip;
});

missionSearch.addEventListener("input", renderMissions);
missionFilter.addEventListener("change", renderMissions);
helpToggle.addEventListener("click", () => toggleDrawer(true));
helpClose.addEventListener("click", () => toggleDrawer(false));
drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

renderOnboarding();
renderHelp();
renderResources();
renderUpcoming();
renderProgress();
renderMissions();
renderQuizzes();
