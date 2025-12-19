const page0 = document.getElementById("page0");
const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const msg = document.getElementById("msg");

const cake = document.getElementById("cake");
const flame = document.getElementById("flame");
const blowText = document.getElementById("blowText");
const birthdayText = document.getElementById("birthdayText");
const nextBtn = document.getElementById("nextBtn");

const countNext = document.getElementById("countNext");
const countMsg = document.getElementById("countMsg");
const hEl = document.getElementById("h");
const mEl = document.getElementById("m");
const sEl = document.getElementById("s");

const bgMusic = document.getElementById("bgMusic");
bgMusic.volume = 0.5;

let blown = false;

/* PAGE SWITCH */
function showPage(p) {
  [page0, page1, page2, page3].forEach(pg => pg.classList.remove("active"));
  p.classList.add("active");

  if (p === page2) {
    blown = false;
    cake.style.bottom = "35%";
    flame.style.display = "block";
    blowText.style.display = "block";
    birthdayText.classList.add("hidden");
    nextBtn.classList.add("hidden");
    bgMusic.play().catch(()=>{});
  }

  if (p === page3) bgMusic.pause();
}

/* COUNTDOWN */
function startCountdown() {
  let target = new Date();
  target.setHours(0,0,0,0);
  if (new Date() > target) target.setDate(target.getDate() + 1);

  const timer = setInterval(() => {
    const now = new Date();
    const diff = target - now;

    if (diff <= 0) {
      clearInterval(timer);
      hEl.textContent = mEl.textContent = sEl.textContent = "00";
      countMsg.innerHTML = "<strong>HAPPY BIRTHDAY 🎉🎂💖</strong>";
      countNext.classList.remove("hidden");
      return;
    }

    hEl.textContent = String(Math.floor(diff/3600000)).padStart(2,"0");
    mEl.textContent = String(Math.floor(diff/60000)%60).padStart(2,"0");
    sEl.textContent = String(Math.floor(diff/1000)%60).padStart(2,"0");
  },1000);
}

/* EVENTS */
countNext.onclick = () => showPage(page1);
yesBtn.onclick = () => showPage(page2);
noBtn.onclick = () => msg.textContent = "Don’t go 😞";

/* BALLOONS */
const balloonBox = document.getElementById("balloons");
setInterval(() => {
  if (!page2.classList.contains("active")) return;
  const b = document.createElement("div");
  b.className = "balloon";
  b.style.left = Math.random()*100 + "vw";
  b.style.top = "110vh";
  balloonBox.appendChild(b);
  b.animate([{transform:"translateY(0)"},{transform:"translateY(-140vh)"}],
    {duration:12000,easing:"linear"});
  setTimeout(()=>b.remove(),13000);
},700);

/* BLOW */
page2.addEventListener("click", e=>{
  if (blown || e.target===nextBtn) return;
  blown = true;
  flame.style.display="none";
  cake.style.bottom="-300px";
  blowText.style.display="none";
  setTimeout(()=>birthdayText.classList.remove("hidden"),900);
  setTimeout(()=>nextBtn.classList.remove("hidden"),1500);
});

nextBtn.onclick = e=>{
  e.stopPropagation();
  showPage(page3);
};

startCountdown();
