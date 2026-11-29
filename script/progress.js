
// School Connect - Student Progress

const userRole = sessionStorage.getItem("userRole") || "student";
const userName = sessionStorage.getItem("userName") || "Student";
const userClass = sessionStorage.getItem("userClass") || "Class XI";

// Demo academic data
const progressData = {
  studentName: userRole === "parent"
    ? (sessionStorage.getItem("childName") || "Student Name")
    : userName,

  className: userClass,

  marks: [
    { subject: "Physics", marks: 78 },
    { subject: "Chemistry", marks: 85 },
    { subject: "Mathematics", marks: 92 },
    { subject: "Biology", marks: 81 }
  ],

  exams: [
    { name: "Unit Test 1", score: "78%" },
    { name: "Unit Test 2", score: "84%" },
    { name: "Semester Examination", score: "84%" }
  ],

  attendance: {
    total: 120,
    attended: 108
  },

  remarks: [
    "Shows good understanding of concepts.",
    "Participates actively in classroom activities.",
    "Should continue practising problem-based questions."
  ]
};

// Display student information
document.getElementById("studentName").textContent =
  progressData.studentName;

document.getElementById("studentClass").textContent =
  progressData.className;

// Calculate average marks
const totalMarks = progressData.marks.reduce(
  (total, item) => total + item.marks, 0
);

const average = Math.round(
  totalMarks / progressData.marks.length
);

document.getElementById("averageMarks").textContent =
  average + "%";

// Calculate attendance
const attendancePercentage = Math.round(
  (progressData.attendance.attended /
  progressData.attendance.total) * 100
);

document.getElementById("attendance").textContent =
  attendancePercentage + "%";

// Display subject-wise marks
const marksList = document.getElementById("marksList");

progressData.marks.forEach(item => {
  const card = document.createElement("div");
  card.className = "data-row";

  const subject = document.createElement("span");
  subject.textContent = item.subject;

  const score = document.createElement("strong");
  score.textContent = item.marks + "/100";

  card.append(subject, score);
  marksList.appendChild(card);
});

// Display exam results
const examResults = document.getElementById("examResults");

progressData.exams.forEach(exam => {
  const card = document.createElement("div");
  card.className = "data-row";

  const name = document.createElement("span");
  name.textContent = exam.name;

  const score = document.createElement("strong");
  score.textContent = exam.score;

  card.append(name, score);
  examResults.appendChild(card);
});

// Display attendance details
const attendanceDetails =
  document.getElementById("attendanceDetails");

const attendanceText = document.createElement("p");
attendanceText.textContent =
  `${progressData.attendance.attended} out of ` +
  `${progressData.attendance.total} classes attended`;

const attendanceBar = document.createElement("div");
attendanceBar.className = "progress-track";

const attendanceFill = document.createElement("div");
attendanceFill.className = "progress-fill";
attendanceFill.style.width = attendancePercentage + "%";

attendanceBar.appendChild(attendanceFill);

attendanceDetails.append(attendanceText, attendanceBar);

// Display teacher remarks
const teacherRemarks =
  document.getElementById("teacherRemarks");

progressData.remarks.forEach(remark => {
  const item = document.createElement("p");
  item.className = "remark-item";
  item.textContent = "• " + remark;

  teacherRemarks.appendChild(item);
});
