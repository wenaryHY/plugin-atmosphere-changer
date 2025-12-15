(function () {
  function initRomance() {
    if (document.getElementById("romance-canvas")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "romance-canvas";
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none"; // 鼠标事件穿透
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

    // 浪漫配色方案
    const colors = [
      "rgba(255, 182, 193, 0.8)", // 浅粉
      "rgba(255, 105, 180, 0.7)", // 热粉
      "rgba(255, 0, 0, 0.5)",     // 纯红（半透明）
      "rgba(255, 240, 245, 0.9)"  // 薰衣草/白粉
    ];

    // 粒子生成
    const particles = Array.from({ length: 50 }).map(() => resetParticle({}));

    function resetParticle(p) {
      p.x = Math.random() * w;
      p.y = Math.random() * -h; // 从屏幕上方不同高度开始
      p.size = Math.random() * 10 + 5; // 大小
      p.speed = Math.random() * 1 + 0.5; // 下落速度
      p.spin = Math.random() * 0.05 - 0.025; // 自转速度
      p.angle = Math.random() * Math.PI * 2; // 初始角度
      p.type = Math.random() > 0.5 ? 'heart' : 'petal'; // 随机形状
      p.color = colors[Math.floor(Math.random() * colors.length)];
      p.sway = Math.random() * 0.02; // 左右飘动的幅度
      p.swayOffset = Math.random() * Math.PI * 2;
      return p;
    }

    // 绘制爱心路径
    function drawHeart(ctx, size) {
      ctx.beginPath();
      // 爱心绘制公式
      const topCurveHeight = size * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
      ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 2, 0, size);
      ctx.bezierCurveTo(0, (size + topCurveHeight) / 2, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
      ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.fill();
    }

    // 绘制花瓣路径（简单的椭圆模拟）
    function drawPetal(ctx, size) {
      ctx.beginPath();
      ctx.ellipse(0, 0, size / 2, size, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        ctx.save();

        // 移动逻辑
        p.y += p.speed;
        p.swayOffset += p.sway;
        p.x += Math.sin(p.swayOffset) * 0.5; // 左右摇摆

        // 旋转逻辑
        ctx.translate(p.x, p.y);
        p.angle += p.spin;
        ctx.rotate(p.angle);

        ctx.fillStyle = p.color;

        // 根据类型绘制
        if (p.type === 'heart') {
          drawHeart(ctx, p.size);
        } else {
          drawPetal(ctx, p.size);
        }

        ctx.restore();

        // 循环重置
        if (p.y > h + 20) {
          resetParticle(p);
        }
      });
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  // 注入保护
  if (document.body) {
    initRomance();
  } else {
    window.addEventListener("DOMContentLoaded", initRomance);
  }
})();
