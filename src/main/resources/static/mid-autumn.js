(function () {
  function initMoonSmall() {
    if (document.getElementById("moon-small-canvas")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "moon-small-canvas";
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "99998";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    let w, h;

    // 布局变量
    let moonX, moonY, moonR;
    let changEX, changEY, changEScale;
    let cakeX, cakeY, cakeScale;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;

      // --- 尺寸与位置 ---

      // 1. 月亮：
      moonX = w * 0.88;
      moonY = h * 0.12;
      moonR = Math.min(w, h) * 0.05; // 缩小
      // 保证最小尺寸，以免手机端看不见
      if(moonR < 25) moonR = 25;

      // 2. 嫦娥：
      const dist = moonR * 2.5;
      changEX = moonX - dist;
      changEY = moonY + dist * 0.6;
      changEScale = moonR * 0.008;

      // 3. 月饼：右下角
      cakeX = w - 60;
      cakeY = h - 50;
      cakeScale = Math.min(w, h) * 0.02;
      if(cakeScale < 10) cakeScale = 10;
    };
    window.addEventListener("resize", resize);
    resize();

    // 孔明灯
    const lanterns = Array.from({ length: 10 }).map(() => resetLantern({}));

    function resetLantern(l) {
      l.x = Math.random() * w;
      l.y = h + Math.random() * 200;
      l.width = 15 + Math.random() * 20;
      l.height = l.width * 1.4;
      l.speed = 0.5 + Math.random() * 0.8;
      l.sway = Math.random() * 0.02;
      l.swayOffset = Math.random() * Math.PI * 2;
      l.opacity = 0.6 + Math.random() * 0.4;
      l.color = `rgba(255, ${100 + Math.random() * 100}, 0, ${l.opacity})`;
      return l;
    }

    // --- 绘图函数 ---

    function drawMoon() {
      ctx.save();
      // 光晕
      ctx.shadowColor = "rgba(255, 255, 230, 0.4)";
      ctx.shadowBlur = 30;

      const g = ctx.createRadialGradient(moonX, moonY, moonR * 0.8, moonX, moonY, moonR);
      g.addColorStop(0, "#ffffe0");
      g.addColorStop(1, "#fcd670");

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fill();

      // 云雾
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(32, 58, 67, 0.3)";
      ctx.beginPath();
      ctx.arc(moonX - moonR*0.5, moonY + moonR*0.6, moonR*0.8, 0, Math.PI*2);
      ctx.arc(moonX + moonR*0.6, moonY + moonR*0.4, moonR*0.7, 0, Math.PI*2);
      ctx.fill();
      ctx.restore();
    }

    function drawChangE() {
      ctx.save();
      ctx.translate(changEX, changEY);

      const dx = moonX - changEX;
      const dy = moonY - changEY;
      const angle = Math.atan2(dy, dx);
      ctx.rotate(angle);

      ctx.scale(changEScale, changEScale);
      ctx.fillStyle = "#090a15";

      // 身体
      ctx.beginPath();
      ctx.arc(20, 0, 8, 0, Math.PI*2);
      ctx.arc(16, -6, 6, 0, Math.PI*2);
      ctx.moveTo(18, 5);
      ctx.bezierCurveTo(10, 10, 0, 5, -10, 8);
      ctx.lineTo(-40, -5);
      ctx.lineTo(-70, 0);
      ctx.lineTo(-65, 20);
      ctx.bezierCurveTo(-30, 25, -10, 20, -5, 15);
      ctx.closePath();
      ctx.fill();

      // 飘带
      ctx.strokeStyle = "rgba(200, 220, 255, 0.4)";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(10, 5);
      ctx.bezierCurveTo(5, -20, -30, -30, -80, -20);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(5, 10);
      ctx.bezierCurveTo(0, 30, -40, 40, -90, 30);
      ctx.stroke();
      ctx.restore();
    }

    function drawLantern(l) {
      ctx.fillStyle = l.color;
      ctx.beginPath();
      ctx.moveTo(l.x - l.width/2, l.y - l.height/2);
      ctx.lineTo(l.x + l.width/2, l.y - l.height/2);
      ctx.lineTo(l.x + l.width/2 * 0.8, l.y + l.height/2);
      ctx.lineTo(l.x - l.width/2 * 0.8, l.y + l.height/2);
      ctx.closePath();
      ctx.shadowBlur = 10;
      ctx.shadowColor = "orange";
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    function drawOneCake(x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = "rgba(0,0,0,0.5)";
      ctx.beginPath();
      ctx.ellipse(5, s/2+2, s, s*0.3, 0, 0, Math.PI*2);
      ctx.fill();

      ctx.fillStyle = "#dcb35c";
      ctx.beginPath();
      for(let i=0; i<8; i++) {
        const angle = (Math.PI*2 * i)/8;
        ctx.lineTo(Math.cos(angle)*s, Math.sin(angle)*s);
        const nextAngle = (Math.PI*2 * (i+0.5))/8;
        ctx.lineTo(Math.cos(nextAngle)*s*0.85, Math.sin(nextAngle)*s*0.85);
      }
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#cfa040";
      ctx.beginPath();
      ctx.arc(0,0, s*0.6, 0, Math.PI*2);
      ctx.fill();
      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      drawMoon();

      lanterns.forEach(l => {
        l.y -= l.speed;
        l.swayOffset += l.sway;
        l.x += Math.sin(l.swayOffset) * 0.3;

        drawLantern(l);

        if (l.y < -50) {
          resetLantern(l);
          l.y = h + 50;
        }
      });

      drawChangE();
      drawOneCake(cakeX, cakeY, cakeScale);

      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  if (document.body) initMoonSmall();
  else window.addEventListener("DOMContentLoaded", initMoonSmall);
})();
