const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.classList.add("show");
            observer.unobserve(entry.target)
        }
    })
},{threshold:0.1}
);
document.querySelectorAll(".feature,.testimonial,.card,.hero,.footer")
.forEach(el=>observer.observe(el))