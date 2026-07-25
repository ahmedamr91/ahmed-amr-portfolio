/* ==========================================
   PORTFOLIO APP
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initScrollProgress();

    initRevealAnimation();

    initActiveNavigation();

    initNavbarShadow();

    initSmoothScrolling();

    initBackToTop();

});

/* ==========================================
   SCROLL PROGRESS BAR
========================================== */

function initScrollProgress(){

    const progress = document.getElementById("progress-bar");

    window.addEventListener("scroll", () => {

        const totalHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const percentage =
            (window.scrollY / totalHeight) * 100;

        progress.style.width = percentage + "%";

    });

}

/* ==========================================
   SCROLL REVEAL
========================================== */

function initRevealAnimation(){

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:0.15

    });

    document.querySelectorAll(
        "section,.timeline-item,.skill-card,.project-card,.contact-grid div"
    ).forEach(el=>{

        el.classList.add("hidden");

        observer.observe(el);

    });

}

/* ==========================================
   ACTIVE NAVIGATION
========================================== */

function initActiveNavigation(){

    const sections =
        document.querySelectorAll("section");

    const navLinks =
        document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll",()=>{

        let current = "";

        sections.forEach(section=>{

            const top =
                section.offsetTop - 120;

            if(window.scrollY >= top){

                current = section.id;

            }

        });

        navLinks.forEach(link=>{

            link.classList.remove("active");

            if(link.getAttribute("href")==="#" + current){

                link.classList.add("active");

            }

        });

    });

}

/* ==========================================
   NAVBAR EFFECT
========================================== */

function initNavbarShadow(){

    const header =
        document.querySelector("header");

    window.addEventListener("scroll",()=>{

        if(window.scrollY>60){

            header.style.background =
                "rgba(15,23,42,.95)";

            header.style.boxShadow =
                "0 5px 20px rgba(0,0,0,.35)";

        }else{

            header.style.background =
                "rgba(15,23,42,.75)";

            header.style.boxShadow =
                "none";

        }

    });

}

/* ==========================================
   SMOOTH SCROLL
========================================== */

function initSmoothScrolling(){

    document.querySelectorAll('a[href^="#"]')
        .forEach(anchor=>{

            anchor.addEventListener("click",function(e){

                e.preventDefault();

                const target =
                    document.querySelector(
                        this.getAttribute("href")
                    );

                if(target){

                    target.scrollIntoView({

                        behavior:"smooth"

                    });

                }

            });

        });

}

/* ==========================================
   BACK TO TOP BUTTON
========================================== */

function initBackToTop(){

    const button =
        document.createElement("button");

    button.innerHTML =
        '<i class="fa-solid fa-arrow-up"></i>';

    button.className = "back-top";

    document.body.appendChild(button);

    button.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

    window.addEventListener("scroll",()=>{

        if(window.scrollY>500){

            button.classList.add("visible");

        }else{

            button.classList.remove("visible");

        }

    });

}

/* ==========================================
   SMALL PERFORMANCE IMPROVEMENT
========================================== */

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});

/*==========================
 COUNTER
==========================*/

const counters=document.querySelectorAll(".counter");

const counterObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const counter=entry.target;

const target=+counter.dataset.target;

let current=0;

const increment=target/80;

const update=()=>{

current+=increment;

if(current<target){

counter.innerText=Math.ceil(current);

requestAnimationFrame(update);

}else{

counter.innerText=target+"+";

}

};

update();

counterObserver.unobserve(counter);

}

});

});

counters.forEach(c=>counterObserver.observe(c));


const commands=[

"$ kubectl get pods",

"NAME READY STATUS",

"api-746fd Running",

"worker-0 Running",

"$ terraform apply",

"Apply complete!",

"$ docker ps",

"Container running",

"$ git push origin main",

"Deployment Successful"

];

const terminal=document.getElementById("terminal-text");

let i=0;

function terminalAnimation(){

if(!terminal) return;

terminal.textContent=commands.slice(0,i).join("\n");

i++;

if(i>commands.length){

i=0;

}

setTimeout(terminalAnimation,1500);

}

terminalAnimation();


const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});