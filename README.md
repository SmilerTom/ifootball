# i足球官网

i足球的独立静态官网，包含产品首页、技术支持、隐私政策、服务条款和账号删除说明。

## 本地开发

```bash
npm install
npm run dev
```

本地默认地址为 http://localhost:4321。未配置 App Store 链接时，下载按钮显示“即将上线”；配置后，首屏显示 Apple 官方 App Store 徽章。

## 验证

```bash
npm run verify
```

该命令执行 Astro 静态检查、Vitest 测试和 Playwright 浏览器测试。Playwright 使用本机 Google Chrome 稳定版。

## 生产环境变量

生产构建必须由部署环境提供以下值：

- `PUBLIC_SITE_ORIGIN`：发行方控制的 HTTPS 网站根地址。
- `PUBLIC_BASE_PATH`：项目站点的路径前缀；GitHub Pages 仓库站点使用 `/ifootball`，域名根路径部署时可不设置。
- `PUBLIC_SUPPORT_EMAIL`：已验证可收信的客服邮箱。
- `PUBLIC_PUBLISHER_NAME`：App Store 和法律页面使用的发行主体全称。
- `PUBLIC_LEGAL_APPROVAL_ID`：发行方用于确认隐私政策和服务条款已经审核的内部记录标识。
- `PUBLIC_APP_STORE_URL`：App 上架后提供的完整 HTTPS App Store 地址；未上架时可不设置。

生产变量就绪后执行：

```bash
npm run verify:production
```

命令会生成 `dist` 并检查所有上架 URL、图片和禁止出现在正式产物中的测试内容。

## App Store Connect 地址

- Marketing URL：网站根地址
- Support URL：`/support`
- Privacy Policy URL：`/privacy`
- User Privacy Choices URL：`/account-deletion`

部署 `dist` 到支持 HTTPS 和静态文件的 CDN。发布后必须再次检查以上 URL 均无需登录即可访问。

## GitHub Pages

生产产物发布到 `SmilerTom/ifootball` 的 `gh-pages` 分支后，网站地址为 `https://smilertom.github.io/ifootball/`。发布前必须执行静态检查、单元测试、生产构建和产物检查。
