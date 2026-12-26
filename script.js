
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.style.backgroundColor = "#007bff";
    } 
    else {
        navbar.style.backgroundColor = "#222";
    }

});
