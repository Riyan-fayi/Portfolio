const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML="☀️";
    }else{
        localStorage.setItem("theme","light");
        themeBtn.innerHTML="🌙";
    }

});

window.addEventListener("load", () => {

    let savedTheme = localStorage.getItem("theme");

    if(savedTheme==="dark"){
        document.body.classList.add("dark");
        themeBtn.innerHTML="☀️";
    }

});

// Footer Year
document.getElementById("year").textContent =
new Date().getFullYear();


// Scroll Reveal

const reveals =
document.querySelectorAll(".reveal");

function revealElements(){

    reveals.forEach(item=>{

        const windowHeight =
        window.innerHeight;

        const revealTop =
        item.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){

            item.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealElements
);

revealElements();