
document.addEventListener("DOMContentLoaded", async () => {
  const schoolList = document.getElementById("schoolList");
  const addSchoolBtn = document.getElementById("addSchoolBtn");
  const schoolFormContainer = document.getElementById("schoolFormContainer");
  const schoolForm = document.getElementById("schoolForm");
  const cancelSchoolBtn = document.getElementById("cancelSchoolBtn");

  // Open registration form
  addSchoolBtn.addEventListener("click", () => {
    schoolFormContainer.hidden = false;
  });

  // Cancel registration
  cancelSchoolBtn.addEventListener("click", () => {
    schoolForm.reset();
    schoolFormContainer.hidden = true;
  });

  // Verify login and load dashboard
  async function loadDashboard() {
    schoolList.textContent = "Verifying Super Admin...";

    const { data: sessionData, error: sessionError } =
      await supabaseClient.auth.getSession();

    if (sessionError) throw sessionError;

    if (!sessionData.session) {
      window.location.href = "login.html";
      return;
    }

    const { data: isSuperAdmin, error: adminError } =
      await supabaseClient.rpc("is_platform_admin");

    if (adminError) throw adminError;

    if (!isSuperAdmin) {
      schoolList.textContent = "Access denied. Super Admin only.";
      await supabaseClient.auth.signOut();
      return;
    }

    schoolList.textContent = "Loading schools...";

    const { data: schools, error: schoolsError } =
      await supabaseClient
        .from("schools")
        .select("school_code, name, address, is_active")
        .order("name");

    if (schoolsError) throw schoolsError;

    const total = schools.length;
    const active = schools.filter(s => s.is_active).length;
    const inactive = total - active;

    document.getElementById("totalSchools").textContent = total;
    document.getElementById("activeSchools").textContent = active;
    document.getElementById("inactiveSchools").textContent = inactive;

    schoolList.replaceChildren();

    if (total === 0) {
      schoolList.textContent = "No schools registered yet.";
      return;
    }

    schools.forEach(school => {
      const card = document.createElement("div");

      card.style.padding = "15px";
      card.style.marginBottom = "12px";
      card.style.border = "1px solid #e9ecf4";
      card.style.borderRadius = "10px";

      const name = document.createElement("h3");
      name.textContent = school.name;

      const code = document.createElement("p");
      code.textContent = "Code: " + school.school_code;

      const address = document.createElement("p");
      address.textContent = "Address: " + (school.address || "Not provided");

      const status = document.createElement("p");
      status.textContent = school.is_active ? "Status: Active" : "Status: Inactive";

      const toggleButton = document.createElement("button");
      toggleButton.textContent = school.is_active
        ? "Deactivate School"
        : "Activate School";

      toggleButton.addEventListener("click", async () => {
        const newStatus = !school.is_active;

        const confirmed = confirm(
          `Are you sure you want to ${newStatus ? "activate" : "deactivate"} ${school.name}?`
        );

        if (!confirmed) return;

        toggleButton.disabled = true;
        toggleButton.textContent = "Updating...";

        const { error } = await supabaseClient
          .from("schools")
          .update({ is_active: newStatus })
          .eq("school_code", school.school_code);

        if (error) {
          alert("Could not update school: " + error.message);
          toggleButton.disabled = false;
          toggleButton.textContent = school.is_active
            ? "Deactivate School"
            : "Activate School";
          return;
        }

        alert("School status updated!");
        await loadDashboard();
      });

      card.append(name, code, address, status, toggleButton);
      schoolList.appendChild(card);
    });
  }

  // Register new school
  schoolForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("schoolName").value.trim();
    const school_code = document.getElementById("schoolCode").value
      .trim()
      .toUpperCase();
    const address = document.getElementById("schoolAddress").value.trim();

    if (!name || !school_code) {
      alert("Please enter the school name and code.");
      return;
    }

    const submitButton = schoolForm.querySelector(
      'button[type="submit"]'
    );

    submitButton.disabled = true;
    submitButton.textContent = "Saving...";

    const { error } = await supabaseClient
      .from("schools")
      .insert({
        name,
        school_code,
        address: address || null,
        is_active: false
      });

    submitButton.disabled = false;
    submitButton.textContent = "Save School";

    if (error) {
      alert("Could not register school: " + error.message);
      return;
    }

    alert("School registered successfully!");

    schoolForm.reset();
    schoolFormContainer.hidden = true;

    await loadDashboard();
  });

  try {
    await loadDashboard();
  } catch (error) {
    console.error("Platform Admin error:", error);
    schoolList.textContent =
      "Unable to load dashboard. Check the console for details.";
  }
});
