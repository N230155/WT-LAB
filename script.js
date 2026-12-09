
// 1. Typing animation

let text = "Computer Science Student";
let index = 0;

function typing() {

    if (index < text.length) {

        document.getElementById("typing").textContent += text[index];

        index++;

        setTimeout(typing, 100);
    }
}

typing();


// 2. Dark and Light mode

/*let themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }

});*/


// 3. Mobile navigation

let menuBtn = document.getElementById("menuBtn");
let navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("show");

});


// Close menu after clicking a link

let links = document.querySelectorAll("nav a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("show");

    });

});


// 4. Contact form

let form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("response").textContent =
        "Thank you, " + name + "! Your message is ready.";

    form.reset();

});
