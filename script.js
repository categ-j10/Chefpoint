// ===========================
// MOBILE MENU
// ===========================


const menuBtn = document.querySelector(".menu-btn");

const mobileMenu = document.querySelector(".mobile-menu");

const menuIcon = document.querySelector(".menu-btn i");



// When hamburger is clicked

menuBtn.addEventListener("click", function(){


    // Open / close menu

    mobileMenu.classList.toggle("active");



    // Change hamburger icon to X

    if(mobileMenu.classList.contains("active")){


        menuIcon.classList.remove("fa-bars");

        menuIcon.classList.add("fa-xmark");


    }

    else{


        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");


    }


});




// Close menu when clicking a link

const mobileLinks = document.querySelectorAll(".mobile-menu a");


mobileLinks.forEach(function(link){


    link.addEventListener("click",function(){


        mobileMenu.classList.remove("active");


        menuIcon.classList.remove("fa-xmark");

        menuIcon.classList.add("fa-bars");


    });


});