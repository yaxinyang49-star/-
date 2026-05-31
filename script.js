const palette = {
  blue: "#8dbff4",
  blueSoft: "#dceeff",
  yellow: "#f5cf63",
  yellowSoft: "#fff3c8",
  green: "#a7cba7",
  greenSoft: "#e7f2e4",
  cream: "#fffaf0",
  ink: "#573521",
};

const svg = {
  linedPaper: (c = palette.blue, fill = palette.cream) => `
    <svg viewBox="0 0 160 120" aria-hidden="true">
      <rect x="18" y="10" width="124" height="100" rx="7" fill="${fill}" stroke="${c}" stroke-width="3" opacity=".92"/>
      <path d="M36 36H126M36 55H126M36 74H126M36 93H112" stroke="${c}" stroke-width="2" stroke-dasharray="7 7" opacity=".55"/>
      <circle cx="28" cy="38" r="4" fill="none" stroke="${c}" stroke-width="2"/>
      <circle cx="28" cy="60" r="4" fill="none" stroke="${c}" stroke-width="2"/>
      <circle cx="28" cy="82" r="4" fill="none" stroke="${c}" stroke-width="2"/>
    </svg>`,
  gridPaper: (c = palette.blue, fill = palette.cream) => `
    <svg viewBox="0 0 160 120" aria-hidden="true">
      <rect x="20" y="12" width="120" height="96" rx="8" fill="${fill}" stroke="${c}" stroke-width="2.5" opacity=".94"/>
      <path d="${Array.from({ length: 8 }, (_, i) => `M${32 + i * 12} 18V104`).join("")}${Array.from({ length: 6 }, (_, i) => `M24 ${28 + i * 12}H136`).join("")}" stroke="${c}" stroke-width="1" opacity=".26"/>
      <path d="M52 11h46" stroke="${palette.blue}" stroke-width="9" stroke-linecap="round" opacity=".55"/>
    </svg>`,
  tornPaper: (c = palette.yellow, fill = palette.yellowSoft) => `
    <svg viewBox="0 0 160 120" aria-hidden="true">
      <path d="M22 17h116v82l-11 5-9-5-12 6-11-6-10 6-11-6-11 6-11-6-11 6-10-6-9 5z" fill="${fill}" stroke="${c}" stroke-width="3" opacity=".94"/>
      <path d="M38 44h84M38 63h74M38 82h88" stroke="${c}" stroke-width="2" opacity=".45"/>
    </svg>`,
  borderCard: (c = palette.green, fill = palette.cream) => `
    <svg viewBox="0 0 180 120" aria-hidden="true">
      <rect x="14" y="14" width="152" height="92" rx="12" fill="${fill}" stroke="${c}" stroke-width="3"/>
      <rect x="24" y="24" width="132" height="72" rx="8" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="8 7" opacity=".55"/>
      <path d="M136 12h25v18" stroke="${palette.yellow}" stroke-width="5" stroke-linecap="round" opacity=".65"/>
    </svg>`,
  tape: (c = palette.blue) => `
    <svg viewBox="0 0 160 70" aria-hidden="true">
      <path d="M18 22h124l-10 13 10 13H18l10-13z" fill="${c}" opacity=".68"/>
      <path d="M38 21v28M56 21v28M74 21v28M92 21v28M110 21v28" stroke="#fff" stroke-width="2" opacity=".22"/>
    </svg>`,
  label: (c = palette.yellow, fill = palette.yellowSoft) => `
    <svg viewBox="0 0 160 74" aria-hidden="true">
      <rect x="16" y="18" width="128" height="38" rx="12" fill="${fill}" stroke="${c}" stroke-width="3"/>
      <path d="M32 37h96" stroke="${c}" stroke-width="2" stroke-dasharray="6 6" opacity=".55"/>
    </svg>`,
  star: (c = palette.yellow) => `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 13l12 31 33 2-26 21 9 32-28-18-28 18 9-32-26-21 33-2z" fill="${c}" stroke="${c}" stroke-width="4" opacity=".78" stroke-linejoin="round"/>
    </svg>`,
  heart: (c = palette.green) => `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <path d="M60 96C36 78 20 64 20 43c0-13 10-23 22-23 8 0 15 4 18 11 3-7 10-11 18-11 12 0 22 10 22 23 0 21-16 35-40 53z" fill="${c}" stroke="${c}" stroke-width="3" opacity=".72"/>
    </svg>`,
  flower: (c = palette.blue, center = palette.yellow) => `
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <g fill="${c}" opacity=".72" stroke="${c}" stroke-width="2">
        <ellipse cx="60" cy="30" rx="15" ry="24"/>
        <ellipse cx="60" cy="90" rx="15" ry="24"/>
        <ellipse cx="30" cy="60" rx="24" ry="15"/>
        <ellipse cx="90" cy="60" rx="24" ry="15"/>
        <ellipse cx="39" cy="39" rx="14" ry="22" transform="rotate(-45 39 39)"/>
        <ellipse cx="81" cy="39" rx="14" ry="22" transform="rotate(45 81 39)"/>
        <ellipse cx="39" cy="81" rx="14" ry="22" transform="rotate(45 39 81)"/>
        <ellipse cx="81" cy="81" rx="14" ry="22" transform="rotate(-45 81 81)"/>
      </g>
      <circle cx="60" cy="60" r="14" fill="${center}"/>
    </svg>`,
  bubble: (c = palette.blue, fill = "#ffffff") => `
    <svg viewBox="0 0 170 110" aria-hidden="true">
      <path d="M24 22h112a16 16 0 0 1 16 16v29a16 16 0 0 1-16 16H68L42 101l8-18H24A16 16 0 0 1 8 67V38a16 16 0 0 1 16-16z" fill="${fill}" stroke="${c}" stroke-width="4" opacity=".9"/>
      <path d="M38 49h82M38 66h62" stroke="${c}" stroke-width="2" stroke-dasharray="6 6" opacity=".55"/>
    </svg>`,
  book: () => `
    <svg viewBox="0 0 170 110" aria-hidden="true">
      <path d="M84 84c-16-13-36-16-58-9V23c23-6 42-2 58 11z" fill="#fafff4" stroke="${palette.blue}" stroke-width="4"/>
      <path d="M86 84c16-13 36-16 58-9V23c-23-6-42-2-58 11z" fill="#fafff4" stroke="${palette.blue}" stroke-width="4"/>
      <path d="M44 43h25M44 58h25M103 43h25M103 58h25" stroke="${palette.blue}" stroke-width="2" opacity=".45"/>
      <path d="M85 34v50" stroke="${palette.blue}" stroke-width="4"/>
    </svg>`,
  pencil: (c = palette.green) => `
    <svg viewBox="0 0 160 90" aria-hidden="true">
      <g transform="rotate(-28 80 45)">
        <rect x="30" y="32" width="86" height="24" rx="6" fill="${c}" stroke="#6d9a78" stroke-width="3"/>
        <path d="M116 32l26 12-26 12z" fill="${palette.yellowSoft}" stroke="#6d9a78" stroke-width="3"/>
        <path d="M138 42l4 2-4 2z" fill="${palette.ink}"/>
        <rect x="20" y="32" width="14" height="24" rx="4" fill="${palette.blueSoft}" stroke="#6d9a78" stroke-width="3"/>
      </g>
    </svg>`,
  magnifier: () => `
    <svg viewBox="0 0 140 120" aria-hidden="true">
      <circle cx="58" cy="50" r="30" fill="rgba(255,255,255,.55)" stroke="${palette.yellow}" stroke-width="8"/>
      <path d="M80 72l32 32" stroke="${palette.blue}" stroke-width="12" stroke-linecap="round"/>
      <circle cx="58" cy="50" r="20" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/>
    </svg>`,
  paperPlane: (c = palette.blue) => `
    <svg viewBox="0 0 150 110" aria-hidden="true">
      <path d="M14 54l120-38-36 78-25-31-29 23 12-39z" fill="${c}" stroke="${c}" stroke-width="3" opacity=".68" stroke-linejoin="round"/>
      <path d="M56 47l78-31-61 47" stroke="#fff" stroke-width="3" opacity=".5"/>
    </svg>`,
  ruler: (c = palette.yellow) => `
    <svg viewBox="0 0 170 90" aria-hidden="true">
      <g transform="rotate(-18 85 45)">
        <path d="M18 28h134v34H18z" fill="${c}" stroke="#d9aa37" stroke-width="3" opacity=".72"/>
        <path d="M35 28v14M52 28v9M69 28v14M86 28v9M103 28v14M120 28v9M137 28v14" stroke="#fff" stroke-width="3" opacity=".65"/>
      </g>
    </svg>`,
  clip: (c = palette.blue) => `
    <svg viewBox="0 0 100 120" aria-hidden="true">
      <path d="M35 78V34c0-15 26-15 26 0v50c0 24-38 24-38 0V35" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" opacity=".7"/>
    </svg>`,
  titleCard: (c = palette.blue, n = "1", heading = "", note = "") => `
    <svg viewBox="0 0 300 96" aria-hidden="true">
      <rect x="10" y="12" width="280" height="72" rx="14" fill="rgba(255,255,255,.72)" stroke="${c}" stroke-width="4"/>
      <circle cx="58" cy="48" r="28" fill="${c}" opacity=".24"/>
      <text x="47" y="59" font-size="42" font-weight="800" fill="${palette.ink}" font-family="Kaiti SC, STKaiti, serif">${n}</text>
      <text x="92" y="43" font-size="18" font-weight="800" fill="${palette.ink}" font-family="Kaiti SC, STKaiti, serif">${heading}</text>
      <path d="M92 54h152" stroke="${c}" stroke-width="3" stroke-dasharray="10 8" opacity=".65"/>
      <text x="92" y="72" font-size="10" fill="${palette.ink}" font-family="Kaiti SC, STKaiti, serif">${note}</text>
    </svg>`,
  mainHeading: () => `
    <svg viewBox="0 0 260 92" aria-hidden="true">
      <text x="42" y="52" font-size="44" font-weight="900" fill="${palette.ink}" font-family="Kaiti SC, STKaiti, serif">动态描绘</text>
      <path d="M38 64c48-13 98-13 156 0" stroke="${palette.yellow}" stroke-width="9" stroke-linecap="round" opacity=".9"/>
      <path d="M210 24l8-18M222 32l17-10M224 44h20" stroke="${palette.yellow}" stroke-width="5" stroke-linecap="round"/>
    </svg>`,
  bannerTitle: (c = palette.yellow) => `
    <svg viewBox="0 0 270 86" aria-hidden="true">
      <path d="M28 20h214l-18 23 18 23H28l18-23z" fill="${c}" opacity=".72"/>
      <path d="M64 44h142" stroke="#fff" stroke-width="4" opacity=".5"/>
    </svg>`,
};

