const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 8080;

app.disable('x-powered-by');
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const publicCatalog = [
  {
    id: 'micu-api',
    name: 'Micu API',
    category: 'AI API',
    mode: 'affiliate',
    badge: '我的注册链接',
    summary: '统一接入 Claude、Codex/OpenAI、Gemini、Grok、DeepSeek、GLM、Kimi、MiniMax、Qwen 等模型。',
    signupUrl: process.env.MICU_AFF_URL || 'https://www.micuapi.ai/sign-up?aff=2Oim',
    pricingUrl: 'https://www.micuapi.ai/pricing',
    docsUrl: 'https://docs.micuapi.ai/'
  },
  {
    id: 'ktm-cloud',
    name: 'KTM Cloud',
    category: 'Network',
    mode: 'affiliate',
    badge: '我的邀请链接',
    summary: '网络连接与节点服务。使用前请确认所在地法规及目标平台地区规则。',
    signupUrl: process.env.KTM_AFF_URL || 'https://ktmcloud.cc/#/register?code=IKYMKkkF'
  },
  {
    id: 'typeless',
    name: 'Typeless',
    category: 'Productivity',
    mode: 'affiliate_pending',
    badge: '常用工具',
    summary: '高频输入、语音转文字与 AI 工作流效率工具。',
    signupUrl: process.env.TYPELESS_AFF_URL || ''
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT Plus / Pro',
    category: 'AI Subscription',
    mode: 'inquiry',
    badge: '购买咨询',
    summary: '具体可售方案、库存、交付方式与售后以咨询时为准。'
  },
  {
    id: 'claude',
    name: 'Claude Pro / Max',
    category: 'AI Subscription',
    mode: 'inquiry',
    badge: '购买咨询',
    summary: '适合长文本、写作、研究与代码场景；未确认授权的账号类交付不自动售卖。'
  }
];

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'sara-yue-digital-shelf' });
});

app.get('/api/catalog', (_req, res) => {
  res.json(publicCatalog);
});

app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Sara Yue Digital Shelf listening on ${PORT}`);
});
