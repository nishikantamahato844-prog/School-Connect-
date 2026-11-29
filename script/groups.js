
const userRole = sessionStorage.getItem("userRole") || "student";
const userName = sessionStorage.getItem("userName") || "Student";
const schoolName = sessionStorage.getItem("schoolName") || "Golamara High School";
const schoolCode = sessionStorage.getItem("schoolCode") || "GHS001";
const userClass = sessionStorage.getItem("userClass") || "Class XI";

const isAdmin = userRole === "admin";
const hasAccess = ["student", "teacher", "admin"].includes(userRole);

// Parents and unknown roles cannot access groups.
if (!hasAccess) {
  document.querySelector(".container").replaceChildren();

  const message = document.createElement("h2");
  message.textContent = "You don't have permission to access Class Groups.";

  const back = document.createElement("a");
  back.href = "dashboard.html";
  back.textContent = "Return to Dashboard";

  document.querySelector(".container").append(message, back);
  throw new Error("Class Groups access denied.");
}

document.getElementById("schoolName").textContent = schoolName;

// Storage keys are separated by school.
const groupStorageKey = "schoolConnectGroups_" + schoolCode;
const messageStorageKey = "schoolConnectGroupMessages_" + schoolCode;

const sampleGroups = [
  {
    id: "group1",
    name: "Class XI - General",
    className: "Class XI",
    subject: "General",
    members: 32
  },
  {
    id: "group2",
    name: "Class XI - Science",
    className: "Class XI",
    subject: "Science",
    members: 24
  },
  {
    id: "group3",
    name: "Class XI - Mathematics",
    className: "Class XI",
    subject: "Mathematics",
    members: 18
  },
  {
    id: "group4",
    name: "Class X - General",
    className: "Class X",
    subject: "General",
    members: 35
  }
];

const sampleMessages = {
  group1: [
    {
      author: "Class Teacher",
      role: "teacher",
      text: "Welcome to the Class XI group!",
      time: "09:30 AM"
    },
    {
      author: "Rahul",
      role: "student",
      text: "Good morning, everyone.",
      time: "09:35 AM"
    }
  ],
  group2: [
    {
      author: "Science Teacher",
      role: "teacher",
      text: "Welcome to the Science discussion group.",
      time: "10:00 AM"
    }
  ],
  group3: [],
  group4: []
};

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    return fallback;
  }
}

let groups = readStorage(groupStorageKey, null);
let messages = readStorage(messageStorageKey, null);

if (!Array.isArray(groups)) {
  groups = sampleGroups;
  saveGroups();
}

if (!messages || typeof messages !== "object" || Array.isArray(messages)) {
  messages = sampleMessages;
  saveMessages();
}

let activeGroupId = null;

function saveGroups() {
  localStorage.setItem(groupStorageKey, JSON.stringify(groups));
}

function saveMessages() {
  localStorage.setItem(messageStorageKey, JSON.stringify(messages));
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
}

// Students only see their class groups in this prototype.
// Teachers and admins can see all listed groups.
function getVisibleGroups() {
  if (userRole === "student") {
    return groups.filter(group => group.className === userClass);
  }

  return groups;
}

// Render the group list.
function renderGroups() {
  const list = document.getElementById("groupList");
  const search = document.getElementById("groupSearch")
    .value.trim().toLowerCase();

  const visibleGroups = getVisibleGroups().filter(group =>
    group.name.toLowerCase().includes(search) ||
    group.subject.toLowerCase().includes(search) ||
    group.className.toLowerCase().includes(search)
  );

  list.replaceChildren();

  document.getElementById("groupCount").textContent =
    visibleGroups.length +
    (visibleGroups.length === 1 ? " group" : " groups");

  if (visibleGroups.length === 0) {
    list.appendChild(
      makeElement("div", "group-empty", "No groups found.")
    );
    return;
  }

  visibleGroups.forEach(group => {
    const button = makeElement(
      "button",
      "group-item" + (group.id === activeGroupId ? " active" : "")
    );

    button.type = "button";

    const icon = makeElement(
      "div",
      "group-icon",
      group.subject === "Science" ? "⚛" :
      group.subject === "Mathematics" ? "∑" : "G"
    );

    const info = makeElement("div", "group-info");

    const name = makeElement("strong", "", group.name);
    const details = makeElement(
      "small",
      "",
      group.className + " · " + group.members + " members"
    );

    info.append(name, details);
    button.append(icon, info);

    button.addEventListener("click", () => {
      openGroup(group.id);
    });

    list.appendChild(button);
  });
}