const categories = [
  {
    title: "纸张底板",
    color: palette.blue,
    groups: [
      {
        title: "便签纸",
        children: [
          { id: "paper-blue", title: "蓝色系" },
          { id: "paper-yellow", title: "黄色系" },
          { id: "paper-green", title: "绿色系" },
        ],
      },
      {
        title: "纸张纹理",
        children: [
          { id: "paper-lined", title: "横线纸" },
          { id: "paper-grid", title: "方格纸" },
          { id: "paper-torn", title: "撕边纸" },
        ],
      },
    ],
  },
  {
    title: "装饰贴纸",
    color: palette.yellow,
    groups: [
      {
        title: "胶带标签",
        children: [
          { id: "deco-tape", title: "纸胶带" },
          { id: "deco-label", title: "圆角标签" },
          { id: "deco-dashed", title: "虚线标签" },
        ],
      },
      {
        title: "小图形",
        children: [
          { id: "deco-stars", title: "星星花朵" },
          { id: "deco-hearts", title: "爱心圆点" },
          { id: "deco-bubbles", title: "对话框" },
        ],
      },
    ],
  },
  {
    title: "学习工具",
    color: palette.green,
    groups: [
      {
        title: "文具",
        children: [
          { id: "tool-pen", title: "铅笔钢笔" },
          { id: "tool-ruler", title: "尺子回形针" },
          { id: "tool-bag", title: "收纳工具" },
        ],
      },
      {
        title: "学习图标",
        children: [
          { id: "tool-book", title: "书本本子" },
          { id: "tool-search", title: "放大镜" },
          { id: "tool-plane", title: "纸飞机" },
        ],
      },
    ],
  },
  {
    title: "标题组件",
    color: palette.blue,
    groups: [
      {
        title: "步骤标题",
        children: [
          { id: "title-number", title: "编号标题" },
          { id: "title-banner", title: "横幅标题" },
          { id: "title-card", title: "标题卡片" },
        ],
      },
      {
        title: "提示组件",
        children: [
          { id: "title-note", title: "提示便签" },
          { id: "title-under", title: "下划线" },
          { id: "title-mix", title: "组合标题" },
        ],
      },
    ],
  },
];

