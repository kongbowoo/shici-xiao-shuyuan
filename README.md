# 诗词小书院

一个面向小学生的古诗词学习与自测网站。书库按一年级至六年级的上下册编排，共 12 册、114 篇。

**[打开诗词小书院](https://shici-xiao-shuyuan.adroithill2.chatgpt.site)** · **[浏览古诗书库](https://shici-xiao-shuyuan.adroithill2.chatgpt.site/#library)**

## 网站截图

### 首页

![诗词小书院首页，展示今日推荐《静夜思》、学诗和测验入口](docs/screenshots/home.webp)

### 古诗书库

![古诗书库按年级和上下册筛选，图中显示五年级下册](docs/screenshots/library.webp)

### 闯关测验

![闯关测验展示《静夜思》的诗句接龙、三个选项和提交按钮](docs/screenshots/quiz.webp)

## 学习与自测

- **找诗** · 按年级和上下册筛选，也可搜索诗题、作者或诗句。
- **读诗、背诗** · 学习原文、白话解读和词语小注，使用挖空模式练习背诵。两篇近现代课内诗词提供站内解读及外部阅读链接。
- **做测验** · 选择单篇练习，或按年级和册次随机抽题。提交后查看答案与解析，完成后查看成绩并回顾错题。
- **查记录** · 学习进度和最近 30 次测验记录保存在当前浏览器，换浏览器或设备时不会同步。

篇目编排参照[人民教育出版社统编语文配套篇目](https://www.pep.com.cn/xw/zt/cp/zxxbbgsc/xxsgsc112/202204/t20220406_1976041.html)，并补入《卜算子·咏梅》和《七律·长征》。教材修订可能调整篇目或册次，可对照手头课本使用。

## 本地运行

网站使用原生 HTML、CSS 和 JavaScript。克隆或下载仓库后，用浏览器打开根目录的 `index.html`。也可在仓库根目录运行：

```bash
python -m http.server 8000
```

随后访问 <http://localhost:8000>。

| 文件 | 用途 |
| --- | --- |
| `index.html` | 网站入口与首页 |
| `style.css` | 页面样式与响应式布局 |
| `curriculum.js` | 分册目录、诗词原文及解读 |
| `app.js` | 搜索、阅读、测验及学习记录 |
