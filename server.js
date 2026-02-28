const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const BUG_MODE = process.env.BUG_MODE === 'true';

app.get('/js/config.js', (req, res) => {
  res.type('application/javascript');
  res.send(`window.__BUG_MODE__=${JSON.stringify(BUG_MODE)};`);
});

app.use(express.static(path.join(__dirname, 'public')));

const products = [
  {
    id: 1,
    name: 'ワイヤレスイヤホン',
    price: 3980,
    description: '高音質Bluetooth 5.3対応ワイヤレスイヤホン。アクティブノイズキャンセリング機能搭載で、クリアな音質をお楽しみいただけます。',
    category: 'electronics',
    stock: 15,
    emoji: '🎧',
    color: '#6366f1'
  },
  {
    id: 2,
    name: 'コーヒーマグカップ',
    price: 1200,
    description: '北欧デザインの陶器製マグカップ。容量350ml。電子レンジ・食洗機対応。',
    category: 'kitchen',
    stock: 30,
    emoji: '☕',
    color: '#92400e'
  },
  {
    id: 3,
    name: 'レザー財布',
    price: 5500,
    description: '本革使用の二つ折り財布。カード収納8枚、小銭入れ付き。ギフトボックス入り。',
    category: 'fashion',
    stock: 8,
    emoji: '👛',
    color: '#a16207'
  },
  {
    id: 4,
    name: 'ステンレスボトル 超長い商品名テスト用 限定デザイン 2024年春モデル 特別仕様版',
    price: 2800,
    description: '真空断熱構造のステンレスボトル。保温保冷対応。容量500ml。',
    category: 'kitchen',
    stock: 0,
    emoji: '🍶',
    color: '#0d9488'
  },
  {
    id: 5,
    name: 'USBハブ 7ポート',
    price: 2480,
    description: 'USB 3.0対応7ポートハブ。個別スイッチ付き。バスパワー・セルフパワー両対応。',
    category: 'electronics',
    stock: 25,
    emoji: '🔌',
    color: '#475569'
  },
  {
    id: 6,
    name: 'アロマキャンドル',
    price: 980,
    description: '天然ソイワックス使用。ラベンダーの香り。燃焼時間約30時間。',
    category: 'lifestyle',
    stock: 50,
    emoji: '🕯️',
    color: '#d97706'
  },
  {
    id: 7,
    name: 'スマートウォッチ',
    price: 15800,
    description: '心拍数・血中酸素モニタリング。GPS搭載。5ATM防水。バッテリー最大7日間。',
    category: 'electronics',
    stock: 5,
    emoji: '⌚',
    color: '#2563eb'
  },
  {
    id: 8,
    name: 'オーガニックタオルセット',
    price: 3200,
    description: 'オーガニックコットン100%。バスタオル1枚・フェイスタオル2枚のセット。',
    category: 'lifestyle',
    stock: 20,
    emoji: '🛁',
    color: '#16a34a'
  }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    return res.status(404).json({ error: '商品が見つかりません' });
  }
  res.json(product);
});

app.listen(PORT, () => {
  console.log(`BuggyMart is running on http://localhost:${PORT}`);
});
