# ESG 治理商城 / ESG Governance Mall

绿色可持续主题的电商原型网站，基于 Next.js 14 (App Router) + TypeScript + Tailwind CSS。参考 DOMI 绿然风格，支持中英文切换，购物车、收藏、模拟登录与订单均使用前端 localStorage，无后端。

## 技术栈

- **Next.js 14**（App Router）
- **TypeScript**
- **Tailwind CSS**
- **包管理**：pnpm

## 环境要求

- Node.js 18+
- pnpm（推荐）

## 环境变量（可选）

如需 SSO 等与平台联调，可复制项目根目录的 `.env.example` 为 `.env`，并填写：

- `ESG_PLATFORM_URL` — 平台地址（商城 SSO 校验时请求 `/api/sso/verify`）

仅本地跑前端、不接 SSO 时可不配置。

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000)，将自动跳转到中文首页 `/zh`。

## 其他脚本

```bash
# 构建生产版本
pnpm build

# 启动生产服务器（需先执行 pnpm build）
pnpm start

# 代码检查
pnpm lint
```

## 目录结构（概要）

- `app/[locale]/` — 按语言区分的页面（zh / en）
- `app/[locale]/category` — 商品列表（筛选、排序）
- `app/[locale]/product/[id]` — 商品详情
- `app/[locale]/cart` — 购物车
- `app/[locale]/checkout` — 结账
- `app/[locale]/order-success` — 订单提交成功
- `app/[locale]/about`、`contact` — 关于我们、联系方式
- `app/[locale]/login`、`account`、`account/favorites` — 登录、个人中心、收藏
- `components/` — 公共组件（Header、Footer、ProductCard 等）
- `lib/` — 工具与数据（商品数据、购物车、订单、收藏、i18n）
- `messages/` — 中英文文案（zh.json、en.json）

## 功能说明

- **多语言**：默认中文，顶部可切换至英文（EN / 中文）
- **商品**：约 15 个静态商品，ESG/绿色主题，图片为占位图
- **列表页**：按类别、价格区间、尺寸、关键字筛选；支持推荐/价格排序
- **购物车**：加入购物车、修改数量、删除，数据存 localStorage
- **结账**：填写收货信息后提交，仅生成本地订单并跳转成功页，无真实支付
- **登录**：任意账号密码即可“登录成功”，状态存 localStorage
- **个人中心**：展示当前用户与本地订单记录
- **收藏**：商品可加入收藏，收藏列表页展示，数据存 localStorage

## 部署

代码可推送到 GitHub 供团队查看。部署到 Vercel 时连接仓库即可一键部署，无需后端配置。

## 许可证

Private / 内部使用
