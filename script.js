// Firebase Imports

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";

import { getDatabase, ref, set, push, onValue, remove, update } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-database.js";

// Firebase Config

const firebaseConfig = {

  apiKey: "AIzaSyAMze_38LO8Tcr_azQv3d8kSQ_mynkotT4",

  authDomain: "carsalex-463c2.firebaseapp.com",

  databaseURL: "https://carsalex-463c2-default-rtdb.firebaseio.com",

  projectId: "carsalex-463c2",

  storageBucket: "carsalex-463c2.firebasestorage.app",

  messagingSenderId: "441946223454",

  appId: "1:441946223454:web:3836ad68423b3e673715cf",

  measurementId: "G-PXX95W0RKL"

};

// Init

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);

// Users

const users = {

  "Admin_1": "01289049383",

  "كلية تربية": "12345",

  "تجارة بورسعيد": "6789",

  "كلية تجارة ترام": "01234",

  "كلية سياحة": "05678",

  "كلية آداب": "0909"

};

let currentUser = null;

const loginPage = document.getElementById("login-page");

const appPage = document.getElementById("app-page");

// Login

window.login = function () {

  const username = document.getElementById("username").value.trim();

  const password = document.getElementById("password").value.trim();

  const error = document.getElementById("login-error");

  if (users[username] && users[username] === password) {

    currentUser = username;

    loginPage.classList.add("hidden");

    appPage.classList.remove("hidden");

    loadCars();

  } else {

    error.textContent = "❌ اسم المستخدم أو كلمة المرور غير صحيحة";

  }

};

// Logout

window.logout = function () {

  currentUser = null;

  loginPage.classList.remove("hidden");

  appPage.classList.add("hidden");

};

// Add Car

document.getElementById("carForm").addEventListener("submit", e => {

  e.preventDefault();

  const carNumber = document.getElementById("carNumber").value.trim();

  const carLetters = document.getElementById("carLetters").value.trim();

  const ownerName = document.getElementById("ownerName").value.trim();

  const date = new Date().toLocaleString();

  const carsRef = ref(db, "cars");

  const newCarRef = push(carsRef);

  set(newCarRef, {

    carNumber,

    carLetters,

    ownerName,

    addedBy: currentUser,

    date

  });

  e.target.reset();

});

// Load Cars

function loadCars() {

  const carsRef = ref(db, "cars");

  onValue(carsRef, snapshot => {

    const data = snapshot.val();

    const tbody = document.querySelector("#carTable tbody");

    tbody.innerHTML = "";

    for (let id in data) {

      const car = data[id];

      const tr = document.createElement("tr");

      tr.innerHTML = `

        <td>${car.carNumber}</td>

        <td>${car.carLetters}</td>

        <td>${car.ownerName}</td>

        <td>${car.addedBy}</td>

        <td>${car.date}</td>

        <td>

          ${currentUser === "Admin_1" ? `

            <button onclick="editCar('${id}')">✏️ تعديل</button>

            <button onclick="deleteCar('${id}')">🗑️ حذف</button>

          ` : ""}

        </td>

      `;

      tbody.appendChild(tr);

    }

  });

}

// Delete Car

window.deleteCar = function (id) {

  remove(ref(db, "cars/" + id));

};

// Edit Car

window.editCar = function (id) {

  const newName = prompt("ادخل اسم جديد:");

  const newNumber = prompt("ادخل رقم جديد:");

  const newLetters = prompt("ادخل حروف جديدة:");

  if (newName && newNumber && newLetters) {

    update(ref(db, "cars/" + id), {

      ownerName: newName,

      carNumber: newNumber,

      carLetters: newLetters

    });

  }

};

// Search

document.getElementById("searchBox").addEventListener("input", e => {

  const value = e.target.value.toLowerCase();

  document.querySelectorAll("#carTable tbody tr").forEach(row => {

    row.style.display = row.innerText.toLowerCase().includes(value) ? "" : "none";

  });

});