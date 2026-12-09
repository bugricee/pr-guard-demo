// 演示文件：验证「改好之后门禁会自动放行」。
export const AWS_ACCESS_KEY = process.env.AWS_ACCESS_KEY;

export function findByStatus(db, status) {
  return db.query('SELECT * FROM orders WHERE status = $1', [status]);
}
