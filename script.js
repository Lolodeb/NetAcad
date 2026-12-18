// MENU DE NAVIGATION

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");

// Ouvrir et fermer le menu
menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("open");

});

// Fermer le menu après avoir cliqué sur un lien
const links = navLinks.querySelectorAll("a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("open");

    });

});