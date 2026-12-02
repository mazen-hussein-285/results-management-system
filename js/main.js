// نظام إدارة النتائج - التكليف العملي 3
// إعداد: رانا عادل حجازي

class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  // بتأكد إن القيمة رقم وبين 0 و 100
  static #checkRange(value, label) {
    if (value === "" || value === null || value === undefined || String(value).trim() === "") {
      throw new Error(`الرجاء إدخال ${label}.`);
    }
    const num = Number(value);
    if (Number.isNaN(num)) {
      throw new Error(`${label} يجب أن تكون رقماً.`);
    }
    if (num < 0 || num > 100) {
      throw new Error(`${label} يجب أن تكون بين 0 و 100.`);
    }
    return num;
  }

  get name() { return this.#name; }
  set name(value) {
    if (value === null || value === undefined || String(value).trim() === "") {
      throw new Error("الرجاء إدخال اسم الطالب.");
    }
    this.#name = String(value).trim();
  }

  get grade1() { return this.#grade1; }
  set grade1(value) { this.#grade1 = Student.#checkRange(value, "درجة المادة الأولى"); }

  get grade2() { return this.#grade2; }
  set grade2(value) { this.#grade2 = Student.#checkRange(value, "درجة المادة الثانية"); }

  get grade3() { return this.#grade3; }
  set grade3(value) { this.#grade3 = Student.#checkRange(value, "درجة المادة الثالثة"); }

  get attendance() { return this.#attendance; }
  set attendance(value) { this.#attendance = Student.#checkRange(value, "نسبة الحضور"); }

  getAverage() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderStudents() {
  document.getElementById("countStat").textContent = studentsList.length;
  studentsBox.innerHTML = studentsList
    .map((s) => `
      <div class="student-item">
        <span class="avatar">${escapeHtml(s.name.charAt(0))}</span>
        <span class="student-name">${escapeHtml(s.name)}</span>
        <span class="student-avg">${s.getAverage().toFixed(1)}</span>
      </div>`)
    .join("");
}

addBtn.onclick = function () {
  errorBox.textContent = "";
  try {
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );
    studentsList.push(student);
    renderStudents();
    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.textContent = error.message;
  }
};

mercyBtn.onclick = function () {
  errorBox.textContent = "";

  // Filter: الطلاب الذين متوسطهم بين 40 و 49
  const struggling = studentsList.filter((s) => {
    const avg = s.getAverage();
    return avg >= 40 && avg <= 49;
  });

  // Map: إضافة 5 درجات رأفة للمتوسط
  const adjusted = struggling.map((s) => ({
    name: s.name,
    newAverage: s.getAverage() + 5,
  }));

  // Reduce: مجموع المتوسطات الجديدة ثم القسمة على العدد
  const total = adjusted.reduce((sum, s) => sum + s.newAverage, 0);
  const overall = adjusted.length > 0 ? total / adjusted.length : 0;

  const namesHtml = adjusted.length > 0
    ? `<ul class="mercy-list">${adjusted
        .map((s) => `<li><span>${escapeHtml(s.name)}</span><b>${s.newAverage.toFixed(2)}</b></li>`)
        .join("")}</ul>`
    : "<span class=\"empty\">لا يوجد</span>";

  reportBox.innerHTML = `
    <div class="report-grid">
      <div class="report-card"><small>عدد الطلاب المتعثرين</small><strong>${adjusted.length}</strong></div>
      <div class="report-card accent"><small>المتوسط العام بعد الرأفة</small><strong>${overall.toFixed(2)}</strong></div>
    </div>
    <div class="report-names"><small>الأسماء</small>${namesHtml}</div>
  `;
};
