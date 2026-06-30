// ===============================
// TYPEWRITER EFFECT
// ===============================

const text = "Twenty years. Twenty letters. Every letter holds a little piece of our friendship.";

const paragraph = document.querySelector(".hero p");

let index = 0;

function typeWriter(){

    if(index < text.length){

        paragraph.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeWriter,35);

    }

}

if(paragraph){

    paragraph.innerHTML = "";

    typeWriter();

}

// ===============================
// FADE IN LETTERS
// ===============================

const letters = document.querySelectorAll(".letter");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.2
});

letters.forEach(letter=>{

    letter.style.opacity="0";

    letter.style.transform="translateY(70px)";

    letter.style.transition="1s";

    observer.observe(letter);

});

// ===============================
// FLOATING FLOWERS
// ===============================

function createFlower(){

    const flower = document.createElement("div");

    flower.innerHTML="🌸";

    flower.style.position="fixed";

    flower.style.left=Math.random()*100+"vw";

    flower.style.top="-50px";

    flower.style.fontSize=(Math.random()*20+18)+"px";

    flower.style.opacity=Math.random();

    flower.style.pointerEvents="none";

    flower.style.zIndex="999";

    flower.style.transition="transform linear";

    document.body.appendChild(flower);

    let position=-50;

    const speed=Math.random()*2+1;

    const drift=(Math.random()*2)-1;

    function fall(){

        position+=speed;

        flower.style.top=position+"px";

        flower.style.left=(parseFloat(flower.style.left)+drift)+"px";

        if(position<window.innerHeight+50){

            requestAnimationFrame(fall);

        }else{

            flower.remove();

        }

    }

    fall();

}

setInterval(createFlower,700);

// ===============================
// BUTTON RIPPLE EFFECT
// ===============================

const buttons=document.querySelectorAll("a");

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="scale(1.05)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="scale(1)";

    });

});

// ===============================
// LAST LETTER CONFETTI
// ===============================

const lastLetter=document.querySelector("#letter20");

let celebrationDone=false;

window.addEventListener("scroll",()=>{

    if(!lastLetter) return;

    const top=lastLetter.getBoundingClientRect().top;

    if(top<250 && !celebrationDone){

        celebrationDone=true;

        for(let i=0;i<120;i++){

            const confetti=document.createElement("div");

            confetti.innerHTML=["🎉","🎊","💖","✨","🌸"][Math.floor(Math.random()*5)];

            confetti.style.position="fixed";

            confetti.style.left=Math.random()*100+"vw";

            confetti.style.top="-20px";

            confetti.style.fontSize=(Math.random()*15+18)+"px";

            confetti.style.pointerEvents="none";

            document.body.appendChild(confetti);

            let y=-20;

            let speed=Math.random()*4+2;

            function drop(){

                y+=speed;

                confetti.style.top=y+"px";

                if(y<window.innerHeight+30){

                    requestAnimationFrame(drop);

                }else{

                    confetti.remove();

                }

            }

            drop();

        }

    }

});

// ===============================
// IMAGE CLICK ZOOM
// ===============================

const images=document.querySelectorAll(".letter-photo, .hero-image");

images.forEach(image=>{

    image.style.cursor="pointer";

    image.addEventListener("click",()=>{

        image.classList.toggle("zoomed");

    });

});

// ===============================
// SMOOTH PAGE LOAD
// ===============================

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    setTimeout(()=>{

        document.body.style.transition="opacity 1s";

        document.body.style.opacity="1";

    },100);

})
// ===============================
// PROGRESS TRACKER
// ===============================

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const sections = document.querySelectorAll(".letter");

window.addEventListener("scroll", () => {

    sections.forEach((section, index) => {

        const rect = section.getBoundingClientRect();

        if(rect.top <= 250 && rect.bottom >= 250){

            const percent = ((index + 1) / sections.length) * 100;

            progressBar.style.width = percent + "%";

            progressText.innerHTML = `Letter ${index + 1} of ${sections.length} ❤️`;

        }

    });

});
