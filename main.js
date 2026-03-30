// 模拟 Pretext API - 因为包还没有发布到 npm
const prepareWithSegments = (text, font) => {
    return {
        text,
        font,
        segments: text.split(/\s+/)
    };
};

const layoutNextLine = (prepared, cursor, maxWidth) => {
    const words = prepared.text.split(/\s+/);
    let lineText = '';
    let currentWidth = 0;
    const avgCharWidth = 8; // 简化的字符宽度估算
    
    // 从当前位置开始构建行
    let wordIndex = cursor.segmentIndex || 0;
    
    while (wordIndex < words.length) {
        const word = words[wordIndex];
        const wordWidth = word.length * avgCharWidth;
        
        if (currentWidth + wordWidth <= maxWidth) {
            lineText += (lineText ? ' ' : '') + word;
            currentWidth += wordWidth + (lineText.includes(' ') ? avgCharWidth : 0);
            wordIndex++;
        } else {
            break;
        }
    }
    
    if (!lineText) return null;
    
    return {
        text: lineText,
        width: currentWidth,
        end: {
            segmentIndex: wordIndex,
            graphemeIndex: 0
        }
    };
};

// AI 生成的精美文本内容
const sampleText = `🤖 AI 时代的文本布局革命

欢迎来到 Pretext 的动态文本流世界！这是一个展示人工智能与前端技术完美结合的演示。

✨ 智能特性
Pretext 库利用先进的算法，让文本能够智能地感知周围环境，自动调整布局策略。就像 AI 理解人类语言一样，它理解文本与空间的和谐关系。

🚀 性能突破
传统布局方法需要频繁的 DOM 操作，而 Pretext 采用 Canvas 预计算技术，性能提升高达 100 倍！这就像从马车时代直接跃迁到高铁时代。

🎨 创意无限
想象一下，文字像流水一样自然地围绕你的品牌 Logo 流动，创造出独特的视觉体验。这种技术为品牌展示、内容营销、用户体验设计开辟了新的可能性。

🌍 全球化支持
无论是中文的优雅、英文的简洁、还是 emoji 的趣味，Pretext 都能完美处理。真正的多语言、多文化兼容，让全球用户都能享受一致的体验。

💡 应用场景
- 品牌宣传页面设计
- 杂志风格的博客布局
- 产品展示页面
- 创意作品集展示
- 企业官网的视觉升级

🔮 未来展望
随着 AI 技术的不断发展，文本布局将变得更加智能和个性化。Pretext 正是这一趋势的先驱，它预示着 Web 设计的新时代即将到来。

现在，拖动左侧的 Techub News Logo，亲自体验这场文本布局的革命吧！`;

class TextFlowDemo {
    constructor() {
        this.logo = document.getElementById('floatingLogo');
        this.textContent = document.getElementById('textContent');
        this.demoArea = document.getElementById('demoArea');
        
        // 状态信息元素
        this.lineCountEl = document.getElementById('lineCount');
        this.logoPositionEl = document.getElementById('logoPosition');
        this.containerWidthEl = document.getElementById('containerWidth');
        this.calcTimeEl = document.getElementById('calcTime');
        
        // 控制按钮
        this.resetBtn = document.getElementById('resetBtn');
        this.addTextBtn = document.getElementById('addTextBtn');
        this.toggleModeBtn = document.getElementById('toggleModeBtn');
        
        // 状态变量
        this.isDragging = false;
        this.dragOffset = { x: 0, y: 0 };
        this.logoPosition = { x: 50, y: 50 };
        this.textMode = 'flow'; // 'flow' 或 'normal'
        this.textContent_ = sampleText;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.positionLogo();
        this.renderText();
        
        // 窗口大小改变时重新渲染
        window.addEventListener('resize', () => {
            this.renderText();
        });
    }
    