const materials = {
  "paper-blue": [
    item("蓝色横线便签", svg.linedPaper(palette.blue, "#f8fcff"), 170, 128),
    item("蓝色方格纸", svg.gridPaper(palette.blue, "#f8fcff"), 170, 128),
    item("蓝色边框卡", svg.borderCard(palette.blue, "#ffffff"), 190, 126),
    item("蓝色撕边纸", svg.tornPaper(palette.blue, "#eef7ff"), 170, 128),
  ],
  "paper-yellow": [
    item("奶黄横线便签", svg.linedPaper(palette.yellow, "#fffaf0"), 170, 128),
    item("奶黄方格纸", svg.gridPaper(palette.yellow, "#fff8dc"), 170, 128),
    item("奶黄边框卡", svg.borderCard(palette.yellow, "#fffaf0"), 190, 126),
    item("奶黄撕边纸", svg.tornPaper(palette.yellow, "#fff3c8"), 170, 128),
  ],
  "paper-green": [
    item("浅绿横线便签", svg.linedPaper(palette.green, "#fbfff7"), 170, 128),
    item("浅绿方格纸", svg.gridPaper(palette.green, "#f5fff0"), 170, 128),
    item("浅绿边框卡", svg.borderCard(palette.green, "#fbfff7"), 190, 126),
    item("浅绿撕边纸", svg.tornPaper(palette.green, "#e7f2e4"), 170, 128),
  ],
  "paper-lined": [
    item("蓝线纸", svg.linedPaper(palette.blue), 170, 128),
    item("黄线纸", svg.linedPaper(palette.yellow), 170, 128),
    item("绿线纸", svg.linedPaper(palette.green), 170, 128),
  ],
  "paper-grid": [
    item("蓝格纸", svg.gridPaper(palette.blue), 170, 128),
    item("黄格纸", svg.gridPaper(palette.yellow), 170, 128),
    item("绿格纸", svg.gridPaper(palette.green), 170, 128),
  ],
  "paper-torn": [
    item("蓝撕边纸", svg.tornPaper(palette.blue, "#eef7ff"), 170, 128),
    item("黄撕边纸", svg.tornPaper(palette.yellow), 170, 128),
    item("绿撕边纸", svg.tornPaper(palette.green, "#e7f2e4"), 170, 128),
  ],
  "deco-tape": [
    item("蓝色纸胶带", svg.tape(palette.blue), 150, 66),
    item("黄色纸胶带", svg.tape(palette.yellow), 150, 66),
    item("绿色纸胶带", svg.tape(palette.green), 150, 66),
  ],
  "deco-label": [
    item("黄色标签", svg.label(palette.yellow), 160, 74),
    item("蓝色标签", svg.label(palette.blue, "#f8fcff"), 160, 74),
    item("绿色标签", svg.label(palette.green, "#f5fff0"), 160, 74),
  ],
  "deco-dashed": [
    item("虚线边框", svg.borderCard(palette.blue), 190, 126),
    item("虚线提示", svg.borderCard(palette.yellow), 190, 126),
    item("虚线小卡", svg.borderCard(palette.green), 190, 126),
  ],
  "deco-stars": [
    item("黄色星星", svg.star(palette.yellow), 86, 86),
    item("蓝色星星", svg.star(palette.blue), 86, 86),
    item("小花贴纸", svg.flower(palette.blue), 90, 90),
    item("黄花贴纸", svg.flower(palette.yellow, palette.green), 90, 90),
  ],
  "deco-hearts": [
    item("绿色爱心", svg.heart(palette.green), 80, 80),
    item("蓝色爱心", svg.heart(palette.blue), 80, 80),
    item("黄色爱心", svg.heart(palette.yellow), 80, 80),
  ],
  "deco-bubbles": [
    item("蓝色对话框", svg.bubble(palette.blue), 170, 110),
    item("黄色对话框", svg.bubble(palette.yellow), 170, 110),
    item("绿色对话框", svg.bubble(palette.green), 170, 110),
  ],
  "tool-pen": [
    item("绿色铅笔", svg.pencil(palette.green), 150, 90),
    item("蓝色铅笔", svg.pencil(palette.blue), 150, 90),
    item("黄色铅笔", svg.pencil(palette.yellow), 150, 90),
  ],
  "tool-ruler": [
    item("黄色尺子", svg.ruler(palette.yellow), 170, 90),
    item("蓝色回形针", svg.clip(palette.blue), 82, 98),
    item("绿色回形针", svg.clip(palette.green), 82, 98),
  ],
  "tool-bag": [
    item("黄色标签袋", svg.label(palette.yellow), 160, 74),
    item("绿色收纳贴", svg.borderCard(palette.green), 180, 116),
    item("蓝色胶带组", svg.tape(palette.blue), 150, 66),
  ],
  "tool-book": [
    item("打开的书", svg.book(), 170, 110),
    item("蓝色本子", svg.linedPaper(palette.blue), 150, 116),
    item("绿色本子", svg.gridPaper(palette.green), 150, 116),
  ],
  "tool-search": [
    item("放大镜", svg.magnifier(), 116, 102),
    item("黄色观察框", svg.bubble(palette.yellow), 170, 110),
    item("蓝色标记卡", svg.borderCard(palette.blue), 180, 116),
  ],
  "tool-plane": [
    item("蓝色纸飞机", svg.paperPlane(palette.blue), 130, 100),
    item("黄色纸飞机", svg.paperPlane(palette.yellow), 130, 100),
    item("绿色纸飞机", svg.paperPlane(palette.green), 130, 100),
  ],
  "title-number": [
    item("步骤 1 标题", svg.titleCard(palette.blue, "1", "确定描述情境", "根据场景，选择动态人、物、景等情境。"), 300, 96),
    item("步骤 2 标题", svg.titleCard(palette.green, "2", "观察情境，选取动作", "观察情境，选取情境中最突出的 5-6 个动作。"), 300, 96),
    item("步骤 3 标题", svg.titleCard(palette.yellow, "3", "连用动词，清晰描绘", "选取的动作串连起来，并加上适当细节描述。"), 300, 96),
  ],
  "title-banner": [
    item("黄色横幅", svg.bannerTitle(palette.yellow), 240, 80),
    item("蓝色横幅", svg.bannerTitle(palette.blue), 240, 80),
    item("绿色横幅", svg.bannerTitle(palette.green), 240, 80),
  ],
  "title-card": [
    item("蓝色标题卡", svg.borderCard(palette.blue), 220, 140),
    item("绿色标题卡", svg.borderCard(palette.green), 220, 140),
    item("黄色标题卡", svg.borderCard(palette.yellow), 220, 140),
  ],
  "title-note": [
    item("提示便签", svg.tornPaper(palette.yellow), 180, 130),
    item("观察便签", svg.tornPaper(palette.green, "#e7f2e4"), 180, 130),
    item("重点便签", svg.tornPaper(palette.blue, "#eef7ff"), 180, 130),
  ],
  "title-under": [
    item("黄色下划线", svg.tape(palette.yellow), 180, 58),
    item("蓝色下划线", svg.tape(palette.blue), 180, 58),
    item("绿色下划线", svg.tape(palette.green), 180, 58),
  ],
  "title-mix": [
    item("组合标题 1", svg.titleCard(palette.blue, "1", "步骤标题", "用编号整理学习重点。"), 300, 96),
    item("组合标题 2", svg.bannerTitle(palette.yellow), 240, 80),
    item("组合标题 3", svg.bubble(palette.green), 170, 110),
  ],
};

