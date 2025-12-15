(function() {
  // 1. 清理旧容器
  const oldContainer = document.getElementById('cny-overlay-container');
  if (oldContainer) oldContainer.remove();

  // 2. 动态生成鞭炮 (右侧)
  let crackersHtml = '';
  for (let i = 0; i < 6; i++) {
    crackersHtml += `<div class="cracker-item"></div>`;
  }

  // 3. HTML 结构
  const overlayHTML = `
        <!-- 左侧组：福字灯笼 + 流苏 + 岁岁平安 (下移) -->
        <div class="overlay-group left-group">
            <div class="lantern-box">
                <div class="lantern-line"></div>
                <!-- 文字改为 福 -->
                <div class="lantern-body"><div class="lantern-text">福</div></div>
                <div class="lantern-tassel"></div>
                <div class="couplet-box">
                    <div class="couplet-text">岁岁平安</div>
                </div>
            </div>
        </div>

        <!-- 右侧组：福字灯笼 + 鞭炮 (无流苏) -->
        <div class="overlay-group right-group">
            <div class="lantern-box">
                <div class="lantern-line"></div>
                <!-- 文字改为 福 -->
                <div class="lantern-body"><div class="lantern-text">福</div></div>
                <div class="firecracker-wrapper">
                    <div class="firecracker-head"></div>
                    ${crackersHtml}
                    <div class="firecracker-tail">
                        <div class="spark-effect"></div>
                    </div>
                </div>
            </div>
        </div>
    `;

  // 4. 创建并注入
  const container = document.createElement('div');
  container.id = 'cny-overlay-container';
  container.innerHTML = overlayHTML;
  document.body.appendChild(container);

  // 5. CSS 样式
  const styles = `
        /* --- 容器基础 --- */
        #cny-overlay-container { position: fixed; top: 0; left: 0; width: 100%; height: 0; z-index: 2147483647; pointer-events: none; }
        .overlay-group { position: fixed; top: -10px; pointer-events: none; }
        .left-group { left: 40px; }
        .right-group { right: 40px; }

        /* --- 灯笼主体 --- */
        .lantern-box { position: relative; z-index: 20; transform-origin: 50% 0; animation: swing 4s ease-in-out infinite alternate; }
        .lantern-line { width: 2px; height: 50px; background-color: #dcbd7d; margin: 0 auto; }
        .lantern-body {
            position: relative; width: 120px; height: 90px;
            background: radial-gradient(circle at 50% 50%, #ff5e5e, #d80011 80%);
            border-radius: 50px; margin: 0 auto;
            box-shadow: 0 0 40px rgba(255, 0, 0, 0.6); z-index: 10;
        }
        .lantern-body::before, .lantern-body::after {
            content: ""; position: absolute; left: 50%; transform: translateX(-50%);
            width: 60px; height: 10px;
            background: linear-gradient(to right, #dcbd7d, #ffdf85, #dcbd7d);
            border-radius: 4px; z-index: 11;
        }
        .lantern-body::before { top: -6px; }
        .lantern-body::after { bottom: -6px; }

        .lantern-text {
            font-size: 42px; color: #dcbd7d; font-weight: bold; text-align: center;
            line-height: 90px; font-family: "KaiTi", "楷体", serif;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.4);
        }

        /* --- 左侧流苏 --- */
        .lantern-tassel {
            width: 4px; height: 80px; background-color: #d80011;
            margin: 0 auto; position: relative; top: -5px; z-index: -1;
            animation: tassel-swing 4s ease-in-out infinite alternate;
        }
        .lantern-tassel::after {
            content: ""; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
            width: 20px; height: 30px;
            background: linear-gradient(to bottom, #d80011, #ff5e5e);
            clip-path: polygon(50% 0%, 0% 100%, 100% 100%); opacity: 0.8;
        }

        /* --- 春联 --- */
        .couplet-box {
            position: absolute;
            top: 200px; /* 大幅下移，避开流苏 */
            left: 50%; transform: translateX(-50%);
            width: 32px; padding: 12px 4px;
            background-color: #d80011; border: 1px solid #dcbd7d; border-radius: 3px;
            box-shadow: 2px 2px 5px rgba(0,0,0,0.3);
            animation: unfold 1.5s ease-out forwards; transform-origin: top center;
            z-index: -2;
        }
        .couplet-text {
            color: #dcbd7d; font-family: "KaiTi", "楷体", serif; font-weight: bold; font-size: 20px;
            line-height: 1.3; text-align: center; writing-mode: vertical-rl;
        }

        /* --- 鞭炮 & 火花 --- */
        .firecracker-wrapper {
            position: relative; top: -5px; width: 20px; margin: 0 auto; z-index: -1;
            animation: shake 2s ease-in-out infinite alternate;
        }
        .firecracker-head {
            width: 16px; height: 16px; background: #dcbd7d; border-radius: 4px; margin: 0 auto 2px auto;
        }
        .cracker-item {
            width: 12px; height: 30px;
            background: linear-gradient(to right, #d80011, #ff5e5e, #d80011);
            margin: 2px auto; border-radius: 2px; position: relative; transform: rotate(10deg);
            border-top: 1px solid #f0ca7c; border-bottom: 1px solid #f0ca7c;
        }
        .cracker-item:nth-child(even) { transform: rotate(-10deg); }
        .firecracker-tail {
            width: 2px; height: 25px; background: #cbb982; margin: 0 auto; position: relative;
        }
        .spark-effect {
            position: absolute; bottom: 0; left: 50%; width: 4px; height: 4px; background: #fff; border-radius: 50%; transform: translateX(-50%);
            box-shadow: 0 0 4px #ff0, 0 0 8px #f00, 0 0 15px #ffaa00; animation: burn 0.1s infinite alternate;
        }
        .spark-effect::before {
            content: ""; position: absolute; top: -2px; left: -2px; width: 100%; height: 100%; border-radius: 50%; background: #ffec00; opacity: 0.7; animation: spark-scatter 0.4s infinite;
        }

        /* --- 动画 --- */
        @keyframes swing { 0% { transform: rotate(-5deg); } 100% { transform: rotate(5deg); } }
        @keyframes tassel-swing { 0% { transform: rotate(5deg); } 100% { transform: rotate(-5deg); } }
        @keyframes unfold { 0% { transform: translateX(-50%) scaleY(0); } 100% { transform: translateX(-50%) scaleY(1); } }
        @keyframes shake { 0% { transform: rotate(-1deg); } 50% { transform: rotate(1deg); } 100% { transform: rotate(-1deg); } }
        @keyframes burn { 0% { transform: translateX(-50%) scale(1); opacity: 1; } 100% { transform: translateX(-50%) scale(1.5); opacity: 0.6; } }
        @keyframes spark-scatter { 0% { transform: translate(0, 0) scale(1); opacity: 1; } 100% { transform: translate(4px, -5px) scale(0); opacity: 0; } }
    `;

  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
})();
