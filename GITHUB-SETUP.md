# GitHub 仓库设置指南

## 🚀 将此项目发布到 GitHub

### 第一步：创建 GitHub 仓库

1. **登录 GitHub**: 打开 https://github.com/ 并登录你的账户

2. **创建新仓库**:
   - 点击右上角的 "+" 按钮，选择 "New repository"
   - 仓库名称: `pretext-text-flow-demo`
   - 描述: `AI-powered dynamic text flow demo with Pretext library`
   - 选择 "Public" (公开)
   - **不要**勾选 "Add a README file"
   - **不要**勾选 "Add .gitignore"
   - **不要**选择 license
   - 点击 "Create repository"

3. **复制仓库 URL**: 创建后你会看到类似这样的地址：
   ```
   https://github.com/你的用户名/pretext-text-flow-demo.git
   ```

### 第二步：推送代码到 GitHub

在你的项目目录中运行以下命令：

```bash
# 添加远程仓库
git remote add origin https://github.com/你的用户名/pretext-text-flow-demo.git

# 推送到 GitHub
git push -u origin master
```

### 第三步：启用 GitHub Pages (可选)

如果你想让 demo 在线访问：

1. 进入仓库设置 (Settings)
2. 找到 "Pages" 选项
3. 在 "Source" 中选择 "Deploy from a branch"
4. 选择 "master" 分支和 "/root" 目录
5. 点击 "Save"

### 第四步：构建和部署 (如果需要)

```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 构建后，将 dist/ 目录内容推送到 GitHub Pages
```

## 🌐 访问你的项目

- **代码仓库**: https://github.com/你的用户名/pretext-text-flow-demo
- **在线 Demo** (如果启用 GitHub Pages): https://你的用户名.github.io/pretext-text-flow-demo

## 📝 项目亮点

这个项目展示了：
- 🎨 精美的 UI 设计
- 🤖 AI 风格的文案
- 📱 响应式布局
- 🎮 实时交互效果
- 🚀 现代前端技术栈

非常适合展示给潜在雇主或客户！

---

需要帮助？随时告诉我！我可以帮你解决任何 GitHub 相关的问题。 🎯