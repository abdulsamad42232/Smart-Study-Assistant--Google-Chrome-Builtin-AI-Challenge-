const summarizeBtn = document.getElementById("summarizeBtn");
const analogyBtn = document.getElementById("analogyBtn");
const output = document.getElementById("output");

const API_BASE = "http://localhost:5000/api";

// 🧾 Handle Summarization
summarizeBtn.addEventListener("click", async () => {
  const text = document.getElementById("inputText").value.trim();
  if (!text) return alert("⚠️ Please enter some text!");

  output.textContent = "⏳ Summarizing... please wait.";

  try {
    const res = await fetch(`${API_BASE}/summarize`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const data = await res.json();
    output.textContent = data.summary || "⚠️ Error generating summary.";
  } catch (err) {
    console.error(err);
    output.textContent = "❌ Error generating summary.";
  }
});

// 🧠 Handle Analogy
analogyBtn.addEventListener("click", async () => {
  const text = document.getElementById("inputText").value.trim();
  if (!text) return alert("⚠️ Please enter some text!");

  output.textContent = "⏳ Generating analogy... please wait.";

  try {
    const res = await fetch(`${API_BASE}/analogy`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const data = await res.json();
    output.textContent = data.analogy || "⚠️ Error generating analogy.";
  } catch (err) {
    console.error(err);
    output.textContent = "❌ Error generating analogy.";
  }
});
