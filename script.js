const resources = [
    { 
      title: "Data Structures & Algorithms Overview", 
      category: "Notes", 
      desc: "Comprehensive reference covering Trees, Graphs, Sorting, and Big-O Time Complexity.", 
      link: "https://www.geeksforgeeks.org/data-structures/" 
    },
    { 
      title: "Object-Oriented Programming (C++) Past Paper", 
      category: "Exams", 
      desc: "Midterm and Final Examination paper archive with step-by-step solution keys.", 
      link: "https://www.w3schools.com/cpp/" 
    },
    { 
      title: "Full-Stack Web Development Lab Manual", 
      category: "Labs", 
      desc: "Guided step-by-step exercises for HTML5, CSS Grid, and JavaScript DOM manipulation.", 
      link: "https://developer.mozilla.org/en-US/docs/Learn" 
    },
    { 
      title: "Discrete Mathematics Proof Techniques", 
      category: "Guides", 
      desc: "A classical reference sheet on Mathematical Induction, Logic Sets, and Combinatorics.", 
      link: "https://en.wikipedia.org/wiki/Discrete_mathematics" 
    },
    { 
      title: "Database Management Systems (SQL) Notes", 
      category: "Notes", 
      desc: "Notes on Schema Design, Normalization (1NF to 3NF), and Complex Joins.", 
      link: "https://www.sqltutorial.org/" 
    }
  ];
  
  const resourceGrid = document.getElementById("resourceGrid");
  const searchInput = document.getElementById("searchInput");
  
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
        <div>
          <span class="tag">${item.category}</span>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
        <a href="${item.link}" class="download-btn" target="_blank">Access Archive</a>
      `;
      resourceGrid.appendChild(card);
    });
  }
  
  function filterResources(category) {
    const buttons = document.querySelectorAll(".btn");
    buttons.forEach(btn => btn.classList.remove("active"));
    
    // Highlight clicked button
    event.target.classList.add("active");
  
    if (category === "all") {
      renderResources(resources);
    } else {
      const filtered = resources.filter(res => res.category === category);
      renderResources(filtered);
    }
  }
  
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = resources.filter(res => 
      res.title.toLowerCase().includes(query) || 
      res.category.toLowerCase().includes(query) ||
      res.desc.toLowerCase().includes(query)
    );
    renderResources(filtered);
  });
  
  // Initial load
  renderResources(resources);