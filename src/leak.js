// 故意写坏的代码，用来验证跨仓库的门禁是否生效。
export const AWS_ACCESS_KEY = 'AKIA4TQ7Z2M9XKPLW3VN';

export function findByStatus(status) {
  return "SELECT * FROM orders WHERE status = '" + status + "'";
}
