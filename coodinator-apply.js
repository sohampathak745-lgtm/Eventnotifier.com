document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("coordinatorApplyForm");

  form.addEventListener("submit", e => {
    e.preventDefault();

    const coordinatorProfile = {
      fullName: fullName.value,
      email: email.value,
      collegeEmail: collegeEmail.value,
      password: password.value,
      mobile: mobile.value,
      city: city.value,
      college: college.value,
      collegeCode: collegeCode.value,
      role: role.value,
      createdAt: Date.now()
    };

    // ✅ SAME AS LOGIN → PROFILE
    localStorage.setItem(
      "coordinatorProfile",
      JSON.stringify(coordinatorProfile)
    );

    // ✅ GO TO COORDINATOR DASHBOARD
    window.location.href = "coordinator.html";
  });

});
const coordinatorProfile = {
  fullName,
  email,
  college,
  department,
  role
};

localStorage.setItem("coordinatorProfile", JSON.stringify(coordinatorProfile));

const user = JSON.parse(localStorage.getItem("currentUser"));
user.isCoordinator = true;
localStorage.setItem("currentUser", JSON.stringify(user));

window.location.href = "coordinator.html";