
const user = {
  name: sessionStorage.getItem("userName") || "Mayank",
  role: (sessionStorage.getItem("userRole") || "student").toLowerCase(),
  school: sessionStorage.getItem("schoolName") || "Golamara High School"
};

const rolePages = {
  student: [
    ["⌂", "Home", "dashboard.html"],
    ["▤", "Notice Board", "notices.html"],
    ["♧", "Class Groups", "groups.html"],
    ["▥", "My Progress", "progress.html"],
    ["▷", "Videos", "videos.html"],
    ["♙", "Profile", "profile.html"]
  ],

  parent: [
    ["⌂", "Home", "dashboard.html"],
    ["▤", "Notice Board", "notices.html"],
    ["▥", "Child's Progress", "progress.html"],
    ["✉", "Contact Teachers", "messages.html"],
    ["♙", "Profile", "profile.html"]
  ],

  teacher: [
    ["⌂", "Home", "dashboard.html"],
    ["▤", "Notice Board", "notices.html"],
    ["♧", "Class Groups", "groups.html"],
    ["▷", "Videos", "videos.html"],
    ["✉", "Parent Messages", "messages.html"],
    ["♙", "Profile", "profile.html"]
  ],

  admin: [
    ["⌂", "Home", "dashboard.html"],
    ["▤", "Notice Board", "notices.html"],
    ["✎", "Manage Notices", "manage-notices.html"],
    ["♧", "Classes", "classes.html"],
    ["♙", "Profile", "profile.html"]
  ]
};

const quickPages = {
  student: [
    ["♙", "My Profile", "profile.html"],
    ["▤", "Notice Board", "notices.html"],
    ["♧", "Class Groups", "groups.html"],
    ["▥", "My Progress", "progress.html"],
    ["▷", "Videos", "videos.html"]
  ],

  parent: [
    ["♙", "My Profile", "profile.html"],
    ["▤", "Notice Board", "notices.html"],
    ["▥", "Child's Progress", "progress.html"],
    ["✉", "Contact Teachers", "messages.html"]
  ],

  teacher: [
    ["♙", "My Profile", "profile.html"],
    ["▤", "Notice Board", "notices.html"],
    ["♧", "Class Groups", "groups.html"],
    ["✉", "Parent Messages", "messages.html"],
    ["▷", "Videos", "videos.html"]
  ],

  admin: [
    ["♙", "My Profile", "profile.html"],
    ["▤", "Notice Board", "notices.html"],
    ["✎", "Manage Notices", "manage-notices.html"],
    ["♧", "Class Groups", "groups.html"]
  ]
};

const navigation = rolePages[user.role] || rolePages.student;
const quickAccess = quickPages[user.role] || quickPages.student;

document.getElementById("welcomeTitle").textContent =
  `Welcome back, ${user.name}!`;

document.getElementById("headerName").textContent = user.name;
document.getElementById("schoolName").textContent = user.school;

const initial = user.name.trim().charAt(0).toUpperCase() || "U";

document.getElementById("avatar").textContent = initial;
document.getElementById("welcomeAvatar").textContent = initial;

// Sidebar navigation
function createNavigation(items, containerId, mobile = false) {
  const container = document.getElementById(containerId);

  container.innerHTML = items.map(([icon, label, link]) => `
    <a href="${link}" class="nav-link ${label === "Home" ? "active" : ""}">
      <span>${icon}</span>
      <span>${mobile ? label : label}</span>
    </a>
  `).join("");
}

createNavigation(navigation, "sideNavigation");
createNavigation(
  navigation.filter(item =>
    ["Home", "Notice Board", "Class Groups", "Contact Teachers", "Profile"].includes(item[1])
  ).slice(0, 4),
  "mobileNavigation",
  true
);

// Quick access cards
document.getElementById("quickGrid").innerHTML =
  quickAccess.map(([icon, title, link]) => `
    <a href="${link}" class="quick-card">
      <span class="quick-icon">${icon}</span>
      <strong>${title}</strong>
    </a>
  `).join("");

// Demo notices
const notices = [
  {
    tag: "Important",
    title: "Half-Yearly Examination",
    description: "The examination schedule will be available on the notice board.",
    date: "Demo notice"
  },
  {
    tag: "Event",
    title: "Annual Sports Day",
    description: "Stay tuned for information about the annual sports event.",
    date: "Demo notice"
  }
];

document.getElementById("noticeList").innerHTML =
  notices.map(notice => `
    <article class="notice-item">
      <span class="notice-tag">${notice.tag}</span>
      <h3>${notice.title}</h3>
      <p>${notice.description}</p>
      <p>${notice.date}</p>
    </article>
  `).join("");

// Demo events
const events = [
  {
    date: "COMING SOON",
    title: "Annual Sports Day",
    description: "School event"
  },
  {
    date: "COMING SOON",
    title: "Parent-Teacher Meeting",
    description: "Meeting announcement"
  },
  {
    date: "COMING SOON",
    title: "School Examination",
    description: "Academic event"
  }
];

document.getElementById("eventList").innerHTML =
  events.map(event => `
    <article class="event-item">
      <span class="event-date">${event.date}</span>
      <h3>${event.title}</h3>
      <p>${event.description}</p>
    </article>
  `).join("");

// Logout
document.getElementById("logoutButton").addEventListener("click", () => {
  sessionStorage.clear();
  window.location.href = "login.html";
});
