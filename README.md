# Portfolio

Leony 的个人作品集静态网站，展示个人介绍、项目经历、图片、演示视频与联系方式。

## 目录结构

```text
portfolio-site/
├── index.html
├── projects/
│   ├── card-battle.html
│   ├── culture-app.html
│   ├── foclock.html
│   └── vr-cage.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── home/                     首页
│   │   ├── images/               首屏背景照片与备用插图
│   │   └── documents/            简历（页面未链接）
│   ├── shared/
│   │   └── images/               站点图标、签名、备用标志和通用占位图
│   └── projects/
│       ├── card-battle/          不烬灯火 EVERFLAME
│       │   ├── images/
│       │   └── videos/
│       ├── culture-app/          不朽之容：子开
│       │   └── images/
│       ├── foclock/              FocLock 集钟
│       │   └── images/
│       └── vr-cage/              VR Cage
│           └── images/
└── README.md
```

## 本地预览

直接双击 `index.html`，或在浏览器中打开该文件即可预览。项目没有使用数据库、后台或构建工具。

也可以使用任意静态服务器预览，例如：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000`。

## 素材管理

- 先按归属选择 `home`、`shared` 或 `projects/<项目名>`，再按需创建 `images`、`videos`、`documents`。项目目录与详情页文件名去掉 `.html` 后一致。首页引用项目素材时直接使用项目目录中的文件。
- 文件名用小写英文和短横线，单个文件按用途命名，如 `hero-western-sichuan.webp`、`gameplay-demo.mp4`。轮播图按“板块-两位序号-内容”命名，如 `lofi-02-screen-flows.png`。
- 子开的图片前缀依次为 `fieldwork`（田野调查）、`concept`（概念设计）、`lofi`（低保真原型）、`interactive`（可交互原型）、`architecture`（程序架构）。
- 首页引用从 `assets/` 开始，详情页从 `../assets/` 开始。轮播顺序由 HTML 中的排列决定。新增或改名时同步更新图片的 `src` 与放大链接的 `href`，视频也要同步更新播放源和备用链接。

## 部署建议

该项目是纯静态网站，可以直接部署到 GitHub Pages、Vercel、Netlify 或任意静态托管服务。部署时将整个目录作为站点根目录即可。
