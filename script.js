// ==============================
// SMOOTH SCROLL UNTUK MENU
// ==============================

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e){
        e.preventDefault();

        const tujuan = document.querySelector(this.getAttribute('href'));

        tujuan.scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// ==============================
// EFEK MUNCUL SAAT SCROLL
// ==============================

const sections = document.querySelectorAll("section");

function tampilScroll(){

    sections.forEach(section=>{

        const posisi = section.getBoundingClientRect().top;
        const tinggiLayar = window.innerHeight;

        if(posisi < tinggiLayar - 100){
            section.classList.add("show");
        }

    });

}

window.addEventListener("scroll", tampilScroll);
window.addEventListener("load", tampilScroll);

// ==============================
// TOMBOL SCROLL KE ATAS
// ==============================

const tombol = document.createElement("button");

tombol.innerHTML = "↑";

tombol.id = "topBtn";

document.body.appendChild(tombol);

tombol.style.position = "fixed";
tombol.style.right = "20px";
tombol.style.bottom = "20px";
tombol.style.width = "50px";
tombol.style.height = "50px";
tombol.style.border = "none";
tombol.style.borderRadius = "50%";
tombol.style.background = "#3b82f6";
tombol.style.color = "#fff";
tombol.style.fontSize = "22px";
tombol.style.cursor = "pointer";
tombol.style.display = "none";
tombol.style.boxShadow = "0 5px 15px rgba(0,0,0,.2)";
tombol.style.zIndex = "999";

window.addEventListener("scroll",()=>{

    if(document.documentElement.scrollTop > 250){
        tombol.style.display = "block";
    }else{
        tombol.style.display = "none";
    }

});

tombol.onclick = function(){

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

};

// ==============================
// NAVBAR BERUBAH SAAT SCROLL
// ==============================

window.addEventListener("scroll",()=>{

    const header = document.querySelector("header");

    if(window.scrollY > 50){

        header.style.background="#2d7df6";
        header.style.boxShadow="0 5px 15px rgba(0,0,0,.2)";

    }else{

        header.style.background="#5ba7ff";
        header.style.boxShadow="none";

    }

});

// ==============================
// ANIMASI KETIKA HALAMAN DIBUKA
// ==============================

window.onload = function(){

    document.body.style.opacity="0";

    setTimeout(()=>{

        document.body.style.transition="1s";
        document.body.style.opacity="1";

    },100);

};
// =========================
// Efek Partikel Lucu
// =========================

setInterval(() => {

    let bubble = document.createElement("div");

    bubble.className = "bubble";

    bubble.style.left = Math.random()*100+"vw";

    bubble.style.animationDuration =
    (Math.random()*3+3)+"s";

    document.body.appendChild(bubble);

    setTimeout(()=>{

        bubble.remove();

    },6000);

},700);