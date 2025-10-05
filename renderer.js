gsap.registerPlugin(ScrollTrigger);

// Hero entrance
gsap.from(".glitch span", { duration: 1, opacity: 0, y: -100, rotation: -15, ease: "power3.out" });
gsap.from("iframe", { duration: 1.2, opacity: 0, y: 50, rotation: 2, delay: 0.3, ease: "power3.out" });

// Buttons pop-in
gsap.from(".btn", { duration: 0.8, opacity: 0, scale: 0.7, stagger: 0.2, ease: "back.out(1.7)" });

// Cards animation
document.querySelectorAll(".image-card").forEach((card, i) => {
  gsap.from(card, {
    scrollTrigger: { trigger: card, start: "top 85%", end: "bottom 15%", toggleActions: "play none none reverse" },
    opacity: 0,
    y: 150,
    scale: 0.8,
    rotation: -5,
    duration: 0.8,
    ease: "power4.out",
    delay: i * 0.05
  });

  card.addEventListener("mouseenter", () => {
    gsap.to(card, { scale: 1.1, y: -15, rotation: 5, duration: 0.3, boxShadow: "0 10px 30px rgba(255,0,0,0.4)" }); // lighter shadow
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, { scale: 1, y: 0, rotation: 0, duration: 0.3, boxShadow: "0 5px 15px rgba(255,0,0,0.2)" }); // lighter shadow
  });
});

// Generate red particles
const particleContainer = document.getElementById('particles');
for(let i=0;i<50;i++){
  let p = document.createElement('div');
  p.className = 'particle';
  p.style.top = Math.random()*window.innerHeight+'px';
  p.style.left = Math.random()*window.innerWidth+'px';
  particleContainer.appendChild(p);
  gsap.to(p,{x:'random(-100,100)',y:'random(-50,50)',duration:10+Math.random()*5,repeat:-1,yoyo:true,ease:'sine.inOut'});
  gsap.to(p,{opacity:0.1+Math.random()*0.6,duration:2+Math.random()*3,repeat:-1,yoyo:true});
}

// Disable right-click
document.addEventListener('contextmenu', (e) => e.preventDefault());

// Disable Ctrl+C
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'c') {
    e.preventDefault();
  }
});

  document.querySelector('.btn').addEventListener('click', () => {
    window.location.href = 'https://form.typeform.com/to/Iuscq5l1?typeform-source=ytfacelessacademy.com';
  });
