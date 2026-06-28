/* =========================================
        FLEX GYM JAVASCRIPT (PART 1)
========================================= */

// =========================
// Mobile Navbar
// =========================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// =========================
// Close Menu After Click
// =========================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// =========================
// Sticky Navbar
// =========================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.background = "#000";

        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.4)";

    }

    else{

        header.style.background = "rgba(0,0,0,.7)";

        header.style.boxShadow = "none";

    }

});

// =========================
// Counter Animation
// =========================

const counters = document.querySelectorAll(".count");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText;

        const increment = target / 200;

        if(count < target){

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCounter,10);

        }

        else{

            counter.innerText = target;

        }

    }

    updateCounter();

});

// =========================
// BMI Calculator
// =========================

function calculateBMI(){

    let height = document.getElementById("height").value;

    let weight = document.getElementById("weight").value;

    let result = document.getElementById("result");

    if(height==="" || weight===""){

        result.innerHTML="Please enter height and weight.";

        return;

    }

    height = height / 100;

    let bmi = weight / (height * height);

    bmi = bmi.toFixed(1);

    let status="";

    if(bmi < 18.5){

        status="Underweight";

    }

    else if(bmi < 25){

        status="Normal";

    }

    else if(bmi < 30){

        status="Overweight";

    }

    else{

        status="Obese";

    }

    result.innerHTML=`Your BMI : ${bmi} (${status})`;

}
/* =========================================
        FLEX GYM JAVASCRIPT (PART 2)
========================================= */

// =========================
// Testimonial Slider
// =========================

const testimonials = document.querySelectorAll(".testimonial");

let currentSlide = 0;

function showSlide(index){

    testimonials.forEach((item)=>{

        item.classList.remove("active");

    });

    testimonials[index].classList.add("active");

}

function nextSlide(){

    currentSlide++;

    if(currentSlide >= testimonials.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

setInterval(nextSlide,3000);


// =========================
// FAQ Accordion
// =========================

const questions = document.querySelectorAll(".faq-question");

questions.forEach((question)=>{

    question.addEventListener("click",()=>{

        const answer = question.nextElementSibling;

        const isOpen = answer.style.maxHeight;

        document.querySelectorAll(".faq-answer").forEach((item)=>{

            item.style.maxHeight = null;

        });

        if(!isOpen){

            answer.style.maxHeight = answer.scrollHeight + "px";

        }

    });

});


// =========================
// Contact Form Validation
// =========================

const form = document.getElementById("contactForm");

form.addEventListener("submit",function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let message = document.getElementById("message").value.trim();

    if(name==="" || email==="" || phone==="" || message===""){

        alert("Please fill all the fields.");

        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){

        alert("Please enter a valid email.");

        return;

    }

    const phonePattern = /^[0-9]{10}$/;

    if(!phonePattern.test(phone)){

        alert("Enter a valid 10-digit phone number.");

        return;

    }

    alert("Thank You! Your message has been sent.");

    form.reset();

});


// =========================
// Back To Top Button
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// =========================
// Scroll Reveal Animation
// =========================

const revealElements = document.querySelectorAll(
".service-card,.price-card,.trainer-card,.gallery-container img,.counter-box,.faq-item"
);

function revealOnScroll(){

    const trigger = window.innerHeight * 0.85;

    revealElements.forEach((element)=>{

        const top = element.getBoundingClientRect().top;

        if(top < trigger){

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach((element)=>{

    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = "0.6s ease";

});

window.addEventListener("scroll",revealOnScroll);

window.addEventListener("load",revealOnScroll);


// =========================
// Active Navbar Link
// =========================

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach((section)=>{

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navItems.forEach((link)=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});


// =========================
// Console Message
// =========================

console.log("💪 Flex Gym Website Loaded Successfully!");