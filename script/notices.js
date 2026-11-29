
const userRole = sessionStorage.getItem("userRole") || "student";
const userName = sessionStorage.getItem("userName") || "School Member";
const schoolName = sessionStorage.getItem("schoolName") || "Golamara High School";
const schoolCode = sessionStorage.getItem("schoolCode") || "GHS001";

document.getElementById("schoolName").textContent = schoolName;

// Only teachers and school admins can publish.
const canPublish = ["admin", "teacher"].includes(userRole);
const openFormBtn = document.getElementById("openFormBtn");

openFormBtn.hidden = !canPublish;

const modal = document.getElementById("noticeModal");
const form = document.getElementById("noticeForm");
const noticeList = document.getElementById("noticeList");
const searchInput = document.getElementById("searchInput");
const noticeCount = document.getElementById("noticeCount");

let activeCategory = "All";

const storageKey = "schoolConnectNotices_" + schoolCode;

const sampleNotices = [
  {
    id: 1,
    title: "School will remain closed on Monday",
    category: "General",
    priority: "Important",
    content: "All students are informed that the school will remain closed on Monday. Regular classes will resume on the next working day.",
    author: "School Admin",
    date: "2026-11-28"
  },
  {
    id: 2,
    title: "Class XI test schedule",
    category: "Academic",
    priority: "Normal",
    content: "The upcoming test schedule has been announced for Class XI. Students should contact their respective subject teachers for further details.",
    author: "Class Teacher",
    date: "2026-11-26"
  },
  {
    id: 3,
    title: "Annual sports announcement",
    category: "Events",
    priority: "Normal",
    content: "Details about the annual sports event and participation will be shared by the school soon.",
    author: "Sports Teacher",
    date: "2026-11-24"
  }
];

function loadNotices() {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    return null;
  }
}

let notices = loadNotices();

if (!Array.isArray(notices)) {
  notices = sampleNotices;
  saveNotices();
}

function saveNotices() {
  localStorage.setItem(storageKey, JSON.stringify(notices));
}

function formatDate(dateString) {
  return new Date(dateString + "T00:00:00").toLocaleDateString(
    "en-IN",
    { day: "numeric", month: "short", year: "numeric" }
  );
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderNotices() {
  const searchText = searchInput.value.trim().toLowerCase();

  const filtered = notices.filter(notice => {
    const matchesCategory =
      activeCategory === "All" || notice.category === activeCategory;

    const matchesSearch =
      notice.title.toLowerCase().includes(searchText) ||
      notice.content.toLowerCase().includes(searchText) ||
      notice.category.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  noticeList.replaceChildren();

  noticeCount.textContent =
    filtered.length + (filtered.length === 1 ? " notice" : " notices");

  if (filtered.length === 0) {
    noticeList.appendChild(
      createElement("div", "empty-state", "No notices found.")
    );
    return;
  }

  filtered.sort((a, b) => b.date.localeCompare(a.date));

  filtered.forEach(notice => {
    const card = createElement(
      "article",
      "notice-card" + (notice.priority === "Important" ? " important" : "")
    );

    const meta = createElement("div", "notice-meta");

    const tag = createElement("span", "tag", notice.category);
    if (notice.priority === "Important") {
      tag.classList.add("important-tag");
      tag.textContent = "Important";
    }

    const date = createElement(
      "span",
      "notice-date",
      formatDate(notice.date)
    );

    meta.append(tag, date);
const title = createElement("h3", "", notice.title);

    const preview = createElement(
  "p",
  "notice-preview",
  notice.content
);

const readButton = createElement(
  "button",
  "read-btn",
  "Read full notice →"
);

readButton.type = "button";

readButton.addEventListener("click", () => {
  const expanded = preview.classList.toggle("expanded");

  readButton.textContent = expanded
    ? "Show less ↑"
    : "Read full notice →";
});

    const footer = createElement(
      "div",
      "notice-footer",
      "Published by " + notice.author
    );

    card.append(meta, title, preview, readButton, footer);
    noticeList.appendChild(card);
  });
}

// Open and close the publish form.
openFormBtn.addEventListener("click", () => {
  if (canPublish) modal.classList.add("show");
});

document.getElementById("closeFormBtn").addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});

// Publish a new notice.
form.addEventListener("submit", event => {
  event.preventDefault();

  if (!canPublish) return;

  const title = document.getElementById("noticeTitle").value.trim();
  const category = document.getElementById("noticeCategory").value;
  const priority = document.getElementById("noticePriority").value;
  const content = document.getElementById("noticeContent").value.trim();

  if (!title || !content) return;

  const newNotice = {
    id: Date.now(),
    title,
    category,
    priority,
    content,
    author: userName,
    date: new Date().toISOString().slice(0, 10)
  };

  notices.unshift(newNotice);
  saveNotices();

  form.reset();
  modal.classList.remove("show");
  activeCategory = "All";

  document.querySelectorAll(".filter").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === "All"
    );
  });

  searchInput.value = "";
  renderNotices();

  alert("Notice published successfully!");
});

// Category filters.
document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    document.querySelectorAll(".filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderNotices();
  });
});

// Search.
searchInput.addEventListener("input", renderNotices);

renderNotices();
