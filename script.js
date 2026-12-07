/* =========================================================
   今天吃什么？ —— 交互逻辑
   ========================================================= */

/* ============ 一、数据定义 ============ */

// 1. 食材列表（带 emoji，方便显示）
const INGREDIENTS = [
  { name: "鸡蛋", emoji: "🥚" },
  { name: "番茄", emoji: "🍅" },
  { name: "土豆", emoji: "🥔" },
  { name: "鸡肉", emoji: "🍗" },
  { name: "牛肉", emoji: "🥩" },
  { name: "青椒", emoji: "🫑" },
  { name: "豆腐", emoji: "🧈" },
  { name: "香菇", emoji: "🍄" },
  { name: "胡萝卜", emoji: "🥕" },
  { name: "白菜", emoji: "🥬" },
  { name: "虾仁", emoji: "🦐" },
  { name: "面条", emoji: "🍜" },
];

// 2. 菜谱库（至少 15 道菜）
const RECIPES = [
  {
    name: "番茄炒蛋",
    time: 15,
    need: ["鸡蛋", "番茄"],
    steps: ["鸡蛋打散加少许盐", "番茄切块", "热油炒蛋至凝固盛出", "炒番茄出汁后回锅翻炒即可"]
  },
  {
    name: "土豆炖鸡",
    time: 45,
    need: ["土豆", "鸡肉"],
    steps: ["鸡肉切块焯水", "土豆切滚刀块", "爆香姜蒜下鸡肉翻炒", "加水、土豆小火炖30分钟", "调味收汁"]
  },
  {
    name: "青椒炒牛肉",
    time: 20,
    need: ["青椒", "牛肉"],
    steps: ["牛肉切片用生抽淀粉腌制", "青椒切丝", "热油快炒牛肉盛出", "炒青椒后回锅牛肉翻炒"]
  },
  {
    name: "香菇豆腐煲",
    time: 25,
    need: ["香菇", "豆腐"],
    steps: ["香菇切片，豆腐切块", "少油煎豆腐至微黄", "加香菇和调味料", "小火焖10分钟"]
  },
  {
    name: "番茄土豆汤",
    time: 25,
    need: ["番茄", "土豆"],
    steps: ["番茄切块炒出汁", "加水烧开", "下土豆块煮15分钟", "加盐调味即可"]
  },
  {
    name: "鸡丝面",
    time: 20,
    need: ["鸡肉", "面条"],
    steps: ["鸡肉煮熟撕成丝", "面条煮熟捞出", "调汤底（生抽、香油、葱花）", "码上鸡丝即可"]
  },
  {
    name: "鸡蛋炒饭",
    time: 12,
    need: ["鸡蛋"],
    steps: ["隔夜饭打散", "鸡蛋炒散", "下饭翻炒", "加盐和葱花炒匀"]
  },
  {
    name: "白菜炖豆腐",
    time: 30,
    need: ["白菜", "豆腐"],
    steps: ["白菜切段，豆腐切块", "少许油炒白菜", "加水放豆腐炖20分钟", "调味出锅"]
  },
  {
    name: "胡萝卜炒鸡蛋",
    time: 15,
    need: ["胡萝卜", "鸡蛋"],
    steps: ["胡萝卜切丝", "鸡蛋炒熟盛出", "炒胡萝卜丝至软", "回锅鸡蛋翻炒调味"]
  },
  {
    name: "虾仁豆腐",
    time: 20,
    need: ["虾仁", "豆腐"],
    steps: ["虾仁去虾线", "豆腐切块焯水", "热油炒虾仁变色", "下豆腐和调味汁轻推翻炒"]
  },
  {
    name: "香菇鸡肉面",
    time: 25,
    need: ["香菇", "鸡肉", "面条"],
    steps: ["香菇切片、鸡肉切丝", "炒香鸡肉和香菇", "加水煮开下调味", "面条煮熟后浇上浇头"]
  },
  {
    name: "土豆丝",
    time: 12,
    need: ["土豆", "青椒"],
    steps: ["土豆切细丝泡水去淀粉", "青椒切丝", "热油快炒", "加醋和盐炒匀"]
  },
  {
    name: "番茄牛肉面",
    time: 35,
    need: ["番茄", "牛肉", "面条"],
    steps: ["牛肉切块焯水", "番茄炒出汁", "加水、牛肉炖20分钟", "面条煮熟浇上汤料"]
  },
  {
    name: "麻辣豆腐",
    time: 18,
    need: ["豆腐", "青椒"],
    steps: ["豆腐切块", "青椒切丁", "热油炒豆瓣酱出红油", "下豆腐和青椒焖5分钟"]
  },
  {
    name: "胡萝卜牛肉汤",
    time: 50,
    need: ["胡萝卜", "牛肉"],
    steps: ["牛肉焯水去沫", "胡萝卜切块", "加水和姜片小火炖40分钟", "加盐调味"]
  },
  {
    name: "鸡蛋香菇羹",
    time: 20,
    need: ["鸡蛋", "香菇"],
    steps: ["香菇切丁炒香", "加水煮开", "淋入蛋液", "加盐、香油调味"]
  },
  {
    name: "虾仁炒饭",
    time: 15,
    need: ["虾仁", "鸡蛋"],
    steps: ["虾仁焯水", "鸡蛋炒散", "下饭和虾仁翻炒", "加盐和葱花炒匀"]
  },
  {
    name: "白菜鸡肉卷",
    time: 30,
    need: ["白菜", "鸡肉"],
    steps: ["白菜叶焯水", "鸡肉剁馅调味", "包入白菜叶卷起", "上锅蒸15分钟"]
  },
];

