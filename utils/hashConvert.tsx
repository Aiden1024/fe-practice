// 使用简单的哈希算法
export function numberToHash8(num: number): string {
  // 使用 xxHash 原理的简单实现
  let hash = 0x9e3779b9;
  const str = num.toString();
  
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = (hash * 16777619) >>> 0; // 无符号右移保持正数
  }
  
  // 转换为 8位 base62
  const BASE62 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
  let result = '';
  
  // 生成 8 个字符
  for (let i = 0; i < 8; i++) {
    hash = (hash * 1103515245 + 12345) >>> 0;
    const index = hash % 62;
    result += BASE62[index];
  }
  
  return result;
}