const state = {
  activeCategory: "paper-blue",
  placed: [],
  selectedId: null,
  history: [],
};

const tree = document.querySelector("#categoryTree");
const title = document.querySelector("#categoryTitle");
const count = document.querySelector("#materialCount");
const grid = document.querySelector("#materialGrid");
const canvas = document.querySelector("#canvas");
const undoButton = document.querySelector("#undoButton");
const resetButton = document.querySelector("#resetButton");
const clearButton = document.querySelector("#clearButton");

function item(name, markup, width, height) {
  return {
    id: name.replace(/\s+/g, "-") + Math.random().toString(36).slice(2, 7),
    name,
    markup,
    width,
    height,
  };
}

function renderCategories() {
  tree.innerHTML = categories
    .map(
      (section) => `
      <section class="level-one">
        <div class="level-one-title">
          <span class="color-dot" style="background:${section.color}; box-shadow:0 0 0 4px ${section.color}2d"></span>
          ${section.title}
        </div>
        ${section.groups
          .map(
            (group) => `
          <div class="level-two">
            <div class="level-two-title">${group.title}</div>
            <div class="level-three-list">
              ${group.children
                .map(
                  (child) => `
                <button class="category-chip ${child.id === state.activeCategory ? "active" : ""}" type="button" data-category="${child.id}">
                  ${child.title}
                </button>`
                )
                .join("")}
            </div>
          </div>`
          )
          .join("")}
      </section>`
    )
    .join("");
}

