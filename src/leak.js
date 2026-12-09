// 故意写坏的代码，用来验证跨仓库的门禁是否生效。
export const AWS_ACCESS_KEY = process.env.AWS_ACCESS_KEY;

export function findByStatus(db, status) {
  return db.query("SELECT * FROM orders WHERE status = ?", [status]);
}
