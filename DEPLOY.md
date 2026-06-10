# TruthScope 部署指南

## 1. 数据库设置

### 选项 A：Vercel Postgres（推荐）
1. 在 Vercel 控制台创建 Postgres 数据库
2. 复制 `DATABASE_URL` 到环境变量
3. 运行 `npx prisma db push` 创建表结构
4. 运行 `npm run db:seed` 导入种子数据

### 选项 B：自建 PostgreSQL
```bash
# 安装 PostgreSQL 后创建数据库
createdb truthscope

# 设置环境变量
echo "DATABASE_URL=postgresql://user:password@host:5432/truthscope" > .env.local

# 初始化数据库
npm run db:push
npm run db:seed
```

### 选项 C：Supabase（免费）
1. 在 supabase.com 创建项目
2. 复制连接字符串到 `DATABASE_URL`
3. 运行 `npm run db:push && npm run db:seed`

## 2. 本地开发
```bash
npm install
cp .env.example .env.local
# 编辑 .env.local 设置 DATABASE_URL
npm run db:push
npm run db:seed
npm run dev
```

## 3. 部署到 Vercel（推荐）
1. 推送代码到 GitHub
2. 在 vercel.com 导入项目
3. 在 Vercel 控制台：
   - 添加环境变量 `DATABASE_URL`
   - 添加 `NEXT_PUBLIC_APP_URL`（如 https://truthscope.cn）
4. 点击 Deploy

## 4. 部署到自有服务器
```bash
# 构建
npm run build

# 使用 PM2 运行
pm2 start npm --name "truthscope" -- start

# 或使用 Docker
docker build -t truthscope .
docker run -p 3000:3000 --env-file .env truthscope
```

## 5. 域名绑定
1. 在域名服务商处添加 DNS 记录
2. Vercel：项目设置 → Domains → 添加域名
3. 自有服务器：配置 Nginx 反向代理 + SSL 证书

## 常用命令
- `npm run dev` - 本地开发
- `npm run build` - 生产构建
- `npm run db:push` - 同步数据库结构
- `npm run db:seed` - 导入种子数据
- `npm run db:studio` - 打开数据库管理界面
- `npm run db:reset` - 重置数据库（谨慎使用）
```