export function syncOrders(list) {
  console.log('syncing', list.length);
  try {
    return list.map((o) => o.id).join(',');
  } catch (e) {}
}