// 3. 美食盲盒选项
const FOODS = [
  { name: "粥", emoji: "🥣" },
  { name: "煲仔饭", emoji: "🍚" },
  { name: "米线", emoji: "🍲" },
  { name: "汉堡", emoji: "🍔" },
  { name: "麻辣烫", emoji: "🌶️" },
  { name: "饺子", emoji: "🥟" },
  { name: "面条", emoji: "🍜" },
  { name: "盖饭", emoji: "🍛" },
  { name: "炸鸡", emoji: "🍗" },
  { name: "寿司", emoji: "🍣" },
  { name: "披萨", emoji: "🍕" },
  { name: "烤肉", emoji: "🍖" },
];

/* ============ 二、通用工具函数 ============ */

// 轻提示
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

// 切换页面
function switchTab(tabName) {
  // 导航按钮状态
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  // 页面内容状态
  document.querySelectorAll(".page").forEach(page => {
    page.classList.toggle("active", page.id === "page-" + tabName);
  });
}

/* ============ 三、功能一：食材推荐 ============ */

const recipeState = {
  selected: new Set(), // 用户选中的食材名
};

const ingredientGrid = document.getElementById("ingredient-grid");
const recipeResult = document.getElementById("recipe-result");

// 渲染食材卡片
function renderIngredients() {
  ingredientGrid.innerHTML = "";
  INGREDIENTS.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.name = item.name;
    card.innerHTML = `
      <span class="card-emoji">${item.emoji}</span>
      <span class="card-label">${item.name}</span>
    `;
    card.addEventListener("click", () => toggleIngredient(item.name, card));
    ingredientGrid.appendChild(card);
  });
}

// 选中/取消某个食材
function toggleIngredient(name, card) {
  if (recipeState.selected.has(name)) {
    recipeState.selected.delete(name);
    card.classList.remove("selected");
  } else {
    recipeState.selected.add(name);
    card.classList.add("selected");
  }
}

// 清空食材选择
function clearIngredients() {
  recipeState.selected.clear();
  document.querySelectorAll("#ingredient-grid .card").forEach(c => c.classList.remove("selected"));
  recipeResult.innerHTML = `
    <div class="empty-hint">
      <span class="empty-emoji">🥢</span>
      <p>选好食材后，点击「生成菜谱」看看吧～</p>
    </div>`;
}

// 生成菜谱
function generateRecipes() {
  const chosen = Array.from(recipeState.selected);

  if (chosen.length === 0) {
    showToast("请先选择至少一种食材哦～");
    return;
  }

  // 匹配计算：共同食材数量 + 匹配比例
  const matched = [];
  RECIPES.forEach(recipe => {
    const common = recipe.need.filter(n => chosen.includes(n));
    if (common.length === 0) return;
    const ratio = common.length / recipe.need.length; // 匹配比例
    matched.push({
      recipe,
      commonCount: common.length,
      ratio: ratio,
      missing: recipe.need.filter(n => !chosen.includes(n)),
    });
  });

  if (matched.length === 0) {
    recipeResult.innerHTML = `
      <div class="empty-hint">
        <span class="empty-emoji">😢</span>
        <p>没有找到匹配的菜谱，试试换几种食材吧～</p>
      </div>`;
    return;
  }

  // 排序：共同食材多者优先；同数量时匹配比例高者优先
  matched.sort((a, b) => {
    if (b.commonCount !== a.commonCount) return b.commonCount - a.commonCount;
    return b.ratio - a.ratio;
  });

  const top3 = matched.slice(0, 3);
  renderRecipeCards(top3);
}

