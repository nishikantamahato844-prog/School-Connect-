
// School Connect - Videos

const userRole = sessionStorage.getItem("userRole") || "student";
const userName = sessionStorage.getItem("userName") || "Teacher";
const schoolCode = sessionStorage.getItem("schoolCode") || "GHS001";

const hasAccess = ["student", "teacher", "admin"].includes(userRole);
const canManage = ["teacher", "admin"].includes(userRole);

const videoKey = `schoolConnectVideos_${schoolCode}`;

const videoList = document.getElementById("videoList");
const searchInput = document.getElementById("searchInput");
const adminSection = document.getElementById("adminSection");
const videoForm = document.getElementById("videoForm");
const formMessage = document.getElementById("formMessage");

let selectedSubject = "All";

const defaultVideos = [
  {
    id: "demo1",
    title: "Introduction to Physics",
    subject: "Physics",
    teacher: "Physics Department",
    description: "An introduction to basic concepts of Physics.",
    url: ""
  },
  {
    id: "demo2",
    title: "Chemical Reactions",
    subject: "Chemistry",
    teacher: "Chemistry Department",
    description: "Understand the basics of chemical reactions.",
    url: ""
  },
  {
    id: "demo3",
    title: "Introduction to Calculus",
    subject: "Mathematics",
    teacher: "Mathematics Department",
    description: "Learn the basic ideas behind calculus.",
    url: ""
  },
  {
    id: "demo4",
    title: "Cell Biology",
    subject: "Biology",
    teacher: "Biology Department",
    description: "Explore the basic structure of a cell.",
    url: ""
  }
];

// Load saved videos
function loadVideos() {
  try {
    const saved = localStorage.getItem(videoKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.error("Could not load videos:", error);
  }

  return defaultVideos.map(video => ({ ...video }));
}

let videos = loadVideos();

function saveVideos() {
  localStorage.setItem(videoKey, JSON.stringify(videos));
}

// Convert supported YouTube links into embed URLs
function getYouTubeEmbedUrl(url) {
  try {
    const parsed = new URL(url);
    let videoId = "";

    if (parsed.hostname === "youtu.be") {
      videoId = parsed.pathname.slice(1);
    } else if (
      parsed.hostname === "youtube.com" ||
      parsed.hostname === "www.youtube.com" ||
      parsed.hostname === "m.youtube.com"
    ) {
      if (parsed.pathname === "/watch") {
        videoId = parsed.searchParams.get("v") || "";
      } else if (parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.split("/")[2] || "";
      } else if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.split("/")[2] || "";
      }
    }

    if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
      return null;
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  } catch (error) {
    return null;
  }
}

// Role access
if (!hasAccess) {
  document.querySelector(".container").innerHTML = `
    <section class="welcome">
      <h2>Access Restricted</h2>
      <p>This section is not available for your account.</p>
      <a href="dashboard.html">Return to Dashboard</a>
    </section>
  `;
} else {
  if (canManage) {
    adminSection.hidden = false;
    document.getElementById("teacherName").value =
      userRole === "teacher" ? userName : "";
  }

  renderVideos();
}

// Create video card safely
function createVideoCard(video) {
  const card = document.createElement("article");
  card.className = "video-card";

  const thumbnail = document.createElement("div");
  thumbnail.className = "video-thumbnail";
  thumbnail.textContent = "▶";

  const info = document.createElement("div");
  info.className = "video-info";

  const tag = document.createElement("span");
  tag.className = "subject-tag";
  tag.textContent = video.subject;

  const title = document.createElement("h4");
  title.textContent = video.title;

  const description = document.createElement("p");
  description.textContent = video.description;

  const teacher = document.createElement("div");
  teacher.className = "video-teacher";
  teacher.textContent = "By " + video.teacher;

  const watchButton = document.createElement("button");
  watchButton.className = "watch-btn";
  watchButton.textContent = video.url ? "▶ Watch Video" : "Link Not Added";

  watchButton.disabled = !video.url;
  watchButton.style.opacity = video.url ? "1" : "0.6";

  watchButton.addEventListener("click", () => {
    openVideo(video);
  });

  info.append(tag, title, description, teacher, watchButton);

  if (canManage && !String(video.id).startsWith("demo")) {
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
      deleteVideo(video.id);
    });

    info.appendChild(deleteButton);
  }

  card.append(thumbnail, info);

  return card;
}

// Render videos
function renderVideos() {
  videoList.replaceChildren();

  const searchTerm = searchInput.value.toLowerCase().trim();

  const filteredVideos = videos.filter(video => {
    const matchesSubject =
      selectedSubject === "All" ||
      video.subject === selectedSubject;

    const matchesSearch =
      video.title.toLowerCase().includes(searchTerm) ||
      video.subject.toLowerCase().includes(searchTerm) ||
      video.teacher.toLowerCase().includes(searchTerm);

    return matchesSubject && matchesSearch;
  });

  filteredVideos.forEach(video => {
    videoList.appendChild(createVideoCard(video));
  });

  document.getElementById("videoCount").textContent =
    `${filteredVideos.length} videos`;

  document.getElementById("emptyMessage").hidden =
    filteredVideos.length !== 0;
}

// Search
searchInput.addEventListener("input", renderVideos);

// Subject filters
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    selectedSubject = button.dataset.subject;

    renderVideos();
  });
});

// Add video
if (canManage) {
  videoForm.addEventListener("submit", event => {
    event.preventDefault();

    const title = document.getElementById("videoTitle").value.trim();
    const subject = document.getElementById("videoSubject").value;
    const teacher = document.getElementById("teacherName").value.trim();
    const description =
      document.getElementById("videoDescription").value.trim();
    const url = document.getElementById("videoUrl").value.trim();

    const embedUrl = getYouTubeEmbedUrl(url);

    if (!embedUrl) {
      formMessage.textContent =
        "Please enter a valid YouTube video link.";
      return;
    }

    const newVideo = {
      id: "video_" + Date.now(),
      title,
      subject,
      teacher,
      description,
      url
    };

    videos.unshift(newVideo);
    saveVideos();
    renderVideos();

    videoForm.reset();

    if (userRole === "teacher") {
      document.getElementById("teacherName").value = userName;
    }

    formMessage.textContent = "Video added successfully!";
  });
}

// Delete video
function deleteVideo(id) {
  const confirmed = confirm("Are you sure you want to delete this video?");

  if (!confirmed) return;

  videos = videos.filter(video => video.id !== id);

  saveVideos();
  renderVideos();
}

// Open video player
function openVideo(video) {
  const embedUrl = getYouTubeEmbedUrl(video.url);

  if (!embedUrl) return;

  document.getElementById("modalTitle").textContent = video.title;
  document.getElementById("modalDescription").textContent =
    video.description;

  const player = document.getElementById("videoPlayer");
  player.replaceChildren();

  const iframe = document.createElement("iframe");
  iframe.src = embedUrl;
  iframe.title = video.title;
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.allowFullscreen = true;

  player.appendChild(iframe);

  document.getElementById("videoModal").hidden = false;
}

// Close video player
function closeVideo() {
  document.getElementById("videoModal").hidden = true;
  document.getElementById("videoPlayer").replaceChildren();
}

document.getElementById("closeModal").addEventListener("click", closeVideo);

document.getElementById("videoModal").addEventListener("click", event => {
  if (event.target.id === "videoModal") {
    closeVideo();
  }
});
