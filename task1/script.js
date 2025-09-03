const menu = document.getElementById("menu");
const toggleBtn = document.getElementById("menu-toggle");
toggleBtn.addEventListener("click",()=>{
    menu.classList.toggle("active");
})