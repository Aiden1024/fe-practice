export function numberToBase64(num: number): string {
  // 先将数字转为字符串
  const str = num.toString();
  // 使用 btoa 编码（Browser API）
  return btoa(str);
}


// 解码
export function base64ToNumber(base64: string): number {
  const str = atob(base64);
  return parseInt(str, 10);
}