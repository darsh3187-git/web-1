$(document).ready(function () {
  // Detect if the user refreshed the page (F5 / Reload button)
  const navEntry = performance.getEntriesByType("navigation")[0];
  const isReload = navEntry
    ? navEntry.type === "reload"
    : performance.navigation && performance.navigation.type === 1;

  // Reset all saved data to default on refresh
  if (isReload) {
    sessionStorage.removeItem("profileData");
    localStorage.removeItem("profileData");
    $("body").removeClass("dark");
  }

  $(".container").hide().fadeIn(300);

  // Dark mode toggle
  $("#themeToggle").click(function () {
    $("body").toggleClass("dark");
  });

  const savedData = JSON.parse(sessionStorage.getItem("profileData") || "null");

  // 1. Form Page Logic (index.html)
  if ($("#detailsForm").length) {
    if (isReload || !savedData) {
      // Clear browser-cached input values back to default
      $("#detailsForm")[0].reset();
    } else {
      // Keep entered values when navigating back from Resume/Bio-Data
      $.each(savedData, function (key, value) {
        $("#" + key).val(value);
      });
    }

    // Fill Sample Data button for quick demo
    $("#fillSample").click(function () {
      $("#fullName").val("Darshan Rao");
      $("#email").val("darshan.rao@example.com");
      $("#phone").val("+91 98765 43210");
      $("#location").val("Bengaluru, Karnataka");
      $("#objective").val("Passionate Computer Science student seeking to build scalable full-stack web applications.");
      $("#education").val("B.E. in Computer Science & Engineering — VTU (2023–2027) | CGPA: 8.8\nPre-University (PUC) — Bengaluru (2023) | 92%");
      $("#skills").val("HTML5, CSS3, JavaScript, jQuery, React, Node.js, Python, MySQL");
      $("#projects").val("KrishiSetu — Multilingual agricultural marketplace web and mobile app\nSmart Library System — Role-based book management portal with MySQL");
      $("#dob").val("2005-08-15");
      $("#gender").val("Male");
      $("#fatherName").val("Rajesh Rao");
      $("#nationality").val("Indian");
      $("#languages").val("English, Kannada, Hindi");
      $("#hobbies").val("Coding, Cricket, Music");
      $("#address").val("#42, 4th Main, Yelahanka, Bengaluru, Karnataka - 560064");
    });

    // Save form data to sessionStorage
    $("#detailsForm").submit(function (e) {
      e.preventDefault();
      const data = {
        fullName: $("#fullName").val().trim(),
        email: $("#email").val().trim(),
        phone: $("#phone").val().trim(),
        location: $("#location").val().trim(),
        objective: $("#objective").val().trim(),
        education: $("#education").val().trim(),
        skills: $("#skills").val().trim(),
        projects: $("#projects").val().trim(),
        dob: $("#dob").val(),
        gender: $("#gender").val(),
        fatherName: $("#fatherName").val().trim(),
        nationality: $("#nationality").val().trim(),
        languages: $("#languages").val().trim(),
        hobbies: $("#hobbies").val().trim(),
        address: $("#address").val().trim()
      };

      sessionStorage.setItem("profileData", JSON.stringify(data));
      $("#saveStatus").text("Details saved! Open Resume or Bio-Data to view and print.");
    });
  }

  // 2. Resume Page Logic (resume.html)
  if ($("#resumeContent").length) {
    if (!savedData) {
      $("#resumeSheet").hide();
      $("#emptyNotice").show();
    } else {
      $("#r_name").text(savedData.fullName);
      $("#r_contact").text(`${savedData.email} | ${savedData.phone} | ${savedData.location}`);
      $("#r_objective").text(savedData.objective);

      savedData.education.split("\n").filter(Boolean).forEach(item => {
        $("#r_education").append($("<li>").text(item));
      });

      savedData.skills.split(",").map(s => s.trim()).filter(Boolean).forEach(skill => {
        $("#r_skills").append($("<span>").addClass("skill-tag").text(skill));
      });

      savedData.projects.split("\n").filter(Boolean).forEach(item => {
        $("#r_projects").append($("<li>").text(item));
      });
    }
  }

  // 3. Bio-Data Page Logic (biodata.html)
  if ($("#biodataContent").length) {
    if (!savedData) {
      $("#biodataSheet").hide();
      $("#emptyNotice").show();
    } else {
      $("#b_name").text(savedData.fullName);
      $("#b_dob").text(savedData.dob);
      $("#b_gender").text(savedData.gender);
      $("#b_father").text(savedData.fatherName);
      $("#b_nationality").text(savedData.nationality);
      $("#b_languages").text(savedData.languages);
      $("#b_email").text(savedData.email);
      $("#b_phone").text(savedData.phone);
      $("#b_hobbies").text(savedData.hobbies);
      $("#b_education").html(savedData.education.replace(/\n/g, "<br>"));
      $("#b_address").html(savedData.address.replace(/\n/g, "<br>"));
      $("#b_location").text(savedData.location);
    }
  }
});