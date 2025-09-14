let startDate = new Date("2025-09-09"); 
let dailySalary = 60000; 
let currentDate = new Date(startDate);
let totalDays = 0;
let totalSalary = 0;
let workHistory = [];

// HTML elementlar
const workBtn = document.getElementById("workBtn");
const currentDateEl = document.getElementById("currentDate");
const totalDaysEl = document.getElementById("totalDays");
const totalSalaryEl = document.getElementById("totalSalary");
const workList = document.getElementById("workList");

// LocalStorage’dan ma’lumotni yuklash
function loadData() {
  const savedData = JSON.parse(localStorage.getItem("workData"));
  if (savedData) {
    currentDate = new Date(savedData.currentDate);
    totalDays = savedData.totalDays;
    totalSalary = savedData.totalSalary;
    workHistory = savedData.workHistory || [];

    // Oldingi ish kunlarini chiqarish
    workList.innerHTML = "";
    workHistory.forEach(item => {
      let li = document.createElement("li");
      li.textContent = `${item.date} - ${item.salary.toLocaleString()} so‘m`;
      workList.appendChild(li);
    });
  }
  updateUI();
}

// LocalStorage’ga ma’lumot saqlash
function saveData() {
  localStorage.setItem("workData", JSON.stringify({
    currentDate,
    totalDays,
    totalSalary,
    workHistory
  }));
}

function updateUI() {
  currentDateEl.textContent = currentDate.toLocaleDateString("uz-UZ");
  totalDaysEl.textContent = totalDays;
  totalSalaryEl.textContent = totalSalary.toLocaleString();
}

function addWorkDay() {
  totalDays++;
  totalSalary += dailySalary;

  let formattedDate = currentDate.toLocaleDateString("uz-UZ");
  workHistory.push({ date: formattedDate, salary: dailySalary });

  let li = document.createElement("li");
  li.textContent = `${formattedDate} - ${dailySalary.toLocaleString()} so‘m`;
  workList.appendChild(li);

  currentDate.setDate(currentDate.getDate() + 1);

  saveData();
  updateUI();
}

workBtn.addEventListener("click", addWorkDay);

// Dastur ishga tushganda LocalStorage’dan yuklash
loadData();
