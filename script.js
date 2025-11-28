document.getElementById("enrollForm").addEventListener("submit", function(e) 
{
  e.preventDefault();

  const selectedCourses = document.querySelectorAll('input[name="course"]:checked');
  const contact = document.getElementById("contact").value.trim();

  if (selectedCourses.length === 0) {
    alert("Please select at least one course.");
    return;
  }

  if (!/^\d{10}$/.test(contact)) {
    alert("Please enter a valid 10-digit contact number.");
    return;
  }

 
  let totalCredits = 0;
  selectedCourses.forEach(course => {
    totalCredits += parseInt(course.value);
  });

  alert("Enrollment successful!\nTotal Credits: " + totalCredits +
        "\ncourse repsresentative will contact you with youre number for further procedure and verification.");
}
);