    setupEventListeners() {
        // Logo 拖拽事件
        this.logo.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.dragOffset.x = e.clientX - this.logoPosition.x;
            this.dragOffset.y = e.clientY - this.logoPosition.y;
            this.logo.style.cursor = 'grabbing';
            e.preventDefault(); // 防止文本选择
        });
        
        document.addEventListener('mousemove', (e) => {
            if (this.isDragging) {
                this.logoPosition.x = e.clientX - this.dragOffset.x;
                this.logoPosition.y = e.clientY - this.dragOffset.y;
                
                // 边界检查
                const containerRect = this.demoArea.getBoundingClientRect();
                const logoRect = this.logo.getBoundingClientRect();
                
                this.logoPosition.x = Math.max(0, Math.min(this.logoPosition.x, 
                    containerRect.width - logoRect.width));
                this.logoPosition.y = Math.max(0, Math.min(this.logoPosition.y, 
                    containerRect.height - logoRect.height));
                
                this.positionLogo();
                this.renderText();
            }
        });
        
        document.addEventListener('mouseup', () => {
            if (this.isDragging) {
                this.isDragging = false;
                this.logo.style.cursor = 'move';
            }
        });
        
        // 控制按钮事件
        this.resetBtn.addEventListener('click', () => {
            this.logoPosition = { x: 50, y: 50 };
            this.positionLogo();
            this.renderText();
        });
        
        this.addTextBtn.addEventListener('click', () => {
            this.textContent_ += '\n\n' + sampleText;
            this.renderText();
        });
        
        this.toggleModeBtn.addEventListener('click', () => {
            this.textMode = this.textMode === 'flow' ? 'normal' : 'flow';
            this.toggleModeBtn.textContent = this.textMode === 'flow' ? '切换模式: 正常' : '切换模式: 环绕';
            this.renderText();
        });
    }
    
    positionLogo() {
        this.logo.style.left = this.logoPosition.x + 'px';
        this.logo.style.top = this.logoPosition.y + 'px';
        this.updateInfo();
    }
    
    async renderText() {
        const startTime = performance.now();
        
        if (this.textMode === 'normal') {
            // 正常模式：简单显示文本
            this.textContent.innerHTML = this.textContent_.replace(/\n/g, '<br>');
            this.updateInfo();
            return;
        }
        
        // 使用改进的文本环绕算法
        try {
            const containerRect = this.demoArea.getBoundingClientRect();
            const logoRect = this.logo.getBoundingClientRect();
            
            // 计算文本区域的边界
            const textAreaLeft = 40; // 左边距
            const textAreaRight = containerRect.width - 40; // 右边距
            const textAreaWidth = textAreaRight - textAreaLeft;
            const lineHeight = 28;
            
            // 将文本按段落分割
            const paragraphs = this.textContent_.split('\n\n');
            let allLines = [];
            let currentY = 0;
            
            for (const paragraph of paragraphs) {
                if (!paragraph.trim()) continue;
                
                // 处理每个段落的文本
                const words = paragraph.split(/\s+/).filter(word => word.length > 0);
                let currentLine = '';
                
                for (const word of words) {
                    const testLine = currentLine ? `${currentLine} ${word}` : word;
                    
                    // 估算文本宽度（简化版）
                    const estimatedWidth = testLine.length * 8; // 8px per character average
                    
                    // 计算当前行可用的宽度
                    let availableWidth = textAreaWidth;
                    let lineStartX = textAreaLeft;
                    
                    // 检查是否与 Logo 重叠
                    const lineTop = currentY;
                    const lineBottom = currentY + lineHeight;
                    const logoTop = this.logoPosition.y;
                    const logoBottom = this.logoPosition.y + logoRect.height;
                    const logoLeft = this.logoPosition.x;
                    const logoRight = this.logoPosition.x + logoRect.width;
                    
                    // 如果当前行与 Logo 垂直重叠
                    if (lineTop < logoBottom && lineBottom > logoTop) {
                        // 检查是否需要避开 Logo
                        if (logoLeft < textAreaRight && logoRight > textAreaLeft) {
                            // Logo 在当前行范围内，需要避开
                            if (logoLeft > textAreaLeft + textAreaWidth / 2) {
                                // Logo 在右侧，限制右侧宽度
                                availableWidth = logoLeft - textAreaLeft - 20; // 20px 间距
                            } else {
                                // Logo 在左侧，从右侧开始
                                lineStartX = logoRight + 20;
                                availableWidth = textAreaRight - lineStartX;
                            }
                        }
                    }
                    
                    if (estimatedWidth <= availableWidth && currentLine) {
                        // 单词可以添加到当前行
                        currentLine = testLine;
                    } else {
                        // 开始新行
                        if (currentLine) {
                            allLines.push({
                                text: currentLine,
                                x: lineStartX,
                                y: currentY,
                                width: availableWidth
                            });
                            currentY += lineHeight;
                        }
                        currentLine = word;
                    }
                }
                
                // 添加最后一行
                if (currentLine) {
                    // 重新计算最后一行的可用宽度
                    let finalAvailableWidth = textAreaWidth;
                    let finalLineStartX = textAreaLeft;
                    
                    const lineTop = currentY;
                    const lineBottom = currentY + lineHeight;
                    const logoTop = this.logoPosition.y;
                    const logoBottom = this.logoPosition.y + logoRect.height;
                    const logoLeft = this.logoPosition.x;
                    const logoRight = this.logoPosition.x + logoRect.width;
                    
                    if (lineTop < logoBottom && lineBottom > logoTop) {
                        if (logoLeft < textAreaRight && logoRight > textAreaLeft) {
                            if (logoLeft > textAreaLeft + textAreaWidth / 2) {
                                finalAvailableWidth = logoLeft - textAreaLeft - 20;
                            } else {
                                finalLineStartX = logoRight + 20;
                                finalAvailableWidth = textAreaRight - finalLineStartX;
                            }
                        }
                    }
                    
                    allLines.push({
                        text: currentLine,
                        x: finalLineStartX,
                        y: currentY,
                        width: finalAvailableWidth
                    });
                    currentY += lineHeight;
                }
                
                // 段落间距
                currentY += lineHeight / 2;
            }
            
            // 渲染所有文本行
            this.textContent.innerHTML = allLines.map(line => 
                `<div style="position: absolute; left: ${line.x - textAreaLeft}px; top: ${line.y}px; width: ${line.width}px; height: ${lineHeight}px; display: flex; align-items: center; line-height: ${lineHeight}px;">${line.text}</div>`
            ).join('');
            
            // 设置容器高度
            this.textContent.style.height = currentY + 'px';
            
        } catch (error) {
            console.error('文本环绕渲染错误:', error);
            // 降级到正常模式
            this.textContent.innerHTML = this.textContent_.replace(/\n/g, '<br>');
        }
        
        const endTime = performance.now();
        this.updateInfo(endTime - startTime);
    }
    
    updateInfo(calcTime = 0) {
        const containerRect = this.demoArea.getBoundingClientRect();
        
        this.lineCountEl.textContent = this.textContent.querySelectorAll('div').length || 0;
        this.logoPositionEl.textContent = `(${Math.round(this.logoPosition.x)}, ${Math.round(this.logoPosition.y)})`;
        this.containerWidthEl.textContent = `${Math.round(containerRect.width)}px`;
        this.calcTimeEl.textContent = `${calcTime.toFixed(2)}ms`;
    }
}

// 启动演示
document.addEventListener('DOMContentLoaded', () => {
    new TextFlowDemo();
});