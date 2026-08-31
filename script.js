const button = document.getElementById("generate");
const output = document.getElementById("output");

button.addEventListener("click", async () => {
  const domain = document.getElementById("domain").value.trim();
  const level = document.getElementById("level").value;
  const learningTime = document.getElementById("time").value.trim();

  if (!domain || !learningTime) {
    output.textContent = "⚠️ Please enter the domain and learning time.";
    return;
  }

  button.disabled = true;
  button.textContent = "⏳ Generating...";
  output.textContent = "Generating your personalized roadmap...";

  try {
    const response = await fetch("/.netlify/functions/roadmap", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ domain, level, learningTime })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    output.textContent = data.roadmap;
  } catch (error) {
    output.textContent = "❌ " + error.message;
  } finally {
    button.disabled = false;
    button.textContent = "🚀 Generate Roadmap";
  }
});
