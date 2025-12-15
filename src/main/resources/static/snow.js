(function () {
  function initSnow() {
    if (document.getElementById("atmosphere-snow-canvas")) return;

    const canvas = document.createElement("canvas");
    canvas.id = "atmosphere-snow-canvas";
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

    // 初始化雪花数据
    const flakes = Array.from({ length: 60 }).map(() => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 2 + Math.random() * 5, // 冰晶的大小
      speed: 0.5 + Math.random() * 1, // 下落速度
      angle: Math.random() * 360,     // 初始旋转角度
      spin: (Math.random() - 0.5) * 0.05, // 旋转速度（正负代表顺逆时针）
      opacity: 0.4 + Math.random() * 0.4 // 透明度差异
    }));

    function drawSnowflake(x, y, size, angle, opacity) {
      ctx.save(); // 保存当前画布状态
      ctx.translate(x, y); // 将原点移动到雪花中心
      ctx.rotate(angle);   // 旋转画布

      ctx.strokeStyle = `rgba(220, 235, 255, ${opacity})`; // 冰蓝色线条
      ctx.lineWidth = 1.5; // 线条非常细，避免遮挡文字
      ctx.lineCap = "round";

      // 绘制三条交叉线，形成六角星
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        // 简单数学：画一条贯穿中心的线，长度为 size
        ctx.moveTo(0, -size);
        ctx.lineTo(0, size);
        ctx.stroke();
        ctx.rotate(Math.PI / 3); // 旋转 60 度准备画下一条线
      }

      ctx.restore(); // 恢复画布状态，以免影响下一个雪花
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      // 全局阴影设置，保证在白底可见
      ctx.shadowColor = "rgba(0,0,0,0.15)";
      ctx.shadowBlur = 3;

      flakes.forEach((f) => {
        // 调用绘制函数
        drawSnowflake(f.x, f.y, f.size, f.angle, f.opacity);

        // 更新位置
        f.y += f.speed;
        f.x += Math.sin(f.y * 0.02) * 0.2; // 轻微左右摇摆
        f.angle += f.spin; // 更新旋转角度

        // 边界检测
        if (f.y > h) {
          f.y = -10;
          f.x = Math.random() * w;
        }
        if (f.x > w) f.x = 0;
        if (f.x < 0) f.x = w;
      });
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  if (document.body) {
    initSnow();
  } else {
    window.addEventListener("DOMContentLoaded", initSnow);
  }
})();
