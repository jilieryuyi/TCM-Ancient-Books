# TCM-Ancient-Books

中医药古籍原文，700 余部，已包装成 GitHub Pages + Jekyll 站点。

访问地址：<https://jilieryuyi.github.io/TCM-Ancient-Books/>

找书请扫站内二维码卡片（微信扫一扫 / 长按识别，备注：找书）。

## 结构

```
_config.yml          站点配置（url / baseurl / 默认布局）
_layouts/            default / home / book 三套布局
_includes/qr.html    扫码找书卡片（全站唯一模板）
assets/css/style.css 全站样式
assets/js/reader.js  全文阅读器（浏览器端 GBK → UTF-8 解码）
resources/wechat.png 二维码图片
index.md             首页（卡片目录 + 搜索）
catalog.md           总表（编号 / 书名 / 类目 / 大小）
about.md / 404.md    关于页与 404 页
NNN-书名.txt         古籍原文（GBK 编码，原样保留）
NNN-书名.md          站内详情页（书名 + 扫码卡片 + 阅读器）
```

## 本地预览

```bash
gem install jekyll jekyll-feed jekyll-sitemap
jekyll serve --baseurl ""
```

打开 <http://127.0.0.1:4000/> 即可。

## 改文案

二维码上的文字只存在于 `_includes/qr.html` 一处，改完重新构建即可全站生效。

## 说明

原文 TXT 保持 GBK 编码不动，站点用浏览器端解码显示，避免改动 167MB 原始文件。
