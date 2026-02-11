/* cursor glow */
const cursor = document.createElement("div");
cursor.classList.add("cursor");
document.body.appendChild(cursor);

document.addEventListener("mousemove", e=>{
  cursor.style.left = e.clientX+"px";
  cursor.style.top = e.clientY+"px";
});

/* smooth section reveal */
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", ()=>{
  sections.forEach(sec=>{
    const top = window.scrollY;
    const offset = sec.offsetTop - 500;
    const height = sec.offsetHeight;

    if(top >= offset && top < offset + height){
      sec.classList.add("show");
    }
  });
});

/* smooth navbar scroll */
document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click", e=>{
    e.preventDefault();
    const id = link.getAttribute("href");
    document.querySelector(id).scrollIntoView({
      behavior:"smooth"
    });
  });
});

// contact reveal animation
const contact = document.querySelector(".contact");

window.addEventListener("scroll", ()=>{
  const top = window.scrollY;
  const offset = contact.offsetTop - 500;

  if(top > offset){
    contact.classList.add("show");
  }
});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", ()=>{
  navLinks.classList.toggle("active");
});

