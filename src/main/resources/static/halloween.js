(function () {
  function initGhosts() {
    if (document.getElementById("ghost-canvas")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "ghost-canvas";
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

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    const ghosts = Array.from({ length: 20 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 15 + Math.random() * 10,
      speedX: (Math.random() - 0.5) * 1,
      speedY: (Math.random() - 0.5) * 1,
      opacity: 0.15 + Math.random() * 0.1, // 基础透明度
      blinkTimer: Math.random() * 200,     // 眨眼计时器
      isBlinking: false
    }));

    function drawGhost(g) {
      ctx.save();
      ctx.translate(g.x, g.y);

      // 1. 设置身体样式
      // 填充：极淡的冷灰色，像雾一样
      ctx.fillStyle = `rgba(200, 210, 230, ${g.opacity})`;
      // 描边：稍微深一点，定义形状
      ctx.strokeStyle = `rgba(150, 160, 180, ${g.opacity + 0.2})`;
      ctx.lineWidth = 1.5;

      // 绘制身体路径
      ctx.beginPath();
      ctx.arc(0, 0, g.size, Math.PI, 0);
      ctx.lineTo(g.size, g.size);
      for (let i = 1; i <= 3; i++) {
        ctx.quadraticCurveTo(
                g.size - (2 * g.size / 3) * i + (g.size/3),
                g.size + (i % 2 === 0 ? 3 : -3),
                g.size - (2 * g.size / 3) * i,
                g.size
        );
      }
      ctx.lineTo(-g.size, 0);
      ctx.closePath(); // 闭合路径以便填充

      ctx.fill();   // 先填充
      ctx.stroke(); // 后描边

      // 2. 绘制眼睛 (处理眨眼逻辑)
      ctx.fillStyle = `rgba(50, 50, 60, ${g.opacity + 0.4})`; // 深色眼睛

      if (g.isBlinking) {
        // 眨眼时：画两条短线
        ctx.beginPath();
        ctx.moveTo(-g.size/3 - 3, -g.size/4);
        ctx.lineTo(-g.size/3 + 3, -g.size/4);
        ctx.moveTo(g.size/3 - 3, -g.size/4);
        ctx.lineTo(g.size/3 + 3, -g.size/4);
        ctx.strokeStyle = ctx.fillStyle;
        ctx.stroke();
      } else {
        // 睁眼时：画圆
        ctx.beginPath();
        ctx.arc(-g.size/3, -g.size/4, g.size/6, 0, Math.PI*2);
        ctx.arc(g.size/3, -g.size/4, g.size/6, 0, Math.PI*2);
        ctx.fill();
      }

      ctx.restore();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ghosts.forEach((g) => {
        g.x += g.speedX;
        g.y += g.speedY;

        // 边界反弹
        if (g.x < -40) g.x = w + 40;
        if (g.x > w + 40) g.x = -40;
        if (g.y < -40) g.y = h + 40;
        if (g.y > h + 40) g.y = -40;

        // 眨眼逻辑
        g.blinkTimer--;
        if (g.blinkTimer < 0) {
          g.isBlinking = true;
          // 眨眼持续 10 帧左右
          if (g.blinkTimer < -10) {
            g.isBlinking = false;
            g.blinkTimer = 100 + Math.random() * 200; // 重置随机时间
          }
        }

        drawGhost(g);
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }
  if(document.body) initGhosts();
  else window.addEventListener("DOMContentLoaded", initGhosts);
})();
