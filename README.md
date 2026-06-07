# Signal Garden Lab

原创云作业展示项目：设计稿 → MCP 风格转换 → 部署说明 → 自动化测试报告。

## 本地运行

```bash
npm ci
npm run dev
```

## 构建与测试

```bash
npm run build
npm test
```

## 文档

- PRD: `docs/PRD.md`
- 原创设计稿: `docs/design-draft.html`
- MCP 风格转换记录: `docs/mcp-style-transform.json`
- 测试报告入口: `public/test-report.html`

## AWS EC2 说明

注册 AWS 学习账户需要本人邮箱、手机号、付款方式、验证码与实名/风控验证；该步骤不能由自动化代理代替完成。账号准备好后，可将 `dist/` 上传到 EC2 + Nginx，或通过 GitHub Actions 配置 SSH 部署。
