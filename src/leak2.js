// 验证新能力：上下文 / annotations / 增量
export const DB_PASSWORD = process.env.DB_PASSWORD;
export function q(db, status) {
  return db.query('SELECT * FROM orders WHERE status = $1', [status]);
}
