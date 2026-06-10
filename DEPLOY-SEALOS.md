# TruthScope Sealos 部署指南

## 前置准备

### 1. 注册 Sealos 账号

1. 访问 [os.sealos.io](https://os.sealos.io)
2. 注册并登录账号
3. 进入控制台后，你会获得一个 `*.sealos.run` 的默认域名

### 2. 准备代码仓库

将项目推送到 GitHub/GitLab（Sealos 支持从 Git 仓库直接部署）：

```bash
cd "D:\VS code\Microsoft VS Code\truthscope"

# 初始化 Git（如果还没有）
git init
git add .
git commit -m "Initial commit"

# 推送到 GitHub（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/truthscope.git
git push -u origin main
```

---

## 第一步：在 Sealos 创建数据库

Sealos 提供 PostgreSQL 数据库服务，我们用它替代 SQLite。

1. 登录 Sealos 控制台
2. 点击左侧 **数据库** → **创建数据库**
3. 选择 **PostgreSQL**
4. 配置：
   - 数据库名称：`truthscope-db`
   - 用户名：`truthscope`
   - 密码：设置一个强密码（记下来）
   - 资源：最低配置即可（256MB 内存 + 1GB 存储）
5. 点击 **部署**

部署完成后，复制数据库连接信息，格式类似：
```
postgresql://truthscope:密码@数据库IP:5432/truthscope
```

---

## 第二步：部署应用

### 方式一：从 Git 仓库部署（推荐）

1. 在 Sealos 控制台点击 **应用管理** → **创建应用**
2. 选择 **从镜像/代码部署**
3. 填写配置：

| 配置项 | 值 |
|--------|-----|
| 应用名称 | `truthscope` |
| 部署方式 | **源代码** |
| 代码仓库 | 你的 GitHub 仓库地址 |
| 分支 | `main` |
| 构建命令 | `npm install && npx prisma generate && npm run build` |
| 启动命令 | `npm start` |
| 容器端口 | `3000` |
| CPU | 0.5 核 |
| 内存 | 512MB |

4. 在 **环境变量** 中添加：

| 变量名 | 值 |
|--------|-----|
| `DATABASE_URL` | `postgresql://truthscope:密码@数据库IP:5432/truthscope` |
| `NEXT_PUBLIC_APP_URL` | `https://truthscope.你的域名.sealos.run` |

5. 点击 **部署**

### 方式二：从 Dockerfile 部署

如果你已经在本地构建了 Docker 镜像：

1. 先构建并推送镜像到 Docker Hub：

```bash
cd "D:\VS code\Microsoft VS Code\truthscope"

# 构建镜像
docker build -t 你的DockerHub用户名/truthscope:latest .

# 登录 Docker Hub
docker login

# 推送镜像
docker push 你的DockerHub用户名/truthscope:latest
```

2. 在 Sealos 创建应用时选择 **从镜像部署**
3. 镜像地址填写：`docker.io/你的DockerHub用户名/truthscope:latest`
4. 其他配置同上

---

## 第三步：初始化数据库

应用部署成功后，需要初始化数据库表结构和种子数据。

### 方法一：通过 Sealos 终端执行

1. 在 Sealos 控制台找到你的应用
2. 点击应用名称进入详情页
3. 点击 **终端** 标签
4. 在终端中执行：

```bash
# 同步数据库表结构
npx prisma db push

# 导入种子数据
npm run db:seed
```

### 方法二：本地连接远程数据库执行

```bash
cd "D:\VS code\Microsoft VS Code\truthscope"

# 临时设置远程数据库连接
$env:DATABASE_URL="postgresql://truthscope:密码@数据库IP:5432/truthscope"

# 同步表结构
npx prisma db push

# 导入种子数据
npm run db:seed
```

---

## 第四步：配置自定义域名（可选）

如果你有自己的域名（如 truthscope.cn）：

1. 在 Sealos 控制台 → 应用详情 → **域名**
2. 点击 **添加域名**
3. 输入你的域名：`truthscope.cn`
4. Sealos 会提供 CNAME 记录值
5. 在你的域名服务商（如阿里云、腾讯云）添加 CNAME 记录：

| 记录类型 | 主机记录 | 记录值 |
|----------|----------|--------|
| CNAME | @ 或 www | Sealos 提供的 CNAME 值 |

6. 等待 DNS 解析生效（通常 5-30 分钟）
7. Sealos 会自动配置 SSL 证书（HTTPS）

---

## 第五步：验证部署

1. 访问你的应用 URL（Sealos 分配的或自定义域名）
2. 检查以下页面是否正常：
   - 首页：`https://你的域名/`
   - 核查列表：`https://你的域名/checks`
   - 核查详情：`https://你的域名/checks/beverage-harmful-substance-rumor`
   - 学术诚信：`https://你的域名/papers`
   - 提交线索：`https://你的域名/submit`

---

## 常见问题

### 1. 构建失败

检查构建日志：
- Sealos 控制台 → 应用详情 → **日志**
- 常见原因：依赖安装失败、环境变量未设置

### 2. 数据库连接失败

- 确认 `DATABASE_URL` 格式正确
- 确认数据库已部署且状态为 **运行中**
- 检查密码中是否有特殊字符（需要 URL 编码）

### 3. 页面显示 500 错误

在 Sealos 终端中检查：
```bash
# 查看应用日志
pm2 logs

# 或直接查看 Next.js 日志
cat /app/logs/error.log
```

### 4. 更新代码后重新部署

```bash
# 推送新代码
git add .
git commit -m "更新内容"
git push
```

Sealos 会自动检测到新提交并重新部署（如果开启了自动部署）。

---

## 数据库管理

### 可视化编辑数据

```bash
# 在 Sealos 终端中执行
npx prisma studio
```

Prisma Studio 会在本地启动一个管理界面，你可以通过 Sealos 的端口转发功能访问。

### 备份数据库

Sealos 数据库服务自动提供备份功能：
- 控制台 → 数据库 → truthscope-db → **备份管理**
- 可以设置自动备份策略

---

## 费用估算

Sealos 按实际使用量计费，大致费用：

| 资源 | 配置 | 月费（约） |
|------|------|-----------|
| 应用容器 | 0.5核 + 512MB | ¥10-20 |
| PostgreSQL | 256MB + 1GB | ¥10-20 |
| 流量 | 按实际使用 | ¥5-10 |
| **总计** | | **¥25-50/月** |

> 注：Sealos 新用户通常有免费额度，具体以官网为准。

---

## 部署检查清单

- [ ] 代码已推送到 Git 仓库
- [ ] Sealos 数据库已创建并运行
- [ ] 应用已部署成功
- [ ] 环境变量已配置（DATABASE_URL、NEXT_PUBLIC_APP_URL）
- [ ] 数据库表结构已同步（prisma db push）
- [ ] 种子数据已导入（npm run db:seed）
- [ ] 首页可正常访问
- [ ] 核查列表页可正常访问
- [ ] 核查详情页可正常访问
- [ ] 搜索功能正常
- [ ] 分类筛选正常
- [ ] 自定义域名已配置（如有）
- [ ] HTTPS 证书已生效