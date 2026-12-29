# MacInTokyo

日本东京真实住宅环境独立 IP · Apple Mac mini M4 实体真机租赁官网（米白色科技时尚编辑风 · 中 / 英 / 日三语）。

## 本地开发与构建

```bash
npm install
npm run dev
npm run build
```

## 修改联系方式与二维码

编辑 [`src/config/siteConfig.ts`](./src/config/siteConfig.ts) 中的 `contact` 字段（微信号、二维码图片路径、联系邮箱、客服时段与付款说明），推送到 `main` 分支后即自动重新构建上线。

## GitHub Pages 自动部署

本仓库内置 `.github/workflows/deploy.yml`：
1. 在 GitHub 仓库打开 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
2. 每次推送到 `main` 分支后约 30–60 秒自动部署至 `https://ivan-hxh.github.io/macintokyo-web/`。
3. 后续接入 Cloudflare 自定义域名时，使用默认根路径构建（`npm run build`，无需设置 `VITE_BASE_PATH`）即可直接部署。
