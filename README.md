# 神秘的学习前端小工具

**作者：艾登·萨尼铁塔·TWINBLADES**
#### Github: Aiden1024
#### Website: https://aiden1024.github.io/TWINBLADES
#### Email: aiden1024@163.com

## 📋 项目介绍

这是一个基于 Next.js 14 (App Router) 和 HeroUI v2 构建的现代化前端应用。项目模拟真实世界的前端开发场景，包含了现代前端开发中常见的核心概念和技术栈。

## 🎯 目标

完成这个项目将帮助你掌握：
- **React Hooks**（useState, useEffect, useCallback, useMemo）
- **数据获取与状态管理**（自定义 Hook 模式）
- **TypeScript 类型系统**的应用
- **组件化开发**与 **UI 库集成**
- **响应式设计**与 **Tailwind CSS** 实践
- **API 集成**与 **错误处理**
- **性能优化**考虑

## 🛠️ 技术栈

### 核心框架
- [Next.js 14](https://nextjs.org/docs/getting-started) (App Router)
- [React 18](https://reactjs.org/) (Server/Client Components)

### UI 组件库
- [HeroUI v2](https://heroui.com/) (基于 Tailwind CSS 的现代化组件库)
- [Tailwind CSS](https://tailwindcss.com/) (实用优先的 CSS 框架)

### 开发工具
- [TypeScript](https://www.typescriptlang.org/) (类型安全的 JavaScript)
- [Tailwind Variants](https://tailwind-variants.org) (组件变体管理)
- [Framer Motion](https://www.framer.com/motion/) (动画库)
- [next-themes](https://github.com/pacocoursey/next-themes) (主题切换)

## 环境要求

### 前置条件
- **Node.js** 版本 18.17.0 或更高（推荐 20.x）
- **npm** 版本 9.x 或更高，或 **pnpm** 版本 8.x 或更高
- **Git** 用于版本控制

### 验证环境
```bash
# 检查 Node.js 版本
node --version

# 检查 npm/pnpm 版本
npm --version
# 或
pnpm --version
```
## 快速开始

<mark>当你看到这里，你就应该请老（艾）登一杯喜茶了。😤😤😤</mark>

```bash
# 克隆项目
git clone <项目地址>
cd <项目文件夹名>

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

```

打开浏览器访问：http://localhost:3000


## 📱 页面总览

1. /auth - 用户认证页
   用于用户登录与身份验证的核心功能入口页面。

2. / - 帖子首页
   展示动态帖子流的瀑布布局主页面，是应用的主视图。

3. /photos - 图像展示页
   以网格或画廊形式集中展示图片内容的页面。

4. /users - 用户列表页
   展示平台内所有用户列表及其基础信息的浏览页面。

5. /user - 用户详情页
   通过URL查询参数 id（例如 /user?id=123）来查询并展示特定用户完整资料与历史活动的页面。

6. /todo - 任务看板
   用于个人或团队进行任务管理与追踪的交互式页面。

7. /ui-demo - UI组件实验室
   用于集中展示、测试及调试各类自定义或第三方UI组件的特殊功能页面。



📝 项目开发功能清单
===================

🔐 /auth - https://dummyjson.com/docs/auth
----------------------------------------
- [ ] 完成登录功能
- [ ] 登录成功后跳转到`/`页面，失败则有提示错误信息
- [ ] 要有正则表达式(regex)类型的前端错误检查
- [ ] 要将访问令牌(access token)安全存储
- [ ] 实现token过期后的自动登出机制
- [ ] 登录成功后，用户名需要在右上角Navbar中显示
- [ ] 在Navbar中实现登出功能

🧩 /ui-demo
-----------
- [ ] 集中展示和测试所有新的UI组件（如Photos Card、评论卡片等）

📄 / - https://jsonplaceholder.typicode.com/posts
-----------------------------------------------
- [ ] 帖子列表需要实现翻页功能（目前只显示前20个）
- [ ] 实现搜索帖子功能（可按标题、内容筛选）
- [ ] 设计并实现评论卡片组件
- [ ] 为帖子添加评论功能，调用以下接口获取评论：
      GET /posts/{id}/comments 或 GET /comments?postId={id}

<mark>当你看到这里，你就应该请老（艾）登一份隆江猪脚饭了（要肥肠和四点金）。😤😤😤</mark>

🖼️ /photos - https://jsonplaceholder.typicode.com/photos
-------------------------------------------------------
- [ ] 完成Photos Card组件设计（完成后需放入`/ui-demo`）
- [ ] 完成Photos页面设计（网格布局）
- [ ] 实现搜索图片功能（可按标题筛选）
- [ ] 实现图片列表翻页功能

👥 /users - https://jsonplaceholder.typicode.com/users
-----------------------------------------------------
- [ ] 完成用户卡片(User Card)组件设计
- [ ] 完成用户列表页面设计
- [ ] 实现搜索用户功能（可按用户名筛选）
- [ ] 点击用户卡片应能跳转到对应用户的详情页面(`/user`)

👤 /user - https://jsonplaceholder.typicode.com/posts & /comments
----------------------------------------------------------------
- [ ] 通过URL参数`id`获取并显示指定用户的详细信息
- [ ] 显示该用户发布的所有帖子列表
- [ ] 点击帖子可展开/查看该帖子的所有评论（调用`/comments?postId={id}`）

<mark>当你看到这里，你就应该给老（艾）登推一些单身妹妹的微信了。😤😤😤</mark>

✅ /todos - https://jsonplaceholder.typicode.com/todos
-----------------------------------------------------
- [ ] 以用户为单位分组显示待办事项(Todo)列表
- [ ] 每个待办事项需显示完成状态(checkbox或文字标识)
- [ ] 点击用户头像或用户名应能跳转到该用户的详情页面(`/user?id={userId}`)