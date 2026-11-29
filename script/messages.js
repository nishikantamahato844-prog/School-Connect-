
// School Connect - Parent Teacher Messaging

const userRole = sessionStorage.getItem("userRole") || "student";
const userName = sessionStorage.getItem("userName") || "User";
const schoolCode = sessionStorage.getItem("schoolCode") || "GHS001";
const studentName = sessionStorage.getItem("studentName") || "Student Name";

const hasAccess = ["parent", "teacher"].includes(userRole);

const messagingApp = document.getElementById("messagingApp");
const accessMessage = document.getElementById("accessMessage");

const contactList = document.getElementById("contactList");
const contactSearch = document.getElementById("contactSearch");
const messageList = document.getElementById("messageList");
const messageForm = document.getElementById("messageForm");
const messageInput = document.getElementById("messageInput");

const emptyChat = document.getElementById("emptyChat");
const activeChat = document.getElementById("activeChat");

const messageKey = `schoolConnectMessages_${schoolCode}`;

let selectedContact = null;

// Demo contacts
const teachers = [
  {
    id: "teacher_physics",
    name: "Physics Teacher",
    role: "Teacher",
    subject: "Physics"
  },
  {
    id: "teacher_chemistry",
    name: "Chemistry Teacher",
    role: "Teacher",
    subject: "Chemistry"
  },
  {
    id: "teacher_math",
    name: "Mathematics Teacher",
    role: "Teacher",
    subject: "Mathematics"
  },
  {
    id: "teacher_biology",
    name: "Biology Teacher",
    role: "Teacher",
    subject: "Biology"
  }
];

const parents = [
  {
    id: "parent_1",
    name: "Parent One",
    role: "Parent",
    student: "Aarav Sharma",
    className: "Class XI"
  },
  {
    id: "parent_2",
    name: "Parent Two",
    role: "Parent",
    student: "Priya Das",
    className: "Class XI"
  },
  {
    id: "parent_3",
    name: "Parent Three",
    role: "Parent",
    student: "Rahul Mahato",
    className: "Class X"
  }
];

// Load local demo messages
function loadMessages() {
  try {
    const saved = JSON.parse(localStorage.getItem(messageKey) || "{}");

    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
      return saved;
    }
  } catch (error) {
    console.error("Unable to load messages:", error);
  }

  return {};
}

let conversations = loadMessages();

function saveMessages() {
  localStorage.setItem(messageKey, JSON.stringify(conversations));
}

// Current user's contacts
const contacts = userRole === "parent" ? teachers : parents;

// Access control
if (!hasAccess) {
  accessMessage.hidden = false;
} else {
  messagingApp.hidden = false;

  document.getElementById("contactHeading").textContent =
    userRole === "parent" ? "Teachers" : "Parents";

  renderContacts();
}

// Display contact list
function renderContacts() {
  contactList.replaceChildren();

  const searchTerm = contactSearch.value.toLowerCase().trim();

  const filteredContacts = contacts.filter(contact => {
    const searchableText = [
      contact.name,
      contact.subject || "",
      contact.student || "",
      contact.className || ""
    ].join(" ").toLowerCase();

    return searchableText.includes(searchTerm);
  });

  document.getElementById("contactCount").textContent =
    filteredContacts.length;

  if (filteredContacts.length === 0) {
    const empty = document.createElement("p");
    empty.className = "no-contacts";
    empty.textContent = "No contacts found.";
    contactList.appendChild(empty);
    return;
  }

  filteredContacts.forEach(contact => {
    const button = document.createElement("button");
    button.className = "contact-item";

    if (selectedContact?.id === contact.id) {
      button.classList.add("active");
    }

    const avatar = document.createElement("div");
    avatar.className = "contact-avatar";
    avatar.textContent = contact.name.charAt(0).toUpperCase();

    const details = document.createElement("div");
    details.className = "contact-details";

    const name = document.createElement("h4");
    name.textContent = contact.name;

    const description = document.createElement("p");

    description.textContent =
      userRole === "parent"
        ? contact.subject + " Teacher"
        : contact.student + " • " + contact.className;

    details.append(name, description);
    button.append(avatar, details);

    button.addEventListener("click", () => {
      openConversation(contact);
    });

    contactList.appendChild(button);
  });
}

// Open a conversation
function openConversation(contact) {
  selectedContact = contact;

  emptyChat.hidden = true;
  activeChat.hidden = false;

  document.getElementById("chatAvatar").textContent =
    contact.name.charAt(0).toUpperCase();

  document.getElementById("chatName").textContent =
    contact.name;

  document.getElementById("chatRole").textContent =
    userRole === "parent"
      ? contact.subject + " Teacher"
      : "Parent of " + contact.student;

  renderContacts();
  renderMessages();
}

// Get conversation key
function getConversationId(contact) {
  return userRole === "parent"
    ? `${userName}_${contact.id}`
    : `${contact.id}_${userName}`;
}

// Display conversation messages
function renderMessages() {
  if (!selectedContact) return;

  messageList.replaceChildren();

  const conversationId = getConversationId(selectedContact);
  const messages = conversations[conversationId] || [];

  if (messages.length === 0) {
    const empty = document.createElement("p");
    empty.className = "no-contacts";
    empty.textContent = "No messages yet. Start the conversation!";
    messageList.appendChild(empty);
    return;
  }

  messages.forEach(message => {
    const bubble = document.createElement("div");

    bubble.className =
      "message " +
      (message.senderRole === userRole ? "sent" : "received");

    const content = document.createElement("div");
    content.textContent = message.text;

    const time = document.createElement("small");

    const date = new Date(message.timestamp);

    time.textContent = date.toLocaleString([], {
      dateStyle: "short",
      timeStyle: "short"
    });

    bubble.append(content, time);
    messageList.appendChild(bubble);
  });

  messageList.scrollTop = messageList.scrollHeight;
}

// Send message
messageForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!hasAccess || !selectedContact) return;

  const text = messageInput.value.trim();

  if (!text) return;

  const conversationId = getConversationId(selectedContact);

  if (!Array.isArray(conversations[conversationId])) {
    conversations[conversationId] = [];
  }

  conversations[conversationId].push({
    text: text,
    sender: userName,
    senderRole: userRole,
    timestamp: new Date().toISOString()
  });

  saveMessages();

  messageInput.value = "";
  renderMessages();
});

// Search contacts
contactSearch.addEventListener("input", renderContacts);
