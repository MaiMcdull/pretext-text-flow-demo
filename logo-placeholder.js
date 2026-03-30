// 创建一个简单的 SVG logo 作为示例
const svgLogo = `
<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ff6b6b;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#ee5a24;stop-opacity:1" />
    </linearGradient>
  </defs>
  <circle cx="100" cy="100" r="95" fill="url(#grad)" stroke="white" stroke-width="3"/>
  <text x="100" y="110" text-anchor="middle" fill="white" font-size="24" font-weight="bold">LOGO</text>
</svg>
`;

// 将 SVG 转换为 data URL
const logoDataUrl = 'data:image/svg+xml;base64,' + btoa(svgLogo);
console.log('SVG Logo Data URL:', logoDataUrl);

// 你可以复制这个 URL 到 img 标签中使用