function getCategoryLabel(id) {
  for (const section of categories) {
    for (const group of section.groups) {
      const found = group.children.find((child) => child.id === id);
      if (found) return `${section.title} / ${group.title} / ${found.title}`;
    }
  }
  return "素材";
}

function renderMaterials() {
  const list = materials[state.activeCategory] || [];
  title.textContent = getCategoryLabel(state.activeCategory);
  count.textContent = `${list.length} 个素材`;
  grid.innerHTML = list
    .map(
      (material, index) => `
      <article class="material-card" draggable="true" data-index="${index}" tabindex="0">
        <div class="material-preview">${material.markup}</div>
        <div class="material-name">${material.name}</div>
      </article>`
    )
    .join("");
}

function renderCanvas() {
  canvas.querySelectorAll(".placed-material").forEach((node) => node.remove());
  state.placed.forEach((placed) => {
    const node = document.createElement("div");
    node.className = `placed-material ${placed.id === state.selectedId ? "selected" : ""}`;
    node.dataset.id = placed.id;
    node.style.setProperty("--x", `${placed.x}px`);
    node.style.setProperty("--y", `${placed.y}px`);
    node.style.setProperty("--w", `${placed.width}px`);
    node.style.setProperty("--h", `${placed.height}px`);
    node.style.setProperty("--r", `${placed.rotate || 0}deg`);
    node.innerHTML = `${placed.markup}<button class="delete-button" type="button" aria-label="删除素材">×</button><span class="resize-handle" aria-hidden="true"></span>`;
    canvas.appendChild(node);
  });
}

