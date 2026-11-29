
const userRole = sessionStorage.getItem("userRole") || "student";
const userName = sessionStorage.getItem("userName") || "School Member";
const schoolName = sessionStorage.getItem("schoolName") || "Golamara High School";
const schoolCode = sessionStorage.getItem("schoolCode") || "GHS001";

const profileKey = "schoolConnectProfile_" + schoolCode + "_" + userName;

let profile = {};

try {
  profile = JSON.parse(localStorage.getItem(profileKey)) || {};
} catch (error) {
  profile = {};
}

const roleNames = {
  student: "Student",
  parent: "Parent",
  teacher: "Teacher",
  admin: "School Admin"
};

const isStudent = userRole === "student";

// Display basic details.
document.getElementById("schoolName").textContent = schoolName;
document.getElementById("profileSchool").textContent = schoolName;
document.getElementById("profileName").textContent = userName;
document.getElementById("fullName").value = userName;
document.getElementById("profileRole").textContent =
  roleNames[userRole] || userRole;
document.getElementById("roleField").value =
  roleNames[userRole] || userRole;

document.getElementById("className").value =
  sessionStorage.getItem("userClass") || "Not assigned";

// Load saved contact details.
const emailInput = document.getElementById("email");
const mobileInput = document.getElementById("mobile");

emailInput.value = profile.email || sessionStorage.getItem("userEmail") || "";
mobileInput.value = profile.mobile || sessionStorage.getItem("userMobile") || "";

// Students can edit their picture and mobile number.
// Email changes are handled separately.
if (!isStudent) {
  document.getElementById("photoLabel").hidden = true;
  document.getElementById("photoInput").disabled = true;
  mobileInput.readOnly = true;
  mobileInput.placeholder = "Contact your School Admin to update";
  document.getElementById("saveProfileBtn").hidden = true;
  document.getElementById("changeEmailBtn").hidden = true;
}

// Load profile picture.
function showProfilePicture(imageData) {
  const image = document.getElementById("profileImage");
  const placeholder = document.getElementById("avatarPlaceholder");

  if (imageData) {
    image.src = imageData;
    image.style.display = "block";
    placeholder.style.display = "none";
  } else {
    image.style.display = "none";
    placeholder.style.display = "flex";
    placeholder.textContent = userName.charAt(0).toUpperCase();
  }
}

showProfilePicture(profile.photo || "");

// Select and preview a new picture.
document.getElementById("photoInput").addEventListener("change", event => {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image file.");
    event.target.value = "";
    return;
  }

  if (file.size > 1024 * 1024) {
    alert("Please choose an image smaller than 1 MB.");
    event.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = () => {
    profile.photo = reader.result;
    showProfilePicture(profile.photo);
    localStorage.setItem(profileKey, JSON.stringify(profile));
  };

  reader.readAsDataURL(file);
});

// Save mobile number.
document.getElementById("saveProfileBtn").addEventListener("click", () => {
  if (!isStudent) return;

  const mobile = mobileInput.value.trim();

  if (!/^[6-9]\d{9}$/.test(mobile)) {
    document.getElementById("saveMessage").textContent =
      "Please enter a valid mobile number.";
    return;
  }

  profile.mobile = mobile;
  localStorage.setItem(profileKey, JSON.stringify(profile));

  sessionStorage.setItem("userMobile", mobile);

  document.getElementById("saveMessage").textContent =
    "Your mobile number has been saved on this device.";
});

// Open email change panel.
const emailPanel = document.getElementById("emailPanel");

document.getElementById("changeEmailBtn").addEventListener("click", () => {
  if (!isStudent) return;

  emailPanel.hidden = false;
  document.getElementById("emailMessage").textContent = "";
  document.getElementById("newEmail").value = "";
  emailPanel.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("closeEmailBtn").addEventListener("click", () => {
  emailPanel.hidden = true;
});

// Email verification placeholder.
document.getElementById("emailForm").addEventListener("submit", event => {
  event.preventDefault();

  const newEmail = document.getElementById("newEmail").value.trim();

  if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
    document.getElementById("emailMessage").textContent =
      "Please enter a valid email address.";
    return;
  }

  if (newEmail.toLowerCase() === emailInput.value.trim().toLowerCase()) {
    document.getElementById("emailMessage").textContent =
      "This is already your current email address.";
    return;
  }

  document.getElementById("emailMessage").textContent =
    "Email verification is not connected yet. Your current email has not been changed. We'll connect this to Supabase so a confirmation link can be sent safely.";
});

// Logout.
document.getElementById("logoutBtn").addEventListener("click", () => {
  const confirmLogout = confirm("Are you sure you want to log out?");

  if (confirmLogout) {
    sessionStorage.clear();
    window.location.href = "login.html";
  }
});
