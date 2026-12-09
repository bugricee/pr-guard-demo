// 验证新能力：上下文 / annotations / 增量
export const DB_PASSWORD = 'pr0d-Pa55w0rd-2026';
export function q(status) {
  return "SELECT * FROM orders WHERE status = '" + status + "'";
}