// Open a group.
function openGroup(groupId) {
  const group = getVisibleGroups().find(item => item.id === groupId);

  if (!group) return;

  activeGroupId = groupId;

  document.getElementById("emptyChat").hidden = true;
  document.getElementById("chatContent").hidden = false;

  document.getElementById("chatGroupName").textContent = group.name;
  document.getElementById("chatGroupInfo").textContent =
    group.className + " · " + group.members + " members";

  document.getElementById("deleteGroupBtn").hidden = !isAdmin;

  renderGroups();
  renderMessages();
}

// Render group messages.
function renderMessages() {
  const list = document.getElementById("messageList");
  list.replaceChildren();

  const groupMessages = messages[activeGroupId] || [];

  if (groupMessages.length === 0) {
    list.appendChild(
      makeElement("p", "no-messages", "No messages yet. Start the discussion!")
    );
    return;
  }

  groupMessages.forEach(message => {
    const mine = message.author === userName;

    const bubble = makeElement(
      "div",
      "message" + (mine ? " mine" : "")
    );

    const author = makeElement(
      "div",
      "message-author",
      message.author + (message.role === "teacher" ? " · Teacher" :
        message.role === "admin" ? " · Admin" : "")
    );

    const text = makeElement("p", "message-text", message.text);
    const time = makeElement("div", "message-time", message.time);

    bubble.append(author, text, time);
    list.appendChild(bubble);
  });

  list.scrollTop = list.scrollHeight;
}

// Send a message.
document.getElementById("messageForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!activeGroupId) return;

  const input = document.getElementById("messageInput");
  const text = input.value.trim();

  if (!text) return;

  if (!messages[activeGroupId]) {
    messages[activeGroupId] = [];
  }

  const now = new Date();

  const time = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit"
  });

  messages[activeGroupId].push({
    author: userName,
    role: userRole,
    text: text,
    time: time
  });

  saveMessages();
  input.value = "";
  renderMessages();
});

// Create group button: admin only.
const createGroupBtn = document.getElementById("createGroupBtn");
const groupModal = document.getElementById("groupModal");

createGroupBtn.hidden = !isAdmin;

createGroupBtn.addEventListener("click", () => {
  if (isAdmin) groupModal.classList.add("show");
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  groupModal.classList.remove("show");
});

groupModal.addEventListener("click", event => {
  if (event.target === groupModal) {
    groupModal.classList.remove("show");
  }
});

// Create a new group.
document.getElementById("groupForm").addEventListener("submit", event => {
  event.preventDefault();

  if (!isAdmin) return;

  const name = document.getElementById("newGroupName")
    .value.trim();

  const className = document.getElementById("newGroupClass").value;
  const subject = document.getElementById("newGroupSubject").value;

  if (!name || !className || !subject) return;

  const duplicate = groups.some(group =>
    group.name.toLowerCase() === name.toLowerCase() &&
    group.className === className
  );

  if (duplicate) {
    alert("A group with this name already exists for this class.");
    return;
  }

  const newGroup = {
    id: "group_" + Date.now(),
    name: name,
    className: className,
    subject: subject,
    members: 0
  };

  groups.unshift(newGroup);
  messages[newGroup.id] = [];

  saveGroups();
  saveMessages();

  document.getElementById("groupForm").reset();
  groupModal.classList.remove("show");

  renderGroups();
  openGroup(newGroup.id);
});

// Delete a group: admin only.
document.getElementById("deleteGroupBtn").addEventListener("click", () => {
  if (!isAdmin || !activeGroupId) return;

  const confirmed = confirm(
    "Delete this group and its demo messages?"
  );

  if (!confirmed) return;

  groups = groups.filter(group => group.id !== activeGroupId);
  delete messages[activeGroupId];

  saveGroups();
  saveMessages();

  activeGroupId = null;

  document.getElementById("chatContent").hidden = true;
  document.getElementById("emptyChat").hidden = false;

  renderGroups();
});

// Search groups.
document.getElementById("groupSearch").addEventListener(
  "input",
  renderGroups
);

// Initial page setup.
renderGroups();
