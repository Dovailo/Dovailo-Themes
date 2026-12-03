# Dovailo Themes

Official theme repository, starter templates, validation/packaging tools, and plugin SDK documentation for [Dovailo](https://github.com/Dovailo/Dovailo) (3B Host SDK + Dynamic ESM Theme System v1).

[开发指南 (THEME-DEVELOPMENT.md)](./docs/THEME-DEVELOPMENT.md)

---

## ✨ 主题一览 / Themes

| 主题 ID | 名称 | 版本 | 说明 | 覆盖能力 |
| :--- | :--- | :--- | :--- | :--- |
| `atelier` | [Atelier · 纸墨工坊](./themes/atelier) | `1.0.2` | 原创纸墨工坊美学主题：全局画布与四级深/浅阶梯色板随系统主题色柔和联动、统一 1.75px 圆角线性 AtelierIcon 全站图标同步、Web 与移动端统一头像翻转多选、圆润卡片式列表、撰信窗多发件人切换；移动端彻底移除侧栏，整合为顶部滑动分段子标签、34px 圆形顶栏操作区、浮岛陶瓷底栏、底部抽屉多邮箱切换与移动端卡片化用户/权限管理 | CSS 变量、完整样式表、`aside` / `mobile-subnav` / `mobile-tabbar` / `user-mobile-*` / `role-mobile-*` 视图槽位、`header-extra` 挂件、全站图标同步 |
| `wise` | [Wise UI](./themes/wise) | `1.3.3` | 灵感源自 Wise 与 iOS 的极简高对比度界面：零阴影纯色画布、随强调色和谐调制的浅/深色表面、全胶囊按钮、Inter 字体、全套 WiseIcon 线性图标、3 条目手机端底栏、原版移动端用户列表与权限控制、Wise 图片查看器与 iOS 弹性动效 | CSS 变量、完整样式表、`mobile-tabbar` / `mobile-subnav` / `user-mobile-*` / `role-mobile-*` 视图槽位、全套 WiseIcon 同步 |
| `nordic-emerald` | [Nordic Emerald](./themes/nordic-emerald) | `1.0.0` | 清新北欧翡翠绿官方示例主题，支持浅/深双色模式与动态顶栏/登录挂件 | CSS 变量、样式表、ESM Widgets (`header-extra`, `login-extra`) |

---

## 🚀 如何使用主题 / Quick Start

Dovailo 主题包统一使用 **`.dtp`（Dovailo Theme Package）** 后缀（底层为标准 ZIP 容器）。

1. 从本仓库 [Releases](https://github.com/Dovailo/Dovailo-Themes/releases) 下载对应主题的 `.dtp` 主题包，或本地克隆本仓库运行：
   ```bash
   npm run build
   ```
   打包产物将生成在 `dist/<theme-id>-v<version>.dtp`。
2. 使用管理员账号登录你的 Dovailo 实例，进入 **系统设置 → 个性化设置 → 自定义主题包**。
3. 上传 `.dtp` 主题包，点击 **本地试看** 确认效果无误后，点击 **设为全站默认**（也可开启“允许用户自选主题”供所有用户自由切换）。

> 如自定义主题导致界面异常，可随时访问 `https://你的域名/_safe-theme` 或 `https://你的域名/?safe_theme=1` 进入安全模式一键恢复。

---

## 🛠️ 开发与贡献新主题 / Contributing a Theme

1. 在 `themes/` 目录下新建以主题 ID 命名的文件夹（如 `themes/my-theme/`），放入 `theme.json` 及所需资源文件（详见 [主题开发指南](./docs/THEME-DEVELOPMENT.md)）。
2. 运行本地校验与打包（零外部依赖，需要 Node.js >= 18）：
   ```bash
   # 校验全部主题清单、文件白名单与引用完整性
   npm run validate

   # 打包全部主题为可直接上传的 .dtp 到 dist/
   npm run build

   # 仅打包单个主题
   node scripts/build-themes.mjs nordic-emerald
   ```
3. 在自己的 Dovailo 实例后台上传 `dist/` 下的 `.dtp` 实测浅色/深色模式及移动端显示效果。
4. 提交 Pull Request 并在上方主题一览表中补充你的主题信息。

---

## 📁 仓库结构 / Repository Structure

```text
dovailo-themes/
├── docs/
│   └── THEME-DEVELOPMENT.md   # .dtp 封装规范、3B 主题协议与宿主 SDK 文档
├── scripts/
│   ├── validate-themes.mjs    # 主题包规范与安全校验脚本
│   └── build-themes.mjs       # 零依赖 .dtp 打包脚本
├── themes/
│   ├── atelier/               # Atelier · 纸墨工坊主题
│   ├── wise/                  # Wise UI 主题
│   └── nordic-emerald/        # 官方示例主题
└── .github/workflows/
    └── theme-ci.yml           # PR 自动校验与 Tag 自动发布 .dtp Release
```

## 📄 License

[MIT](./LICENSE)
