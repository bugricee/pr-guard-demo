export function sum(items) {
  return items.reduce((total, item) => total + Number(item.amount ?? 0), 0);
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(value);
}
