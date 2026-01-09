const pool = [
  { name: "藍銅面膜乙片(建議售價300/片)", weight: 35 },
  { name: "藍銅面膜兩片(建議售價300/片)", weight: 25 },
  { name: "藍銅面膜三片(建議售價300/片)", weight: 8 },
  { name: "金盞花面膜乙片(建議售價300/片)", weight: 35 },
  { name: "金盞花面膜兩片(建議售價300/片)", weight: 25 },
  { name: "金盞花面膜三片(建議售價300/片)", weight: 8 },
  { name: "激火面膜乙片(建議售價300/片)", weight: 35 },
  { name: "激火面膜兩片(建議售價300/片)", weight: 25 },
  { name: "激火面膜三片(建議售價300/片)", weight: 8 },
  { name: "薄雪草面膜乙片(建議售價300/片)", weight: 35 },
  { name: "薄雪草面膜兩片(建議售價300/片)", weight: 25 },
  { name: "薄雪草面膜三片(建議售價300/片)", weight: 8 },
  { name: "抗皺緊實霜(建議售價5125元)", weight: 10 },
  { name: "撥筋乙堂(建議售價1080元)", weight: 12 },
  { name: "頸部乙堂(建議售價800元)", weight: 25 },
  { name: "眼部乙堂(建議售價800元)", weight: 25 },
  { name: "光子調理(建議售價1000元)", weight: 25 },
  { name: "韓式粉刺調理(建議售價800元)", weight: 25 },
  { name: "100元抵用券", weight: 55 },
  { name: "300元抵用券", weight: 50 },
  { name: "500元抵用券", weight: 25 },
  { name: "1000元抵用券", weight: 13 },
  { name: "2000元抵用券", weight: 7 },
  { name: "3000元抵用券", weight: 4 },
  { name: "5000元抵用券", weight: 2 },
  { name: "一折產品(單瓶/品)抵用券", weight: 1 },
  { name: "一折課程(單堂)抵用券", weight: 2 },
  { name: "五折課程抵用券", weight: 5 },
  { name: "六折課程抵用券", weight: 7 },
  { name: "七折課程抵用券", weight: 15 },
  { name: "八折課程抵用券", weight: 30 }
];

let spinning = false;
let audioReady = false;

function launchFireworks() {
  const box = document.getElementById("fireworks");
  box.innerHTML = "";
  for (let i = 0; i < 12; i++) {
    const f = document.createElement("div");
    f.className = "firework";
    f.textContent = "🎆";
    f.style.left = Math.random() * 100 + "%";
    f.style.top = Math.random() * 100 + "%";
    box.appendChild(f);
    setTimeout(() => f.remove(), 1200);
  }
}

function draw() {
  const result = document.getElementById("result");
  const spin = document.getElementById("spinSound");
  const win = document.getElementById("winSound");

  if (spinning) return;
  spinning = true;

  // ⭐ 第一次按鈕：解鎖 SPIN 和 WIN 音效
  if (!audioReady) {
    [spin, win].forEach(a => {
      a.muted = true;
      a.play().then(() => {
        a.pause();
        a.currentTime = 0;
        a.muted = false;
      }).catch(()=>{});
    });
    audioReady = true;
    spinning = false;
    result.innerText = "🔊 音效已啟用，請再按一次抽獎";
    return;
  }

  // 正式抽獎
  spin.currentTime = 0;
  spin.play();

  const names = pool.map(p => p.name);
  let i = 0;

  const rolling = setInterval(() => {
    result.innerText = "🎲 抽獎中：" + names[i % names.length];
    i++;
  }, 65);

  setTimeout(() => {
    clearInterval(rolling);
    spin.pause();
    spin.currentTime = 0;

    let total = pool.reduce((s, p) => s + p.weight, 0);
    let r = Math.random() * total;

    for (let p of pool) {
      r -= p.weight;
      if (r <= 0) {
        result.innerText = "🎉 恭喜你抽中：" + p.name;
        result.classList.add("result-win");
        launchFireworks();
        win.currentTime = 0;
        win.play();
        break;
      }
    }

    spinning = false;
  }, 4500);
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("drawBtn").addEventListener("click", draw);
});