// 渲染菜谱卡片
function renderRecipeCards(list) {
  recipeResult.innerHTML = '<div class="recipe-list"></div>';
  const container = recipeResult.querySelector(".recipe-list");

  list.forEach((item, index) => {
    const { recipe, commonCount, ratio, missing } = item;
    const percent = Math.round(ratio * 100);

    const card = document.createElement("div");
    card.className = "recipe-card";
    card.style.animationDelay = (index * 0.1) + "s";

    // 所需食材标签
    const needTags = recipe.need.map(n => {
      const isChosen = recipeState.selected.has(n);
      return `<span class="tag ${isChosen ? "" : "missing"}">${n}</span>`;
    }).join("");

    // 缺少食材
    const missingHtml = missing.length
      ? `<div class="recipe-section">
           <h4>尚缺少的食材</h4>
           <div class="tag-row">${missing.map(n => `<span class="tag missing">${n}</span>`).join("")}</div>
         </div>`
      : `<div class="recipe-section"><h4>尚缺少的食材</h4><p style="font-size:0.88rem;color:var(--orange-dark);">无需额外食材，食材全齐啦！🎉</p></div>`;

    // 步骤
    const stepsHtml = recipe.steps
      .map((s, i) => `<li>${s}</li>`)
      .join("");

    card.innerHTML = `
      <div class="recipe-head">
        <h3 class="recipe-name">${recipe.name}</h3>
        <span class="recipe-time">⏱ ${recipe.time} 分钟</span>
      </div>
      <div class="recipe-section">
        <h4>匹配程度：${percent}%（命中 ${commonCount} 种食材）</h4>
        <div class="match-bar"><div class="match-bar-fill" style="width:${percent}%"></div></div>
      </div>
      <div class="recipe-section">
        <h4>所需食材</h4>
        <div class="tag-row">${needTags}</div>
      </div>
      ${missingHtml}
      <div class="recipe-section">
        <h4>制作步骤</h4>
        <ol class="steps-list">${stepsHtml}</ol>
      </div>
    `;
    container.appendChild(card);
  });

  // 滚动到结果区
  recipeResult.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ============ 四、功能二：美食盲盒 ============ */

const luckyState = {
  pickCount: 6,          // 抽取数量（6 或 8）
  selected: new Set(),   // 用户选中的美食名
  drawing: false,        // 是否正在抽取（防止重复点击）
};

const foodGrid = document.getElementById("food-grid");
const pickCounter = document.getElementById("pick-counter");
const btnDraw = document.getElementById("btn-draw");
const luckyResult = document.getElementById("lucky-result");

// 渲染美食卡片
function renderFoods() {
  foodGrid.innerHTML = "";
  FOODS.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.name = item.name;
    card.innerHTML = `
      <span class="card-emoji">${item.emoji}</span>
      <span class="card-label">${item.name}</span>
    `;
    card.addEventListener("click", () => toggleFood(item.name, card));
    foodGrid.appendChild(card);
  });
}

// 选中/取消美食
function toggleFood(name, card) {
  if (luckyState.drawing) return; // 抽取中禁止修改

  if (luckyState.selected.has(name)) {
    luckyState.selected.delete(name);
    card.classList.remove("selected");
  } else {
    if (luckyState.selected.size >= luckyState.pickCount) {
      showToast(`最多只能选 ${luckyState.pickCount} 种美食哦～`);
      return;
    }
    luckyState.selected.add(name);
    card.classList.add("selected");
  }
  updateLuckyCounter();
}

// 更新盲盒计数与按钮状态
function updateLuckyCounter() {
  pickCounter.textContent = `${luckyState.selected.size} / ${luckyState.pickCount}`;
  btnDraw.disabled =
    luckyState.selected.size !== luckyState.pickCount || luckyState.drawing;
}

