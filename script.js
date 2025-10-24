const skillList = document.getElementById("skillList");
const learningList = document.getElementById("learningList");
const toast = document.getElementById("toast");
const searchInput = document.getElementById("search");
const filterCategory = document.getElementById("filterCategory");
const addUpdateBtn = document.getElementById("addUpdateBtn");

let skills = [];
let myLearning = [];
let editIndex = null;

// 🟢 Toast Notification
function showToast(message, color = "bg-green-500") {
  toast.textContent = message;
  toast.className = `${color} fixed top-5 right-5 text-white px-5 py-3 rounded-xl shadow-lg transition transform`;
  toast.style.opacity = "1";
  toast.style.transform = "translateY(0)";
  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(-20px)";
  }, 2000);

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 2500);
}

// 🟢 Load data from localStorage
function loadData() {
  skills = JSON.parse(localStorage.getItem("skills")) || [];
  myLearning = JSON.parse(localStorage.getItem("myLearning")) || [];
}

// 🟢 Save data to localStorage
function saveData() {
  localStorage.setItem("skills", JSON.stringify(skills));
  localStorage.setItem("myLearning", JSON.stringify(myLearning));
}

// 🟢 Add or Update Skill
function addOrUpdateSkill() {
  const name = document.getElementById("name").value.trim();
  const skill = document.getElementById("skill").value.trim();
  const category = document.getElementById("category").value.trim();
  const desc = document.getElementById("desc").value.trim();

  if (!name || !skill || !category) {
    showToast("Please fill all required fields!", "bg-red-500");
    return;
  }

  const skillObj = { name, skill, category, desc };

  if (editIndex === null) {
    skills.push(skillObj);
    showToast(`Skill "${skill}" added successfully!`);
  } else {
    skills[editIndex] = skillObj;
    showToast(`Skill "${skill}" updated successfully!`);
    addUpdateBtn.textContent = "Add Skill";
    editIndex = null;
  }

  saveData();
  clearForm();
  renderSkills(skills);
}

// 🟢 Clear Form
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("skill").value = "";
  document.getElementById("category").value = "";
  document.getElementById("desc").value = "";
}

// 🟢 Edit Skill
function editSkill(index) {
  const skillObj = skills[index];
  document.getElementById("name").value = skillObj.name;
  document.getElementById("skill").value = skillObj.skill;
  document.getElementById("category").value = skillObj.category;
  document.getElementById("desc").value = skillObj.desc;

  addUpdateBtn.textContent = "Update Skill";
  editIndex = index;
}

// 🟢 Delete Skill
function deleteSkill(index) {
  if (confirm("Are you sure you want to delete this skill?")) {
    skills.splice(index, 1);
    saveData();
    renderSkills(skills);
    showToast("Skill deleted successfully!", "bg-red-500");
  }
}

// 🟢 Request Skill (Add to My Learning)
function requestSkill(name, skill, category, desc) {
  const existing = myLearning.find(s => s.skill === skill);
  if (!existing) {
    myLearning.push({ name, skill, category, desc });
    saveData();
    renderLearningList();
    showToast(`"${skill}" added to your learning list!`);
  } else {
    showToast(`"${skill}" is already in your learning list!`, "bg-yellow-500");
  }
}

// 🟢 Delete from Learning List
function deleteLearningSkill(index) {
  if (confirm("Remove this skill from your learning list?")) {
    myLearning.splice(index, 1);
    saveData();
    renderLearningList();
    showToast("Removed from your learning list!", "bg-red-500");
  }
}

// 🟢 Render Skills
function renderSkills(skillArray) {
  skillList.innerHTML = "";
  if (skillArray.length === 0) {
    skillList.innerHTML = `<p class="text-gray-500 text-center col-span-2">No skills found...</p>`;
    return;
  }

  skillArray.forEach(({ name, skill, category, desc }, index) => {
    const card = document.createElement("div");
    card.className = "bg-white shadow-lg rounded-2xl p-4 border-l-4 border-blue-500 transform transition-all duration-500 opacity-0 translate-y-4";

    card.innerHTML = `
      <div class="flex justify-between items-center mb-2">
        <h3 class="text-lg font-bold text-blue-600">${skill}</h3>
        <span class="text-sm text-white bg-blue-500 px-2 py-1 rounded">${category}</span>
      </div>
      <p class="text-gray-600 text-sm mb-2">Shared by: <span class="font-medium">${name}</span></p>
      <p class="text-gray-700 mb-3">${desc || "No description provided."}</p>
      <div class="flex gap-2">
        <button class="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition-transform transform hover:scale-105"
          onclick="requestSkill('${name}', '${skill}', '${category}', '${desc}')">Request to Learn</button>
        <button class="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600 transition-transform transform hover:scale-105"
          onclick="editSkill(${index})">Edit</button>
        <button class="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-transform transform hover:scale-105"
          onclick="deleteSkill(${index})">Delete</button>
      </div>
    `;
    skillList.appendChild(card);
    setTimeout(() => card.classList.remove("opacity-0", "translate-y-4"), 50);
  });
}

// 🟢 Render Learning List
function renderLearningList() {
  learningList.innerHTML = "";
  if (myLearning.length === 0) {
    learningList.innerHTML = `<p class="text-gray-500 text-center col-span-2">Your learning list is empty...</p>`;
    return;
  }

  myLearning.forEach(({ name, skill, category, desc }, index) => {
    const card = document.createElement("div");
    card.className = "bg-white shadow-lg rounded-2xl p-4 border-l-4 border-green-500 transform transition-all duration-500 opacity-0 translate-y-4";

    card.innerHTML = `
      <div class="flex justify-between items-center mb-2">
        <h3 class="text-lg font-bold text-green-600">${skill}</h3>
        <span class="text-sm text-white bg-green-500 px-2 py-1 rounded">${category}</span>
      </div>
      <p class="text-gray-600 text-sm mb-2">Shared by: <span class="font-medium">${name}</span></p>
      <p class="text-gray-700 mb-3">${desc || "No description provided."}</p>
      <button class="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-transform transform hover:scale-105"
        onclick="deleteLearningSkill(${index})">Delete</button>
    `;
    learningList.appendChild(card);
    setTimeout(() => card.classList.remove("opacity-0", "translate-y-4"), 50);
  });
}

// 🟢 Filter Skills
function filterSkills() {
  const query = searchInput.value.toLowerCase();
  const selectedCategory = filterCategory.value;

  const filtered = skills.filter(({ skill, name, desc, category }) => {
    const matchesText =
      skill.toLowerCase().includes(query) ||
      name.toLowerCase().includes(query) ||
      desc.toLowerCase().includes(query);
    const matchesCategory = selectedCategory === "" || category === selectedCategory;
    return matchesText && matchesCategory;
  });

  renderSkills(filtered);
}

// Event Listeners
searchInput.addEventListener("input", filterSkills);
filterCategory.addEventListener("change", filterSkills);

// 🟢 Initial Load
loadData();
renderSkills(skills);
renderLearningList();
