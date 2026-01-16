function goToReport() {
  localStorage.setItem("steps", steps.value);
  localStorage.setItem("water", water.value);
  localStorage.setItem("sleep", sleep.value);
  localStorage.setItem("exercise", exercise.value);
  localStorage.setItem("study", study.value);
  localStorage.setItem("mood", mood.value);

  window.location.href = "report.html";
}

if (document.getElementById("report")) {

  let steps = localStorage.getItem("steps");
  let water = localStorage.getItem("water");
  let sleep = localStorage.getItem("sleep");
  let exercise = localStorage.getItem("exercise");
  let study = localStorage.getItem("study");
  let mood = localStorage.getItem("mood");

  let html = `
  <p>🏃 Steps: ${steps}</p>
  <p class="rec">👉 Recommended: 5000 steps</p>

  <p>💧 Water Intake: ${water} glasses</p>
  <p class="rec">👉 Recommended: 8 glasses</p>

  <p>😴 Sleep: ${sleep} hours</p>
  <p class="rec">👉 Recommended: 7–9 hours</p>

  <p>🏋 Exercise: ${exercise} minutes</p>
  <p class="rec">👉 Recommended: 30 minutes</p>

  <p>📚 Study Time: ${study} hours</p>

  <p>😊 Mood: ${mood}</p>
`;

  let score = 0;
  if (steps >= 5000) score++;
  if (water >= 8) score++;
  if (sleep >= 7) score++;
  if (exercise >= 30) score++;
  if (mood === "Happy") score++;

  let status = score >= 4 ? "🟢 EXCELLENT HEALTH 🌟" :
               score >= 2 ? "🟡 GOOD, KEEP IMPROVING 👍" :
                            "🔴 NEEDS IMPROVEMENT 💪";

  document.getElementById("report").innerHTML =
    html + "<h3>" + status + "</h3>";
}
