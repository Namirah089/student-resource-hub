const initialResources = [
  { 
    id: 1,
    title: "Data Structures & Algorithms Overview", 
    category: "Notes", 
    desc: "Comprehensive reference covering Trees, Graphs, Sorting, and Big-O Time Complexity.", 
    link: "https://www.geeksforgeeks.org/data-structures/" 
  },
  { 
    id: 2,
    title: "Object-Oriented Programming (C++) Past Paper", 
    category: "Exams", 
    desc: "Midterm and Final Examination paper archive with step-by-step solution keys.", 
    link: "https://www.w3schools.com/cpp/" 
  },
  { 
    id: 3,
    title: "Full-Stack Web Development Lab Manual", 
    category: "Labs", 
    desc: "Guided step-by-step exercises for HTML5, CSS Grid, and JavaScript DOM manipulation.", 
    link: "https://developer.mozilla.org/en-US/docs/Learn" 
  },
  { 
    id: 4,
    title: "Discrete Mathematics Proof Techniques", 
    category: "Guides", 
    desc: "A classical reference sheet on Mathematical Induction, Logic Sets, and Combinatorics.", 
    link: "https://en.wikipedia.org/wiki/Discrete_mathematics" 
  },
  { 
    id: 5,
    title: "Database Management Systems (SQL) Notes", 
    category: "Notes", 
    desc: "Notes on Schema Design, Normalization (1NF to 3NF), and Complex Joins.", 
    link: "https://www.sqltutorial.org/" 
  }
];

let resources = JSON.parse(localStorage.getItem("academicResources")) || initialResources;
let activeCategory = "all";

const resourceGrid = document.getElementById("resourceGrid");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("addModal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const resourceForm = document.getElementById("resourceForm");

function saveResources() {
  localStorage.setItem("academicResources", JSON.stringify(resources));
}

function renderResources(items) {
  resourceGrid.innerHTML = "";
  
  if (items.length === 0) {
    resourceGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; font-style: italic; color: #8c6d46;">No manuscripts found matching your search query.</p>`;
    return;
  }

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <button class="delete-btn" onclick="deleteResource(${item.id})" title="Remove Manuscript">&times;</button>
      <div>
        <span class="tag">${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
      <a href="${item.link}" class="download-btn" target="_blank" ${item.isFile ? 'download' : ''}>
        ${item.isFile ? 'Download Document' : 'Access Archive'}
      </a>
    `;
    resourceGrid.appendChild(card);
  });
}

function filterResources(category) {
  activeCategory = category;
  
  const buttons = document.querySelectorAll(".filter-buttons .btn");
  buttons.forEach(btn => btn.classList.remove("active"));
  
  if (window.event && window.event.target) {
    window.event.target.classList.add("active");
  }

  applyFilters();
}

function applyFilters() {
  const query = searchInput.value.toLowerCase();
  let filtered = resources;

  if (activeCategory !== "all") {
    filtered = filtered.filter(res => res.category === activeCategory);
  }

  filtered = filtered.filter(res => 
    res.title.toLowerCase().includes(query) || 
    res.category.toLowerCase().includes(query) ||
    res.desc.toLowerCase().includes(query)
  );

  renderResources(filtered);
}

function deleteResource(id) {
  resources = resources.filter(res => res.id !== id);
  saveResources();
  applyFilters();
}

openModalBtn.onclick = () => modal.style.display = "block";
closeModalBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

resourceForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const title = document.getElementById("title").value;
  const category = document.getElementById("category").value;
  const desc = document.getElementById("desc").value;
  const fileInput = document.getElementById("fileInput");
  const linkInput = document.getElementById("linkInput").value;

  let resourceLink = linkInput;
  let isFile = false;

  if (fileInput.files.length > 0) {
    const file = fileInput.files[0];
    resourceLink = URL.createObjectURL(file);
    isFile = true;
  }

  if (!resourceLink) {
    alert("Please upload a file or enter a valid web URL.");
    return;
  }

  const newResource = {
    id: Date.now(),
    title,
    category,
    desc,
    link: resourceLink,
    isFile
  };

  resources.unshift(newResource);
  saveResources();
  applyFilters();

  resourceForm.reset();
  modal.style.display = "none";
});

searchInput.addEventListener("input", applyFilters);

renderResources(resources);