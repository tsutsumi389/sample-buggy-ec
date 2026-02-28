/*
 * BuggyMart - 共通ユーティリティ
 *
 * 含まれるバグ一覧（バグモード ON 時のみ発動）:
 *
 * BUG-001: 消費税が合計金額に加算されない（カート・チェックアウト）
 * BUG-002: カート内の数量変更時に行の小計が更新されない（カート）
 * BUG-003: 同じ商品をカートに追加すると重複エントリになる（カート追加時）
 * BUG-004: 在庫切れ(stock=0)の商品がカートに追加できる（商品一覧・詳細）
 * BUG-005: 価格ソートが文字列順になる（商品一覧）
 * BUG-006: メールアドレスのバリデーションが甘い（チェックアウト）
 * BUG-007: 長い商品名でカードのレイアウトが崩れる（商品一覧・CSS）
 * BUG-008: チェックアウトの注文サマリーがフォームに重なる（チェックアウト・CSS）
 * BUG-009: 注文番号が常に固定値 "000000"（注文完了）
 */

// ===== バグモード管理 =====
const BUG_MODE_KEY = 'bugMode';

function isBugMode() {
  return localStorage.getItem(BUG_MODE_KEY) === 'true';
}

function toggleBugMode() {
  const current = isBugMode();
  localStorage.setItem(BUG_MODE_KEY, String(!current));
  location.reload();
}

// ===== カート管理 =====
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product, quantity = 1) {
  const cart = getCart();

  if (isBugMode()) {
    // BUG-003: 同じ商品でも常に新しいエントリとして追加される
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      emoji: product.emoji,
      color: product.color,
      quantity: quantity
    });
  } else {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        emoji: product.emoji,
        color: product.color,
        quantity: quantity
      });
    }
  }

  saveCart(cart);
  showToast(product.name + ' をカートに追加しました');
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function updateCartItemQuantity(index, quantity) {
  const cart = getCart();
  if (quantity <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].quantity = quantity;
  }
  saveCart(cart);
}

function getCartItemCount() {
  const cart = getCart();
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartCount() {
  const el = document.getElementById('cart-count');
  if (el) {
    el.textContent = getCartItemCount();
  }
}

// ===== ユーティリティ =====
function formatPrice(price) {
  return '\u00a5' + price.toLocaleString();
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

// ===== 初期化 =====
document.addEventListener('DOMContentLoaded', () => {
  if (isBugMode()) {
    document.body.classList.add('bug-mode');
  }

  const toggle = document.getElementById('bug-toggle');
  if (toggle) {
    toggle.checked = isBugMode();
  }

  updateCartCount();
});
