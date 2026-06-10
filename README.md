# TruthScope - 信息核查平台

TruthScope 是一个专注于事实核查和学术诚信的信息验证平台，致力于帮助公众辨别信息真伪，维护健康、可信的信息环境。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **数据库**: Prisma ORM + SQLite（开发）/ PostgreSQL（生产）
- **部署**: Vercel / Docker / 自有服务器

## 项目结构

```
truthscope/
├── prisma/
│   ├── schema.prisma      # 数据库模型定义
│   ├── seed.ts            # 种子数据
│   └── dev.db             # SQLite 开发数据库
├── src/
│   ├── app/               # Next.js App Router 页面
│   │   ├── page.tsx       # 首页（封面热点 + 最新核查 + 学术诚信）
│   │   ├── layout.tsx     # 根布局 + SEO 元数据
│   │   ├── sitemap.ts     # 站点地图（SEO）
│   │   ├── robots.txt     # 爬虫规则
│   │   ├── not-found.tsx  # 404 页面
│   │   ├── checks/        # 信息核查
│   │   │   ├── page.tsx   # 核查列表（搜索 + 分类筛选）
│   │   │   └── [id]/page.tsx  # 核查详情
│   │   ├── papers/        # 学术诚信
│   │   │   ├── page.tsx   # 论文核查列表
│   │   │   └── [id]/page.tsx  # 论文详情
│   │   ├── about/         # 关于我们
│   │   ├── contact/       # 联系我们
│   │   ├── login/         # 登录
│   │   ├── register/      # 注册
│   │   ├── forgot-password/  # 忘记密码
│   │   ├── submit/        # 提交线索
│   │   ├── terms/         # 使用条款
│   │   ├── privacy/       # 隐私政策
│   │   └── api/           # API 路由
│   │       ├── checks/    # 核查文章 API
│   │       └── claims/    # 线索提交 API
│   ├── components/
│   │   ├── layout/        # Header / Footer
│   │   └── ui/            # SearchBar
│   ├── lib/
│   │   └── db.ts          # Prisma 数据库连接
│   └── styles/
│       └── globals.css    # 全局样式 + Tailwind
├── .env.example           # 环境变量模板
├── .env.local             # 本地环境变量（不提交到 Git）
├── Dockerfile             # Docker 部署配置
├── vercel.json            # Vercel 部署配置
├── DEPLOY.md              # 部署指南
└── package.json
```

## 数据库模型

| 模型 | 说明 |
|------|------|
| `Check` | 核查文章（标题、说法、判定、背景、过程、结论、专家意见） |
| `Source` | 参考来源（关联 Check） |
| `Paper` | 论文学术核查 |
| `PaperSource` | 论文参考来源 |
| `Submission` | 用户提交的线索 |
| `User` | 用户（预留） |

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 初始化数据库

```bash
# 创建数据库表结构
npm run db:push

# 导入种子数据（6 篇核查文章 + 3 篇论文核查）
npm run db:seed
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000)

### 4. 数据库管理

```bash
npm run db:studio    # 打开 Prisma Studio 可视化编辑数据
npm run db:reset     # 重置数据库（谨慎使用）
```

## 部署到互联网

### 方案一：Vercel（推荐）

1. 推送代码到 GitHub
2. 在 [vercel.com](https://vercel.com) 导入项目
3. 添加环境变量：
   - `DATABASE_URL`（Vercel Postgres 或 Supabase 连接字符串）
   - `NEXT_PUBLIC_APP_URL`（如 `https://truthscope.cn`）
4. 点击 Deploy，自动配置 CDN + SSL

```bash
# 或使用 CLI
npx vercel deploy
```

### 方案二：Docker 部署

```bash
docker build -t truthscope .
docker run -p 3000:3000 --env-file .env truthscope
```

### 方案三：自有服务器

```bash
npm run build
pm2 start npm --name "truthscope" -- start
```

配合 Nginx 反向代理 + SSL 证书（Let's Encrypt）

## 切换到生产数据库（PostgreSQL）

开发环境使用 SQLite，生产环境建议切换到 PostgreSQL：

1. 修改 `prisma/schema.prisma`：
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

2. 设置环境变量：
```bash
DATABASE_URL="postgresql://user:password@host:5432/truthscope"
```

3. 重新初始化：
```bash
npm run db:push
npm run db:seed
```

## 环境变量

| 变量 | 说明 | 示例 |
|------|------|------|
| `DATABASE_URL` | 数据库连接字符串 | `file:./dev.db` / `postgresql://...` |
| `NEXT_PUBLIC_APP_URL` | 网站公网地址 | `https://truthscope.cn` |

## 页面路由

| 路径 | 说明 |
|------|------|
| `/` | 首页 |
| `/checks` | 信息核查列表 |
| `/checks/[slug]` | 核查详情 |
| `/papers` | 学术诚信列表 |
| `/papers/[slug]` | 论文详情 |
| `/about` | 关于我们 |
| `/contact` | 联系我们 |
| `/submit` | 提交线索 |
| `/login` | 登录 |
| `/register` | 注册 |
| `/terms` | 使用条款 |
| `/privacy` | 隐私政策 |

## API 端点

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/checks` | 获取核查列表（支持 `q`、`category`、`page` 参数） |
| POST | `/api/checks` | 创建核查文章 |
| GET | `/api/claims?id=` | 查询提交状态 |
| POST | `/api/claims` | 提交线索 |

## 许可

MIT