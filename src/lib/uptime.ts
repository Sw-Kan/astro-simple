export function uptimeDays(since: string, now = new Date()) {
  // 将本地日历日期映射到 UTC 零点，消除夏令时导致的日长差异。
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, (today - Date.parse(since)) / 86400000 + 1);
}
