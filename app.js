const people = [
  {
    id: "lin",
    name: "林晓",
    avatar: "avatar-a",
    known: "相识 12 年 4 个月",
    firstMet: "2013.09.03",
    lastMet: "2026.05.18",
    count: 32,
    tags: ["大学", "旅行", "很重要"],
    summary: "上一次见面 15 天前 · 上海",
    milestones: [
      ["2013", "在大学迎新晚会上第一次聊天"],
      ["2017", "毕业后第一次一起旅行"],
      ["2024", "成为彼此重要决定的见证人"],
    ],
  },
  {
    id: "chen",
    name: "陈野",
    avatar: "avatar-b",
    known: "相识 8 年 2 个月",
    firstMet: "2018.04.12",
    lastMet: "2026.04.29",
    count: 21,
    tags: ["工作", "咖啡", "老友"],
    summary: "上一次见面 34 天前 · 杭州",
    milestones: [
      ["2018", "在第一份工作项目里认识"],
      ["2021", "深夜聊过一次很长的职业选择"],
      ["2026", "一起整理了旧照片"],
    ],
  },
  {
    id: "su",
    name: "苏禾",
    avatar: "avatar-c",
    known: "相识 5 年 9 个月",
    firstMet: "2020.09.21",
    lastMet: "2026.03.16",
    count: 18,
    tags: ["城市", "电影", "自在"],
    summary: "上一次见面 78 天前 · 成都",
    milestones: [
      ["2020", "在一次朋友聚会上认识"],
      ["2023", "第一次一起跨年"],
      ["2025", "在成都见了一场很好的展"],
    ],
  },
];

let encounters = [
  {
    id: 1,
    personId: "lin",
    date: "2026.05.18",
    place: "上海 · 武康路",
    title: "傍晚散步和一顿很慢的晚饭",
    note: "聊了近况、工作和一些没来得及说完的变化。",
    photo: "photo-a",
  },
  {
    id: 2,
    personId: "chen",
    date: "2026.04.29",
    place: "杭州 · 西溪",
    title: "雨后咖啡馆",
    note: "把去年没整理的照片翻了一遍，很多细节又回来了。",
    photo: "photo-b",
  },
  {
    id: 3,
    personId: "su",
    date: "2026.03.16",
    place: "成都 · 玉林",
    title: "短暂路过也认真见面",
    note: "只有两个小时，但像补上了一段很长的空白。",
    photo: "photo-c",
  },
  {
    id: 4,
    personId: "lin",
    date: "2025.12.31",
    place: "上海 · 外滩",
    title: "一起跨过新年",
    note: "倒数结束后没有急着走，站在风里说了很多以后。",
    photo: "photo-d",
  },
];

const reminders = [
  { date: "06.12", title: "林晓生日", text: "还有 10 天，可以提前准备一句话。" },
  { date: "09.03", title: "相识 13 周年", text: "大学迎新的那天，已经过去很久了。" },
];

let selectedPersonId = "lin";
let activeTab = "home";
let peopleView = "list";
const viewHistory = [];

const tabTitles = {
  home: "那些生命里的人",
  people: "人物",
  timeline: "相遇时间线",
  add: "新增见面",
  memories: "回忆统计",
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function formatPerson(id) {
  return people.find((person) => person.id === id) || people[0];
}

function currentViewState() {
  return { tab: activeTab, peopleView };
}

function setPeopleView(view) {
  peopleView = view;
  $("#peopleDirectory").classList.toggle("is-hidden", view !== "list");
  $("#profileDetail").classList.toggle("is-hidden", view !== "profile");
  $("#navTitle").textContent = view === "profile" ? "人物档案" : tabTitles.people;
}

function switchTab(tab, options = {}) {
  const { record = true, peopleMode = "list" } = options;
  if (!tab || !$(`#screen-${tab}`)) return;
  const isSameView = tab === activeTab && (tab !== "people" || peopleMode === peopleView);
  if (isSameView) return;
  if (record) {
    viewHistory.push(currentViewState());
  }
  activeTab = tab;
  $$(".screen").forEach((screen) => screen.classList.remove("is-active"));
  $(`#screen-${tab}`).classList.add("is-active");
  $$(".tab").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === tab);
  });
  $("#navTitle").textContent = tabTitles[tab];
  if (tab === "people") {
    setPeopleView(peopleMode);
  }
}

function restoreView(state) {
  activeTab = state.tab;
  $$(".screen").forEach((screen) => screen.classList.remove("is-active"));
  $(`#screen-${state.tab}`).classList.add("is-active");
  $$(".tab").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === state.tab);
  });
  $("#navTitle").textContent = tabTitles[state.tab];
  if (state.tab === "people") {
    setPeopleView(state.peopleView || "list");
  }
}

function goBack() {
  const previousTab = viewHistory.pop();
  restoreView(previousTab || { tab: "home", peopleView: "list" });
}

function renderRecentList(items = people) {
  $("#recentList").innerHTML = items
    .map(
      (person) => `
        <button class="person-row" data-person="${person.id}" type="button" aria-label="查看${person.name}">
          <div class="avatar ${person.avatar}" aria-hidden="true"></div>
          <div>
            <strong>${person.name}</strong>
            <p>${person.summary}</p>
          </div>
          <span class="person-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </span>
        </button>
      `,
    )
    .join("");
}

function renderReminders() {
  $("#reminderGrid").innerHTML = reminders
    .map(
      (item) => `
        <article class="reminder-card">
          <span class="date">${item.date}</span>
          <strong>${item.title}</strong>
          <p>${item.text}</p>
        </article>
      `,
    )
    .join("");
}

