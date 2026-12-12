const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");
const search = document.getElementById("search");
let students = [];

function showMessage(text, type = "") {
  message.textContent = text;
  message.className = `message ${type}`;
}

async function loadStudents() {
  try {
    const response = await fetch("/api/students");
    if (!response.ok) throw new Error("Could not load students.");
    students = await response.json();
    renderStudents();
  } catch (error) {
    studentList.innerHTML = '<tr><td colspan="5" class="empty">Could not load students. Check the server connection.</td></tr>';
  }
}

function renderStudents() {
  const term = search.value.trim().toLowerCase();
  const filtered = students.filter(student =>
    student.name.toLowerCase().includes(term) ||
    student.rollNumber.toLowerCase().includes(term)
  );
  if (!filtered.length) {
    studentList.innerHTML = '<tr><td colspan="5" class="empty">No students found.</td></tr>';
    return;
  }
  studentList.innerHTML = filtered.map(student => `
    <tr>
      <td>${escapeHTML(student.rollNumber)}</td>
      <td>${escapeHTML(student.name)}</td>
      <td>${escapeHTML(student.course)}</td>
      <td>${escapeHTML(student.email)}</td>
      <td><button class="delete" data-id="${escapeHTML(student._id)}" type="button">Delete</button></td>
    </tr>`).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  try {
    const response = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Registration failed.");
    form.reset();
    showMessage("Student registered successfully.", "success");
    await loadStudents();
  } catch (error) {
    showMessage(error.message, "error");
  }
});

studentList.addEventListener("click", async event => {
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  if (!confirm("Delete this student record?")) return;
  try {
    const response = await fetch(`/api/students/${encodeURIComponent(button.dataset.id)}`, { method: "DELETE" });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Delete failed.");
    showMessage("Student deleted.", "success");
    await loadStudents();
  } catch (error) {
    showMessage(error.message, "error");
  }
});

search.addEventListener("input", renderStudents);
loadStudents();