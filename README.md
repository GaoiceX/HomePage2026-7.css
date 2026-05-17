# 🪟 Win 7 Aero Desktop — 个人主页模板

一个基于 **7.css** 框架构建的 Windows 7 Aero 风格个人主页。带有毛玻璃窗口、动态天气壁纸、Win 7 登录界面动画、中英文国际化等功能。

![Preview](./demo.jpeg)

---

## 📦 快速开始

### 1. 部署到静态服务器

将整个 `new/` 文件夹上传到任意静态托管服务即可使用：

- **GitHub Pages**
- **Vercel / Netlify**
- **Nginx / Apache**
- **腾讯云静态网站托管**

### 2. 直接本地打开

用浏览器打开 `index.html` 即可预览（天气功能需要网络）。

---

## 🔧 自定义指南

### ✏️ 修改个人信息

打开 [`index.html`](index.html)：

#### 修改名字和简介

搜索以下位置进行修改：

| 位置 | 标签 | 说明 |
|------|------|------|
| 登录界面用户名 | `.login-username` | 头像下方的用户名 |
| 登录界面系统版本 | `.login-edition` | 底部系统名称 |
| 关于我 - 名字 | `.about-name` | 窗口中的名字 |
| 关于我 - 简介 | `.about-meta` | 专业/身份描述 |
| 关于我 - 引言 | `.about-quote` | 个人签名 |

#### 替换头像图片

登录头像（第 21 行附近）：
```html
<img src="acc-frame.8481679a.webp" class="login-avatar-img" alt="avatar" onerror="this.style.display='none'">
```
将 `src` 替换为你自己的图片路径，并调整 `login-avatar-img` 的 `width` / `height` 比例来缩放头像（在 [`style.css`](style.css:1055) 中）。

关于我头像（第 120 行附近）：
```html
<img src="acc-frame.8481679a.webp" alt="Gaoice" class="about-avatar" onerror="this.style.display='none'">
```

> 💡 建议头像尺寸：160×160 像素以上，正方形裁剪。

#### 修改联系信息

在 [`index.html`](index.html) 的 "联系我" 窗口中：
- 邮箱：修改 `mailto:1817165707@qq.com`
- Bilibili / Twitter：修改链接地址和显示名

### 🌤️ 配置天气 API

天气数据使用 **和风天气 DevAPI**。如需修改：

在 [`script.js`](script.js:403) 中找到：
```javascript
const QWEATHER_KEY = 'ff137709d1ee474eb72bea73732a2231';
const QWEATHER_HOST = 'https://mr6heyp4g9.re.qweatherapi.com';
```

替换为你的 API Key 和 Host。

### 🖼️ 更换背景图片

背景图片存放在 [`bg/`](bg/) 目录下（目前均为蓝色 SVG 占位图，请自行替换）：

| 文件 | 时段 | 建议尺寸 |
|------|------|----------|
| `morning.jpg` | 清晨 (4:00-7:59) | 1920×1080+ |
| `day.jpg` | 白天 (8:00-17:59) | 1920×1080+ |
| `sunset.png` | 黄昏 (18:00-19:59) | 1920×1080+ |
| `night.jpg` | 夜间 (20:00-3:59) | 1920×1080+ |
| `rainy.jpg` | 雨天自动切换 | 1920×1080+ |
| `default-bg.svg` | 加载失败时的备用背景 | SVG 矢量 |

在 [`script.js`](script.js:589) 中修改时间段的名称和归属信息：
```javascript
var bgTimeSlots = [
  { id: 'morning', file: 'morning.jpg', hours: [4,5,6,7], name: '你的标题', artist: '画师名' },
  // ...
];
```

### 🌐 修改语言翻译

中英文翻译表在 [`script.js`](script.js:9) 的 `i18nMap` 对象中。添加或修改条目：
```javascript
const i18nMap = {
  'your.key': { zh: '中文', en: 'English' },
  // ...
};
```

在 HTML 中使用 `data-i18n="your.key"` 属性即可自动翻译。

### 🚪 跳过登录界面

在 [`index.html`](index.html:9) 中：
```html
<meta name="skip-login" content="0">  <!-- 0=显示登录，1=跳过 -->
```
改为 `content="1"` 即可直接进入桌面。

---

## 📂 项目文件结构

```
new/
├── index.html           ← 主页面（修改内容的主要文件）
├── style.css            ← 全部样式
├── script.js            ← 全部逻辑（天气、窗口、语言、登录）
├── 7.css                ← Windows 7 UI 框架
├── acc-frame.8481679a.webp  ← 头像框素材
├── bg/                  ← 背景图片目录
└── README.md            ← 本文件
```

---

## 📜 开源许可

本项目是一个开源的个人主页模板，你可以自由使用、修改和分享。

### 建议使用的许可证：MIT License

```
MIT License

Copyright (c) 2026 Gaoice

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### 依赖的开源项目

- **[7.css](https://github.com/khang-nd/7.css)** — Windows 7 UI 框架（MIT License）
- **[和风天气](https://www.qweather.com/)** — 天气数据 API（需自行注册 Key）

### 上传 GitHub 的注意事项

1. **敏感信息**：`script.js` 中的 QWeather API Key 如果不想公开，可以移到后端或环境变量中
2. **建议添加 `.gitignore`**：
   ```
   # 可选的本地配置文件
   .vscode/
   node_modules/
   ```

---

## 💡 小技巧

- **调试用跳过登录**：F12 打开控制台，粘贴 `document.getElementById('desktop').style.display='';document.getElementById('taskbar').style.display='';document.getElementById('loginScreen').style.display='none';`
- **窗口拖拽**：点击标题栏可拖拽窗口
- **右下角拖拽缩放**：每个窗口右下角可拖拽调整大小
- **背景切换**：任务栏中央的"自动"/"手动"按钮可切换背景模式
- **语言切换**：任务栏右侧的"中/EN"按钮切换中英文

---

*Made with ❤️ by Gaoice & Deepseek V4 Pro*
