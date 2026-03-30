# 快速开始指南

## 🚀 访问 Demo

打开浏览器访问：
- http://localhost:3000/ (本地)
- http://172.20.151.36:3000/ (网络)

## 🎮 基本操作

1. **拖拽 Logo**: 点击并拖动页面中的圆形 Logo
2. **观察效果**: 文本会实时重新排列，围绕 Logo 流动
3. **使用控制按钮**:
   - "重置位置": 将 Logo 恢复到左上角
   - "添加文本": 增加更多文本内容
   - "切换模式": 在环绕模式和正常模式之间切换

## 🔧 添加你的 Logo

### 方法 1: 使用本地图片文件
1. 将你的 logo 图片（PNG/JPG）放到项目根目录
2. 编辑 `index.html` 文件
3. 找到 `<div class="floating-logo" id="floatingLogo">` 部分
4. 替换 `<img src="...">` 中的 src 属性为你的图片文件名

```html
<img src="your-logo.png" alt="Logo" style="width: 100%; height: 100%; object-fit: contain; border-radius: 50%;">
```

### 方法 2: 使用在线图片
直接替换 src 为在线图片的 URL：

```html
<img src="https://example.com/your-logo.png" alt="Logo" style="width: 100%; height: 100%; object-fit: contain; border-radius: 50%;">
```

## 🎨 自定义样式

### 修改 Logo 大小
编辑 `index.html` 中的 CSS：
```css
.floating-logo {
    width: 150px;  /* 修改这个值 */
    height: 150px; /* 修改这个值 */
    /* ... 其他样式 */
}
```

### 修改文本内容
编辑 `main.js` 中的 `sampleText` 变量：
```javascript
const sampleText = `你的新文本内容在这里...`;
```

### 修改颜色主题
编辑 `index.html` 中的背景渐变：
```css
background: linear-gradient(135deg, #新颜色1 0%, #新颜色2 100%);
```

## 🐛 常见问题

### Logo 无法拖拽
- 确保浏览器没有禁用 JavaScript
- 尝试刷新页面
- 检查浏览器控制台是否有错误（F12 开发者工具）

### 文本环绕效果不明显
- 尝试拖动 Logo 到文本中间位置
- 点击"添加文本"增加更多内容
- 调整浏览器窗口大小

### 性能问题
- 减少文本内容量
- 在较小的窗口中测试
- 关闭其他占用资源的程序

## 🔍 技术说明

这个 Demo 使用了简化的文本布局算法来模拟 Pretext 的行为。主要特点：

- **实时计算**: 每次拖拽都会重新计算文本布局
- **边界检测**: Logo 不能拖出容器边界  
- **响应式设计**: 适配不同屏幕尺寸
- **性能监控**: 右上角显示实时计算信息

## 📞 需要帮助？

如果遇到问题，可以：
1. 检查浏览器控制台（F12）的错误信息
2. 尝试使用 Chrome 或 Firefox 等现代浏览器
3. 确保网络连接正常（如果使用网络地址）

---

享受你的 Pretext 动态文本流 Demo！🎯