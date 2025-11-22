function generateInputs() {
  const count = parseInt(document.getElementById("subjectCount").value); // Get how many subjects
  const container = document.getElementById("marksInput");
  container.innerHTML = ""; // Clear any old inputs

  // Create input boxes for each subject
  for (let i = 0; i < count; i++) {
    container.innerHTML += `Subject ${i + 1} mark: <input type="number" id="mark${i}" min="0" max="100"><br>`;
  }

  // Add a button to calculate the results
  container.innerHTML += `<button onclick="calculateResults(${count})">Calculate</button>`;
}

function calculateResults(count) {
  const results = document.getElementById("results");
  results.innerHTML = "<h3>Results:</h3><ul>"; // Start a list

  // Loop through each subject
  for (let i = 0; i < count; i++) {
    const mark = parseInt(document.getElementById(`mark${i}`).value); // Get the mark
    const grade = getGrade(mark); // Get the grade
    results.innerHTML += `<li>Subject ${i + 1}: ${mark} - Grade ${grade}</li>`; // Show result
  }

  results.innerHTML += "</ul>"; // End the list
}

// Function to turn a mark into a grade
function getGrade(mark) {
  if (mark >= 90) return "A";
  if (mark >= 80) return "B";
  if (mark >= 70) return "C";
  if (mark >= 60) return "D";
  if (mark >= 50) return "E";
  return "F"; // Anything below 50 is a fail
}