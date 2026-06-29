// 金额格式化
export const formatMoney = (num: number) => num.toFixed(2)
// 字节格式化
export const formatSize = (b: number) => {
  if (b < 1024) return b + 'B'
  return (b / 1024).toFixed(2) + 'KB'
}