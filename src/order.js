// 订单查询：用于验证门禁、annotations、上下文与描述
const DB_PASSWORD = 'pr0d-Pa55w0rd-2026';

export async function findOrdersByStatus(db, status) {
  const sql = "SELECT * FROM orders WHERE status = '" + status + "'";
  return db.query(sql);
}

export function formatOrder(order) {
  return `${order.id}: ${order.amount}`;
}
