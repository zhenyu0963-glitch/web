/* ===================================================
   拾光甜室 官網互動 JavaScript 腳本 (RWD 手機端優化版 v4)
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initBusinessStatus();
  calculateMinSpend();
  initSundayCountdown();
});

/* 1. 手機端漢堡選單 Drawer 控制 */
function initMobileNav() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navDrawer = document.getElementById('nav-drawer');
  const navOverlay = document.getElementById('nav-overlay');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!hamburgerBtn || !navDrawer || !navOverlay) return;

  function toggleMenu() {
    navDrawer.classList.toggle('active');
    navOverlay.classList.toggle('active');
  }

  function closeMenu() {
    navDrawer.classList.remove('active');
    navOverlay.classList.remove('active');
  }

  hamburgerBtn.addEventListener('click', toggleMenu);
  navOverlay.addEventListener('click', closeMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* 2. 即時營業狀態判斷 (11:00~20:00，週一公休) */
function initBusinessStatus() {
  const badge = document.getElementById('status-badge');
  if (!badge) return;

  const now = new Date();
  const day = now.getDay(); // 0 為週日，1 為週一
  const hour = now.getHours();

  if (day === 1) {
    badge.textContent = '本日公休';
    badge.className = 'status-badge closed';
  } else if (hour >= 11 && hour < 20) {
    badge.textContent = '營業中';
    badge.className = 'status-badge open';
  } else {
    badge.textContent = '未營業';
    badge.className = 'status-badge closed';
  }
}

/* 3. 拾光心情甜點抽卡小測驗 */
function drawMoodCard(moodKey) {
  const resultBox = document.getElementById('mood-result');
  const title = document.getElementById('recommend-title');
  const desc = document.getElementById('recommend-desc');
  const price = document.getElementById('recommend-price');

  const recommendations = {
    rest: {
      name: '伯爵茶檸檬磅蛋糕 + 拿鐵咖啡',
      desc: '淡淡伯爵茶香搭配爽口檸檬酸甜，再配上一杯暖心的拿鐵咖啡，最適合忙碌過後放空享受。',
      price: 'NT$240 (組合試算)'
    },
    sweet: {
      name: '招牌草莓鮮奶油蛋糕',
      desc: '當季新鮮草莓搭配輕盈鮮奶油，甜度不過重，一口咬下滿滿幸福滋味！',
      price: 'NT$180／片'
    },
    tea: {
      name: '海鹽焦糖巴斯克 + 伯爵鮮奶茶',
      desc: '濃郁乳酪帶著微微焦香與海鹽鹹甜，搭配滑順伯爵鮮奶茶，是享受午後時光的絕配。',
      price: 'NT$290 (組合試算)'
    }
  };

  const item = recommendations[moodKey];
  if (item) {
    title.textContent = `✨ 推薦：${item.name}`;
    desc.textContent = item.desc;
    price.textContent = item.price;
    resultBox.classList.remove('hidden');
  }
}

/* 4. 同行人數量調整按鈕 (+ / -) */
function adjustPeople(delta) {
  const input = document.getElementById('people-count');
  if (!input) return;

  let current = parseInt(input.value, 10) || 1;
  current += delta;
  if (current < 1) current = 1;
  if (current > 10) current = 10;

  input.value = current;
  calculateMinSpend();
}

/* 5. 門市低消智慧試算器 (每人低消一杯飲品或一份甜點) */
function calculateMinSpend() {
  const peopleInput = document.getElementById('people-count');
  const resultStatus = document.getElementById('calc-result');
  if (!peopleInput || !resultStatus) return;

  const peopleCount = parseInt(peopleInput.value, 10) || 1;
  const checkboxes = document.querySelectorAll('.calc-item:checked');

  let totalDrinkCount = 0;
  let totalDessertCount = 0;
  let totalPrice = 0;

  checkboxes.forEach(cb => {
    const price = parseInt(cb.dataset.price, 10) || 0;
    const type = cb.dataset.type;
    totalPrice += price;

    if (type === 'drink') totalDrinkCount += 1;
    if (type === 'dessert') totalDessertCount += 1;
    if (type === 'combo') {
      totalDrinkCount += 1;
      totalDessertCount += 1;
    }
  });

  const totalValidItems = totalDrinkCount + totalDessertCount;

  if (totalValidItems >= peopleCount) {
    resultStatus.className = 'calc-status pass';
    resultStatus.textContent = `✅ 已達低消門檻！總金額：NT$${totalPrice} (共選購 ${totalValidItems} 份合格品項 / ${peopleCount} 人同行)`;
  } else {
    const needMore = peopleCount - totalValidItems;
    resultStatus.className = 'calc-status fail';
    resultStatus.textContent = `⚠️ 未達低消規定（每人低消需一杯飲品或一份甜點）。還差 ${needMore} 份品項（目前金額：NT$${totalPrice}）。`;
  }
}

/* 6. 每週日「拾光午後」倒數計時 */
function initSundayCountdown() {
  const countdownEl = document.getElementById('sunday-countdown');
  if (!countdownEl) return;

  function updateTimer() {
    const now = new Date();
    const day = now.getDay();
    let targetSunday = new Date(now);

    let daysUntilSunday = (7 - day) % 7;
    if (day === 0 && now.getHours() >= 14) {
      daysUntilSunday = 7;
    }

    targetSunday.setDate(now.getDate() + daysUntilSunday);
    targetSunday.setHours(14, 0, 0, 0);

    const diff = targetSunday - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (day === 0 && now.getHours() >= 14 && now.getHours() < 18) {
      countdownEl.textContent = '🎉 「拾光午後」限定企劃進行中！歡迎來門市放空休息。';
    } else {
      countdownEl.textContent = `⏳ 下一次「拾光午後」活動倒數：${hours} 小時 ${minutes} 分 ${seconds} 秒`;
    }
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/* 7. 生日會員禮與季節限定預覽 */
function checkBirthdayPerks() {
  const select = document.getElementById('birth-month');
  const resultBox = document.getElementById('perk-result');
  const perkText = document.getElementById('perk-text');

  if (!select || !resultBox || !perkText) return;

  const month = select.value;
  if (!month) {
    resultBox.classList.add('hidden');
    return;
  }

  perkText.innerHTML = `🎂 <strong>${month} 月壽星禮：</strong> 生日月份出示會員證明，即可兌換「會員小點心」乙份！<br>🍂 <strong>季節限定甜點：</strong> ${month} 月特別款手作甜點新鮮限量供應中。`;
  resultBox.classList.remove('hidden');
}
