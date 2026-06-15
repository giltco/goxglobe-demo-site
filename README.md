# GoxGlobe Demo Site

GoxGlobe 吉鸥出海｜企业全球拓展服务与共创工作室 — 纯静态多页企业服务站点。

## 项目说明

本 demo 站点面向正在推进全球拓展的企业，承接从《出海战略》与 GoxEDGE 演化而来的企业服务逻辑：帮助管理层从当前卡点选择服务路径，并通过 GoxGlobe 官方渠道预约出海咨询。

## 定位说明

### GoxGlobe（本站点）

- 企业全球拓展服务站点
- 战略诊断、路径共创、组织承接、阶段复盘
- 管理层工作坊与企业读书会等交付形式
- 把方法体系带进企业现场

### GoxEDGE（goxedge.com）

- 《出海战略》图书配套站与读者资源站
- 模型说明与章节导读
- 负责把读者带进方法体系

## 服务架构

### 主服务路径

- 出海战略诊断
- 市场进入路径共创
- 本地化经营与组织承接
- 阶段复盘与跨市场复制

### 交付形式

- 企业读书会
- 管理层工作坊
- 专题共创会
- 90 分钟诊断
- 半天管理层讨论
- 1 天路径工作坊
- 2–4 周专题支持

企业读书会与管理层工作坊作为交付形式与管理层共识入口，不与四类主服务路径并列。

## 文件结构

```
index.html
services/index.html
services/readiness/index.html
services/market-entry/index.html
services/localization/index.html
services/brand-marketing/index.html
services/review/index.html
method/index.html
resources/index.html
about/index.html
contact/index.html
privacy/index.html
terms/index.html
assets/css/styles.css
assets/js/main.js
assets/img/brand/
assets/img/qrcode/
```

## 本地预览

在项目根目录运行：

```bash
python -m http.server 8000
```

然后在浏览器访问 `http://localhost:8000/`。也可以直接用浏览器打开各页面的 `index.html`（建议使用本地服务器以确保嵌套路径一致）。

## 技术说明

- 纯 HTML / CSS / JavaScript
- 无框架、无包管理器、无 CDN、无外部字体文件
- 企业咨询风格视觉系统：海军蓝战略底色 + GoxGlobe 橙色行动强调

## 官方联系方式

- 出海咨询：400-600-2950
- 联系邮箱：info@goxglobe.com
- 地址：陕西省西安市雁塔区沣东路100号综合楼4楼408室

## 品牌与二维码资源

### 品牌图标

- `assets/img/brand/goxglobe-icon.png`

Logo icon 应为透明 PNG，建议 512 × 512px。站点 header 与 favicon 均引用此文件。请勿使用截图作为生产 logo 资源。

### 二维码

- `assets/img/qrcode/goxglobe-follow-qrcode.png`（关注我们）
- `assets/img/qrcode/goxglobe-contact-qrcode.png`（联系我们）

QR 码图片应为 PNG，建议至少 800 × 800px。联系页通过 JS 检测图片是否存在；若文件缺失，将显示占位说明。请勿生成虚假 QR 图片。
