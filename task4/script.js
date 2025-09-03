const postsData=[
  {
    title: "Top 5 JavaScript Tips",
    category: "tech",
    img: "images/tech1.jpg",
    desc: "Improve your coding skills with these tips.",
    date: "Jan 5,2025"
  },
  {
    title: "Exploring Paris",
    category: "travel",
    img: "images/travel1.jpg",
    desc: "A guide to the city of lights.",
    date: "Jan 10, 2025"
  },
  {
    title: "Healthy Pasta Recipe",
    category: "food",
    img: "images/food1.jpg",
    desc: "Delicious and easy pasta recipe.",
    date: "Jan 12, 2025"
  },
  {
    title: "Cloud Tools You Should Know",
    category: "tech",
    img: "images/tech2.jpg",
    desc: "When should you use cloud?",
    date: "Jan 15, 2025"
  },
  {
    title: "Hiking in the Alps",
    category: "travel",
    img: "images/travel2.jpg",
    desc: "An unforgettable adventure.",
    date: "Jan 20, 2025"
  },
  {
    title: "Best Desserts to Try",
    category: "food",
    img: "images/food2.jpg",
    desc: "Satisfy your sweet tooth.",
    date: "Jan 22, 2025"
  }
];
const postsContainer = document.getElementById("postsContainer");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filters button");

let currentCategory = "all";
let searchQuery = "";
function renderPosts() {
  let filtered = postsData.filter(post =>{
    const matchCategory = currentCategory=== "all" || post.category ===currentCategory;
    const matchSearch= post.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  postsContainer.innerHTML = filtered.map(post=> `
    <div class="post-card">
      <img src="${post.img}" alt="${post.title}">
      <div class="post-content">
        <h3>${post.title}</h3>
        <p>${post.desc}</p>
        <span class="post-date">${post.date}</span>
      </div>
    </div>
  `).join("");
}

//filters
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderPosts();
  });
});
//search
searchInput.addEventListener("input", e => {
  searchQuery = e.target.value;
  renderPosts();
});
renderPosts();