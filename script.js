const projectItems = [
    {
        type: "交互设计",
        title: "智慧展厅导览系统",
        description: "把导视逻辑、屏幕界面与空间节点整合成统一体验，适合展示流程图、界面大图与落地场景。",
        tags: ["信息架构", "交互原型", "终端界面"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#0a0a0d", "#6d3df5", "#96ff8d"]
    },
    {
        type: "展览展示",
        title: "品牌主题展叙事空间",
        description: "用于展示展区策划、动线规划、装置视觉与多媒体内容联动，强调提案级别的大图冲击。",
        tags: ["空间叙事", "内容策展", "多媒体联动"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#0b0f12", "#00a6a6", "#d8fff5"]
    },
    {
        type: "裸眼 3D",
        title: "城市地标裸眼视觉秀",
        description: "突出透视关系、镜头脚本与屏体适配，适合承载分镜、关键帧和最终播片截图。",
        tags: ["三维场景", "镜头脚本", "屏幕适配"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#0b0812", "#7d34ff", "#bbffb7"]
    },
    {
        type: "产品动画",
        title: "科技产品开箱与爆炸演示",
        description: "围绕材质、结构与功能卖点进行动态表达，可以放置拆解动画、近景细节与动效节奏。",
        tags: ["产品卖点", "结构拆解", "材质渲染"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#090b10", "#4954ff", "#f5f7ff"]
    },
    {
        type: "企业宣传片",
        title: "制造企业品牌影像",
        description: "强调品牌调性、企业实力与生产流程的镜头组织，可拓展为完整项目专页。",
        tags: ["品牌叙事", "镜头语言", "节奏包装"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#090b0d", "#41c77d", "#d8ffee"]
    }
];

const industrialItems = [
    {
        type: "产品外观设计",
        title: "桌面设备外观提案",
        description: "保留正视、侧视与轮廓语言的大图空间。",
        tags: ["轮廓推敲", "材质分区"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#0a0a0d", "#6d3df5", "#f4f0ff"]
    },
    {
        type: "三维建模",
        title: "结构建模过程",
        description: "适合陈列线框、体块拆分与工艺接口说明。",
        tags: ["曲面建模", "结构搭接"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#0b1011", "#00a6a6", "#dcfffb"]
    },
    {
        type: "细节刻画",
        title: "按键与转角细节",
        description: "用近景图承接工艺、开模与材质说明。",
        tags: ["细节特写", "CMF"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#09090c", "#4462ff", "#ebf0ff"]
    },
    {
        type: "渲染表达",
        title: "场景化产品渲染",
        description: "可替换为产品在真实环境中的应用图。",
        tags: ["产品渲染", "场景搭建"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#0a0d0b", "#44c87f", "#e9fff2"]
    },
    {
        type: "方案推演",
        title: "多版本方案比较",
        description: "适合并列展示多个提案与设计差异。",
        tags: ["方案对比", "视觉策略"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#0b0911", "#8d47ff", "#f3eaff"]
    },
    {
        type: "工艺展示",
        title: "装配与接口说明",
        description: "留出用于展示爆炸图、连接位和装配逻辑的版面。",
        tags: ["工艺拆解", "接口示意"],
        imageUrl: "#",
        videoUrl: "#",
        theme: ["#081010", "#0ca4a4", "#e3ffff"]
    }
];

const productSeed = [
    ["便携音箱", "影音"],
    ["智能投影", "影音"],
    ["桌面风扇", "家居"],
    ["无线键盘", "办公"],
    ["氛围灯具", "家居"],
    ["咖啡器具", "生活"],
    ["蓝牙耳机", "影音"],
    ["显示支架", "办公"],
    ["香薰设备", "生活"],
    ["便携电源", "数码"]
];

const productItems = Array.from({ length: 50 }, (_, index) => {
    const [name, group] = productSeed[index % productSeed.length];
    const serial = String(index + 1).padStart(2, "0");
    const palette = [
        ["#0a0a0d", "#6d3df5", "#e8e0ff"],
        ["#090f11", "#00a7a7", "#dcfffb"],
        ["#0a0910", "#4954ff", "#eef1ff"],
        ["#0b0b0d", "#41c77d", "#e6fff0"],
        ["#0b0911", "#9a57ff", "#f5efff"]
    ][index % 5];

    return {
        code: `PRODUCT ${serial}`,
        title: `${name} ${serial}`,
        group,
        description: `用于展示 ${name} 的效果图、细节图与资料下载入口。`,
        downloadText: "网盘下载链接（待替换）",
        downloadUrl: "#",
        theme: palette
    };
});

function svgPlaceholder(title, subtitle, colors, layout) {
    const [dark, accent, light] = colors;
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900">
            <defs>
                <linearGradient id="bg" x1="0%" x2="100%" y1="0%" y2="100%">
                    <stop offset="0%" stop-color="${dark}" />
                    <stop offset="100%" stop-color="${accent}" />
                </linearGradient>
                <radialGradient id="halo" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stop-color="${light}" stop-opacity="0.55" />
                    <stop offset="100%" stop-color="${light}" stop-opacity="0" />
                </radialGradient>
            </defs>
            <rect width="1200" height="900" fill="url(#bg)" />
            <circle cx="${layout.circleX}" cy="${layout.circleY}" r="${layout.circleR}" fill="url(#halo)" />
            <rect x="${layout.panelX}" y="${layout.panelY}" width="${layout.panelW}" height="${layout.panelH}" rx="40" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" />
            <rect x="${layout.blockX}" y="${layout.blockY}" width="${layout.blockW}" height="${layout.blockH}" rx="28" fill="rgba(255,255,255,0.12)" />
            <path d="${layout.linePath}" fill="none" stroke="${light}" stroke-width="8" stroke-linecap="round" opacity="0.78" />
            <rect x="86" y="92" width="208" height="46" rx="23" fill="rgba(0,0,0,0.28)" stroke="rgba(255,255,255,0.14)" />
            <text x="114" y="123" fill="rgba(255,255,255,0.78)" font-family="'Inter','Microsoft YaHei',sans-serif" font-size="24" letter-spacing="6">${subtitle}</text>
            <text x="86" y="784" fill="#ffffff" font-family="'Instrument Serif','Songti SC',serif" font-size="90">${title}</text>
        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function portraitSvg() {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1200">
            <defs>
                <linearGradient id="portraitBg" x1="0%" x2="100%" y1="0%" y2="100%">
                    <stop offset="0%" stop-color="#09090c" />
                    <stop offset="55%" stop-color="#6d3df5" />
                    <stop offset="100%" stop-color="#0c1114" />
                </linearGradient>
                <radialGradient id="portraitGlow" cx="74%" cy="18%" r="38%">
                    <stop offset="0%" stop-color="#96ff8d" stop-opacity="0.8" />
                    <stop offset="100%" stop-color="#96ff8d" stop-opacity="0" />
                </radialGradient>
            </defs>
            <rect width="900" height="1200" fill="url(#portraitBg)" />
            <circle cx="676" cy="236" r="220" fill="url(#portraitGlow)" />
            <rect x="82" y="82" width="736" height="1036" rx="34" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
            <ellipse cx="450" cy="490" rx="150" ry="170" fill="rgba(255,255,255,0.14)" />
            <path d="M255 920C290 760 356 700 450 700C544 700 610 760 645 920" fill="rgba(255,255,255,0.12)" />
            <path d="M366 350C382 302 413 276 450 276C487 276 518 302 534 350C548 392 541 460 507 500C490 520 472 534 450 534C428 534 410 520 393 500C359 460 352 392 366 350Z" fill="rgba(255,255,255,0.22)" />
            <rect x="98" y="104" width="286" height="48" rx="24" fill="rgba(0,0,0,0.32)" stroke="rgba(255,255,255,0.16)" />
            <text x="126" y="136" fill="rgba(255,255,255,0.78)" font-family="'Inter','Microsoft YaHei',sans-serif" font-size="22" letter-spacing="6">PORTRAIT PLACEHOLDER</text>
            <text x="94" y="1070" fill="#ffffff" font-family="'Instrument Serif','Songti SC',serif" font-size="58">你的个人形象照</text>
        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function logoSvg() {
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 110">
            <defs>
                <linearGradient id="logoBg" x1="0%" x2="100%" y1="0%" y2="100%">
                    <stop offset="0%" stop-color="#6d3df5" />
                    <stop offset="100%" stop-color="#96ff8d" />
                </linearGradient>
            </defs>
            <rect width="360" height="110" rx="26" fill="rgba(255,255,255,0.02)" />
            <rect x="16" y="16" width="78" height="78" rx="22" fill="url(#logoBg)" />
            <path d="M45 72V38h12c13 0 22 7 22 17s-9 17-22 17H45Z" fill="#09090b" />
            <text x="114" y="50" fill="#f7f7f3" font-family="'Inter','Microsoft YaHei',sans-serif" font-size="16" letter-spacing="5">PERSONAL</text>
            <text x="114" y="80" fill="#f7f7f3" font-family="'Instrument Serif','Songti SC',serif" font-size="34">Logo</text>
        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function qrSvg() {
    const cells = [];
    for (let row = 0; row < 21; row += 1) {
        for (let col = 0; col < 21; col += 1) {
            const inCorner =
                (row < 7 && col < 7) ||
                (row < 7 && col > 13) ||
                (row > 13 && col < 7);
            const shouldFill = inCorner || ((row * 7 + col * 11) % 5 === 0) || ((row + col) % 7 === 0);
            if (shouldFill) {
                const color = (row + col) % 9 === 0 ? "#6d3df5" : "#111114";
                cells.push(`<rect x="${col * 32 + 40}" y="${row * 32 + 40}" width="24" height="24" rx="4" fill="${color}" />`);
            }
        }
    }

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 752 752">
            <rect width="752" height="752" rx="36" fill="#ffffff" />
            ${cells.join("")}
            <text x="376" y="708" text-anchor="middle" fill="#6d3df5" font-family="'Inter','Microsoft YaHei',sans-serif" font-size="28" letter-spacing="4">BILIBILI QR PLACEHOLDER</text>
        </svg>
    `;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function createLayout(index) {
    const variants = [
        {
            circleX: 920,
            circleY: 210,
            circleR: 220,
            panelX: 84,
            panelY: 168,
            panelW: 688,
            panelH: 420,
            blockX: 822,
            blockY: 452,
            blockW: 240,
            blockH: 260,
            linePath: "M820 204C920 246 1020 322 1080 444"
        },
        {
            circleX: 860,
            circleY: 660,
            circleR: 198,
            panelX: 84,
            panelY: 128,
            panelW: 530,
            panelH: 320,
            blockX: 654,
            blockY: 264,
            blockW: 400,
            blockH: 436,
            linePath: "M698 182C842 226 954 298 1066 420"
        },
        {
            circleX: 268,
            circleY: 202,
            circleR: 188,
            panelX: 198,
            panelY: 200,
            panelW: 742,
            panelH: 300,
            blockX: 114,
            blockY: 544,
            blockW: 298,
            blockH: 184,
            linePath: "M404 604C530 560 662 536 980 560"
        }
    ];

    return variants[index % variants.length];
}

function renderProjects() {
    const grid = document.getElementById("projectGrid");
    grid.innerHTML = projectItems
        .map((item, index) => {
            const image = svgPlaceholder(item.title, item.type, item.theme, createLayout(index));
            const order = String(index + 1).padStart(2, "0");
            return `
                <article class="project-card reveal">
                    <div class="project-visual">
                        <img src="${image}" alt="${item.title} 占位图">
                        <div class="media-overlay">
                            <span>Media Ready</span>
                            <div class="media-actions">
                                <a class="media-link" href="${item.imageUrl}" data-media-link="图片链接">图片链接</a>
                                <a class="media-link" href="${item.videoUrl}" data-media-link="视频链接">视频链接</a>
                            </div>
                        </div>
                    </div>
                    <div class="project-copy">
                        <div class="card-meta-row">
                            <span class="project-type">${item.type}</span>
                            <span class="card-order">Case ${order}</span>
                        </div>
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                        <div class="card-link-row">
                            <div class="project-tags">
                                ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
                            </div>
                        </div>
                    </div>
                </article>
            `;
        })
        .join("");

    bindMediaLinks();
}

function renderIndustrial() {
    const grid = document.getElementById("industrialGallery");
    grid.innerHTML = industrialItems
        .map((item, index) => {
            const image = svgPlaceholder(item.title, item.type, item.theme, createLayout(index + 1));
            const order = String(index + 1).padStart(2, "0");
            return `
                <article class="industrial-item reveal">
                    <div class="industrial-visual">
                        <img src="${image}" alt="${item.title} 占位图">
                        <div class="media-overlay">
                            <span>Media Ready</span>
                            <div class="media-actions">
                                <a class="media-link" href="${item.imageUrl}" data-media-link="图片链接">图片链接</a>
                                <a class="media-link" href="${item.videoUrl}" data-media-link="视频链接">视频链接</a>
                            </div>
                        </div>
                    </div>
                    <div class="industrial-copy">
                        <div class="card-meta-row">
                            <span class="industrial-type">${item.type}</span>
                            <span class="card-order">Work ${order}</span>
                        </div>
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                        <div class="card-link-row">
                            <div class="industrial-tags">
                                ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
                            </div>
                        </div>
                    </div>
                </article>
            `;
        })
        .join("");

    bindMediaLinks();
}

let activeFilter = "全部";

function filteredProducts() {
    const query = document.getElementById("productSearchInput").value.trim().toLowerCase();
    return productItems.filter((item) => {
        const matchGroup = activeFilter === "全部" || item.group === activeFilter;
        const matchQuery =
            !query ||
            item.title.toLowerCase().includes(query) ||
            item.group.toLowerCase().includes(query) ||
            item.description.toLowerCase().includes(query);
        return matchGroup && matchQuery;
    });
}

function renderProducts() {
    const grid = document.getElementById("productGrid");
    const count = document.getElementById("productCount");
    const items = filteredProducts();

    count.textContent = `当前显示 ${items.length} / ${productItems.length} 个产品`;

    grid.innerHTML = items
        .map((item, index) => {
            const image = svgPlaceholder(item.title, item.code, item.theme, createLayout(index + 2));
            return `
                <article class="product-card reveal">
                    <div class="product-visual">
                        <img src="${image}" alt="${item.title} 产品占位图">
                    </div>
                    <div class="product-copy">
                        <span class="product-code">${item.code}</span>
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                        <div class="hero-caption">
                            <span>${item.group}</span>
                            <a class="download-link" href="${item.downloadUrl}" data-download>${item.downloadText}</a>
                        </div>
                    </div>
                </article>
            `;
        })
        .join("");

    bindPlaceholderLinks();
    observeReveal();
}

function renderFilterChips() {
    const chips = document.getElementById("productFilterChips");
    const groups = ["全部", ...new Set(productItems.map((item) => item.group))];
    chips.innerHTML = groups
        .map(
            (group) => `
                <button
                    type="button"
                    class="filter-chip ${group === activeFilter ? "active" : ""}"
                    data-filter="${group}"
                >${group}</button>
            `
        )
        .join("");

    chips.querySelectorAll("[data-filter]").forEach((button) => {
        button.addEventListener("click", () => {
            activeFilter = button.dataset.filter;
            renderFilterChips();
            renderProducts();
        });
    });
}

function bindPlaceholderLinks() {
    document.querySelectorAll("[data-download]").forEach((link) => {
        link.addEventListener("click", (event) => {
            if (link.getAttribute("href") === "#") {
                event.preventDefault();
                window.alert("这里是网盘下载链接占位位点，请在 script.js 中替换成你的真实网盘地址。");
            }
        });
    });
}

function bindMediaLinks() {
    document.querySelectorAll("[data-media-link]").forEach((link) => {
        link.addEventListener("click", (event) => {
            if (link.getAttribute("href") === "#") {
                event.preventDefault();
                const label = link.dataset.mediaLink || "媒体链接";
                window.alert(`${label} 目前是占位位点，请在 script.js 中替换成你的真实地址。`);
            }
        });
    });
}

let revealObserver;

function observeReveal() {
    if (!revealObserver) {
        revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.16 }
        );
    }

    document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
        revealObserver.observe(element);
    });
}

function initImages() {
    document.getElementById("logoImage").src = logoSvg();
    document.getElementById("portraitImage").src = portraitSvg();
    document.getElementById("qrImage").src = qrSvg();
}

function initSearch() {
    const input = document.getElementById("productSearchInput");
    input.addEventListener("input", renderProducts);
}

function init() {
    initImages();
    renderProjects();
    renderIndustrial();
    renderFilterChips();
    renderProducts();
    initSearch();
    observeReveal();
}

init();