function pushHistory() {
  state.history.push(JSON.stringify(state.placed));
  if (state.history.length > 40) state.history.shift();
}

function addMaterial(material, x, y, rotate = 0, skipHistory = false) {
  if (!skipHistory) pushHistory();
  const canvasRect = canvas.getBoundingClientRect();
  const width = material.width;
  const height = material.height;
  const safeX = clamp(x ?? canvasRect.width / 2 - width / 2, 58, canvasRect.width - width - 22);
  const safeY = clamp(y ?? 74 + state.placed.length * 26, 30, canvasRect.height - height - 24);
  const placed = {
    ...material,
    id: `placed-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    x: safeX,
    y: safeY,
    width,
    height,
    rotate,
  };
  state.placed.push(placed);
  state.selectedId = placed.id;
  renderCanvas();
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

function selectedItem() {
  return state.placed.find((item) => item.id === state.selectedId);
}

function setupEvents() {
  tree.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.activeCategory = button.dataset.category;
    renderCategories();
    renderMaterials();
  });

  grid.addEventListener("dragstart", (event) => {
    const card = event.target.closest(".material-card");
    if (!card) return;
    event.dataTransfer.setData("text/plain", card.dataset.index);
    event.dataTransfer.effectAllowed = "copy";
  });

  grid.addEventListener("click", (event) => {
    const card = event.target.closest(".material-card");
    if (!card) return;
    const material = materials[state.activeCategory][Number(card.dataset.index)];
    addMaterial(material);
  });

  grid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".material-card");
    if (!card) return;
    event.preventDefault();
    const material = materials[state.activeCategory][Number(card.dataset.index)];
    addMaterial(material);
  });

  canvas.addEventListener("dragover", (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  });

  canvas.addEventListener("drop", (event) => {
    event.preventDefault();
    const index = Number(event.dataTransfer.getData("text/plain"));
    const material = materials[state.activeCategory][index];
    if (!material) return;
    const rect = canvas.getBoundingClientRect();
    addMaterial(material, event.clientX - rect.left - material.width / 2, event.clientY - rect.top - material.height / 2);
  });

  canvas.addEventListener("pointerdown", handleCanvasPointerDown);

  canvas.addEventListener("click", (event) => {
    const deleteButton = event.target.closest(".delete-button");
    if (deleteButton) {
      const node = deleteButton.closest(".placed-material");
      pushHistory();
      state.placed = state.placed.filter((item) => item.id !== node.dataset.id);
      state.selectedId = null;
      renderCanvas();
      return;
    }

    const node = event.target.closest(".placed-material");
    state.selectedId = node ? node.dataset.id : null;
    renderCanvas();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.key === "Backspace" || event.key === "Delete") && state.selectedId) {
      event.preventDefault();
      pushHistory();
      state.placed = state.placed.filter((item) => item.id !== state.selectedId);
      state.selectedId = null;
      renderCanvas();
    }
  });

  undoButton.addEventListener("click", () => {
    const snapshot = state.history.pop();
    if (!snapshot) return;
    state.placed = JSON.parse(snapshot);
    state.selectedId = null;
    renderCanvas();
  });

  clearButton.addEventListener("click", () => {
    pushHistory();
    state.placed = [];
    state.selectedId = null;
    renderCanvas();
  });

  resetButton.addEventListener("click", resetExample);
}

function handleCanvasPointerDown(event) {
  const node = event.target.closest(".placed-material");
  if (!node) return;

  const isResize = event.target.classList.contains("resize-handle");
  const placed = state.placed.find((item) => item.id === node.dataset.id);
  if (!placed) return;

  event.preventDefault();
  state.selectedId = placed.id;
  pushHistory();
  renderCanvas();

  const startX = event.clientX;
  const startY = event.clientY;
  const original = { ...placed };
  const rect = canvas.getBoundingClientRect();

  const move = (moveEvent) => {
    const dx = moveEvent.clientX - startX;
    const dy = moveEvent.clientY - startY;
    const current = selectedItem();
    if (!current) return;

    if (isResize) {
      const ratio = original.height / original.width;
      const nextWidth = clamp(original.width + dx, 48, rect.width - original.x - 22);
      current.width = nextWidth;
      current.height = nextWidth * ratio;
    } else {
      current.x = clamp(original.x + dx, 50, rect.width - original.width - 18);
      current.y = clamp(original.y + dy, 22, rect.height - original.height - 18);
    }
    renderCanvas();
  };

  const up = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
  };

  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
}

function resetExample() {
  pushHistory();
  state.placed = [];
  const examples = [
    { material: item("主标题", svg.mainHeading(), 260, 92), x: 286, y: 34, rotate: -1 },
    { material: item("步骤一", svg.titleCard(palette.blue, "1", "确定描述情境", "根据场景，选择动态人、物、景等情境。"), 620, 198), x: 92, y: 132, rotate: 0 },
    { material: item("步骤二", svg.titleCard(palette.green, "2", "观察情境，选取动作", "观察情境，选取情境中最突出的 5-6 个动作。"), 620, 198), x: 92, y: 338, rotate: 0 },
    { material: item("步骤三", svg.titleCard(palette.yellow, "3", "连用动词，清晰描绘", "选取的动作串连起来，并加上适当细节描述。"), 620, 198), x: 92, y: 548, rotate: 0 },
    { material: item("书本", svg.book(), 118, 76), x: 594, y: 156, rotate: 5 },
    { material: item("铅笔", svg.pencil(palette.green), 108, 70), x: 618, y: 356, rotate: -13 },
    { material: item("放大镜", svg.magnifier(), 96, 82), x: 620, y: 570, rotate: -6 },
    { material: item("提示纸", svg.tornPaper(palette.yellow), 350, 112), x: 240, y: 690, rotate: 0 },
    { material: item("方格贴纸", svg.gridPaper(palette.blue), 138, 104), x: 116, y: 690, rotate: -7 },
  ];

  examples.forEach((example) => addMaterial(example.material, example.x, example.y, example.rotate, true));
  state.selectedId = null;
  renderCanvas();
}

renderCategories();
renderMaterials();
setupEvents();
resetExample();