function renderPeopleList() {
  $("#peopleList").innerHTML = people
    .map(
      (person) => `
        <button class="person-row" data-person="${person.id}" type="button" aria-label="查看${person.name}">
          <div class="avatar ${person.avatar}" aria-hidden="true"></div>
          <div>
            <strong>${person.name}</strong>
            <p>${person.known} · ${person.count} 条记录</p>
          </div>
          <span class="person-arrow" aria-hidden="true">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </span>
        </button>
      `,
    )
    .join("");
}

function renderProfile() {
  const person = formatPerson(selectedPersonId);
  $("#profileAvatar").className = `avatar avatar-large ${person.avatar}`;
  $("#peopleTitle").textContent = person.name;
  $("#profileKnown").textContent = person.known;
  $("#profileTags").innerHTML = person.tags.map((tag) => `<span>${tag}</span>`).join("");
  $("#firstMet").textContent = person.firstMet;
  $("#lastMet").textContent = person.lastMet;
  $("#meetingCount").textContent = person.count;
  $("#profileMilestones").innerHTML = person.milestones
    .map(([year, text]) => `<article><strong>${year}</strong><span>${text}</span></article>`)
    .join("");
}

function renderTimeline(filter = "all") {
  const visible = encounters.filter((item) => filter === "all" || item.personId === filter);
  $("#timelineList").innerHTML = visible
    .map((item) => {
      const person = formatPerson(item.personId);
      return `
        <article class="timeline-card">
          <div class="photo-thumb ${item.photo}" aria-hidden="true"></div>
          <div>
            <span>${item.date} · ${person.name}</span>
            <strong>${item.title}</strong>
            <p>${item.place}</p>
            <p>${item.note}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderPeoplePicker() {
  $("#peoplePicker").innerHTML = people
    .map(
      (person, index) => `
        <label>
          <input type="radio" name="person" value="${person.id}" ${index === 0 ? "checked" : ""} />
          ${person.name}
        </label>
      `,
    )
    .join("");
}

function renderHeatmap() {
  const levels = [0, 1, 0, 2, 3, 1, 0, 4, 2, 0, 1, 2, 0, 3, 1, 0, 0, 2, 4, 1, 0, 3, 2, 1, 0, 1, 3, 0, 2, 4, 1, 0, 2, 0, 1, 3];
  $("#heatmap").innerHTML = levels
    .map((level) => `<span data-level="${level}" aria-label="记录强度 ${level}"></span>`)
    .join("");
}

function updateStats() {
  $("#statPeople").textContent = people.length + 25;
  $("#statRecords").textContent = encounters.length + 142;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  setTimeout(() => toast.classList.remove("is-visible"), 1800);
}

function applyInitialRoute() {
  const tab = new URLSearchParams(window.location.search).get("tab");
  if (tab && tabTitles[tab]) {
    switchTab(tab, { record: false, peopleMode: "list" });
  }
}

function bindEvents() {
  $('.mini-nav [aria-label="返回"]').addEventListener("click", goBack);

  $$(".tab").forEach((button) => {
    button.addEventListener("click", () => {
      switchTab(button.dataset.tab, {
        peopleMode: "list",
        record: button.dataset.tab !== activeTab,
      });
    });
  });

  $$("[data-tab-target]").forEach((button) => {
    button.addEventListener("click", () => switchTab(button.dataset.tabTarget));
  });

  $("#recentList").addEventListener("click", (event) => {
    const row = event.target.closest(".person-row[data-person]");
    if (!row) return;
    selectedPersonId = row.dataset.person;
    renderProfile();
    switchTab("people", { peopleMode: "profile" });
  });

  $("#peopleList").addEventListener("click", (event) => {
    const row = event.target.closest(".person-row[data-person]");
    if (!row) return;
    selectedPersonId = row.dataset.person;
    renderProfile();
    switchTab("people", { peopleMode: "profile" });
  });

  $$(".segmented [data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".segmented [data-filter]").forEach((item) => item.classList.remove("is-selected"));
      button.classList.add("is-selected");
      renderTimeline(button.dataset.filter);
    });
  });

  $$("[data-memory-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      $$("[data-memory-tab]").forEach((item) => item.classList.remove("is-selected"));
      button.classList.add("is-selected");
      $$(".memory-panel").forEach((panel) => panel.classList.remove("is-active"));
      $(`#memory-${button.dataset.memoryTab}`).classList.add("is-active");
    });
  });

  $("#searchInput").addEventListener("input", (event) => {
    const keyword = event.target.value.trim().toLowerCase();
    const filtered = people.filter((person) => {
      const content = [person.name, person.summary, ...person.tags].join(" ").toLowerCase();
      return content.includes(keyword);
    });
    renderRecentList(keyword ? filtered : people);
  });

  $("#memoryForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const personId = form.get("person") || "lin";
    const date = String(form.get("date") || "2026-06-02").replaceAll("-", ".");
    const place = form.get("place") || "未命名地点";
    const mood = form.get("mood") || "轻松";
    const note = form.get("note") || "一次新的见面记录。";
    encounters = [
      {
        id: Date.now(),
        personId,
        date,
        place,
        title: `${mood}的一次见面`,
        note,
        photo: "photo-b",
      },
      ...encounters,
    ];
    selectedPersonId = personId;
    renderTimeline("all");
    updateStats();
    showToast("已保存到时间线");
    switchTab("timeline");
  });
}

function init() {
  renderRecentList();
  renderReminders();
  renderPeopleList();
  renderProfile();
  renderTimeline();
  renderPeoplePicker();
  renderHeatmap();
  updateStats();
  bindEvents();
  applyInitialRoute();
}

init();