// 切换 6 / 8 模式
function setPickCount(count) {
  luckyState.pickCount = count;
  document.querySelectorAll(".mode-btn").forEach(b => {
    b.classList.toggle("active", Number(b.dataset.count) === count);
  });
  updateLuckyCounter();
}

// 重新选择（清空盲盒选择）
function resetLucky() {
  luckyState.selected.clear();
  document.querySelectorAll("#food-grid .card").forEach(c => {
    c.classList.remove("selected", "winner", "dimmed", "flashing");
  });
  luckyResult.innerHTML = `
    <div class="empty-hint">
      <span class="empty-emoji">🎰</span>
      <p>选够数量后，点击「开始抽取」开启你的美食盲盒！</p>
    </div>`;
  updateLuckyCounter();
}

// 开始抽取
function startDraw() {
  if (luckyState.drawing) return;
  if (luckyState.selected.size !== luckyState.pickCount) {
    showToast(`请先选够 ${luckyState.pickCount} 种美食`);
    return;
  }

  luckyState.drawing = true;
  btnDraw.disabled = true;

  const pool = Array.from(luckyState.selected);

  // 先把选中项渲染成抽取舞台卡片
  luckyResult.innerHTML = `
    <div class="draw-stage" id="draw-stage"></div>
    <div id="lucky-banner-slot"></div>
  `;
  const stage = document.getElementById("draw-stage");

  pool.forEach(name => {
    const food = FOODS.find(f => f.name === name);
    const card = document.createElement("div");
    card.className = "draw-card";
    card.dataset.name = name;
    card.innerHTML = `
      <span class="card-emoji">${food.emoji}</span>
      <span class="card-label">${name}</span>
    `;
    stage.appendChild(card);
  });

  const cards = stage.querySelectorAll(".draw-card");

  // 结果先随机算好（动画只是表演）
  const winnerIndex = Math.floor(Math.random() * pool.length);
  const winnerName = pool[winnerIndex];

  // 滚动动画：轮流高亮 + 逐渐减速
  let step = 0;
  let delay = 70;            // 初始切换间隔
  const minDelay = 260;      // 最大间隔（逐渐变慢）
  const totalSteps = 22;     // 总切换次数

  function tick() {
    // 清除上一次高亮
    cards.forEach(c => c.classList.remove("flashing"));
    // 高亮当前
    const current = cards[step % cards.length];
    current.classList.add("flashing");

    step++;

    // 逐渐减速
    if (delay < minDelay) delay += 10;

    if (step < totalSteps) {
      setTimeout(tick, delay);
    } else {
      finishDraw();
    }
  }

  function finishDraw() {
    // 清除所有高亮
    cards.forEach(c => c.classList.remove("flashing"));

    // 高亮中奖卡片
    cards.forEach(c => {
      if (c.dataset.name === winnerName) {
        c.classList.add("winner");
      } else {
        c.classList.add("dimmed");
      }
    });

    // 结果横幅
    const winnerFood = FOODS.find(f => f.name === winnerName);
    document.getElementById("lucky-banner-slot").innerHTML = `
      <div class="lucky-banner">🎉 今天吃：${winnerFood.emoji} ${winnerName} 🎉</div>
    `;

    luckyState.drawing = false;
    updateLuckyCounter();
    luckyResult.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  tick();
}

/* ============ 五、事件绑定与初始化 ============ */

// 1. 导航切换
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

// 2. 食材推荐
document.getElementById("btn-generate").addEventListener("click", generateRecipes);
document.getElementById("btn-clear-recipe").addEventListener("click", clearIngredients);

// 3. 盲盒模式切换
document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (luckyState.drawing) return;
    setPickCount(Number(btn.dataset.count));
    // 若已选数量超过新模式，则清空重新选
    if (luckyState.selected.size > luckyState.pickCount) {
      resetLucky();
      showToast("数量模式已切换，请重新选择");
    }
  });
});

// 4. 盲盒按钮
btnDraw.addEventListener("click", startDraw);
document.getElementById("btn-reselect").addEventListener("click", () => {
  if (luckyState.drawing) return;
  resetLucky();
});

// 5. 初始化渲染
renderIngredients();
renderFoods();
updateLuckyCounter();