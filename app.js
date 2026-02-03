const recipes = [
  { title: "Pasta", difficulty: "easy", time: 20 },
  { title: "Biryani", difficulty: "hard", time: 60 },
  { title: "Salad", difficulty: "easy", time: 10 },
  { title: "Curry", difficulty: "medium", time: 35 },
  { title: "Soup", difficulty: "medium", time: 25 },
  { title: "Burger", difficulty: "easy", time: 30 },
  { title: "Steak", difficulty: "hard", time: 45 },
  { title: "Sandwich", difficulty: "easy", time: 15 }
];

let currentFilter = "all";
let currentSort = "none";

const container = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

const renderRecipes = (list) => {
  container.innerHTML = "";
  list.forEach(r => {
    const div = document.createElement("div");
    div.className = "recipe-card";
    div.innerHTML = `<h3>${r.title}</h3><p>${r.difficulty} • ${r.time} min</p>`;
    container.appendChild(div);
  });
};

const applyFilter = (list) => {
  switch (currentFilter) {
    case "easy": return list.filter(r => r.difficulty === "easy");
    case "medium": return list.filter(r => r.difficulty === "medium");
    case "hard": return list.filter(r => r.difficulty === "hard");
    case "quick": return list.filter(r => r.time < 30);
    default: return list;
  }
};

const applySort = (list) => {
  if (currentSort === "name") {
    return [...list].sort((a,b) => a.title.localeCompare(b.title));
  }
  if (currentSort === "time") {
    return [...list].sort((a,b) => a.time - b.time);
  }
  return list;
};

const updateActive = () => {
  filterButtons.forEach(b => b.classList.toggle("active", b.dataset.filter === currentFilter));
  sortButtons.forEach(b => b.classList.toggle("active", b.dataset.sort === currentSort));
};

const updateDisplay = () => {
  let result = applyFilter(recipes);
  result = applySort(result);
  renderRecipes(result);
  updateActive();
};

filterButtons.forEach(btn =>
  btn.addEventListener("click", e => {
    currentFilter = e.target.dataset.filter;
    updateDisplay();
  })
);

sortButtons.forEach(btn =>
  btn.addEventListener("click", e => {
    currentSort = e.target.dataset.sort;
    updateDisplay();
  })
);

updateDisplay();
