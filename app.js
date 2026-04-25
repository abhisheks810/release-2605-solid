const STORAGE_KEY = "oura-mvp-entries";

const form = document.getElementById("entry-form");
const summaryEl = document.getElementById("summary");
const entriesEl = document.getElementById("entries");

function loadEntries() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function calculateSummary(entries) {
  if (entries.length === 0) {
    return "No data yet. Add your first day to see trends.";
  }

  const latest7 = entries.slice(0, 7);
  const average = (key) =>
    (latest7.reduce((sum, row) => sum + Number(row[key]), 0) / latest7.length).toFixed(1);

  return `Avg Sleep: ${average("sleepHours")}h · Avg RHR: ${average("rhr")} bpm · Avg Activity: ${average("activityMinutes")} min`;
}

function render(entries) {
  summaryEl.textContent = calculateSummary(entries);
  entriesEl.innerHTML = "";

  if (entries.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No entries yet.";
    entriesEl.appendChild(li);
    return;
  }

  entries.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = `${entry.date}: Sleep ${entry.sleepHours}h, RHR ${entry.rhr}, Activity ${entry.activityMinutes} min`;
    entriesEl.appendChild(li);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const sleepHours = Number(document.getElementById("sleepHours").value);
  const rhr = Number(document.getElementById("rhr").value);
  const activityMinutes = Number(document.getElementById("activityMinutes").value);

  const entry = {
    date: new Date().toISOString().slice(0, 10),
    sleepHours,
    rhr,
    activityMinutes,
  };

  const entries = loadEntries();
  entries.unshift(entry);
  saveEntries(entries);
  render(entries);

  form.reset();
});

render(loadEntries());
