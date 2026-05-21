// Dùng để lọc giao dịch theo khung thời gian (daily, weekly, monthly, yearly)
export const getDateRange = (range: string) => {
  const now = new Date()
  let start = new Date(now)

  switch (range) {
    case 'daily': // Hôm nay
      start = new Date(now.getFullYear(), now.getMonth(), now.getDate())
      break

    case 'weekly': {
      const temp = new Date()
      const day = temp.getDay()

      temp.setDate(temp.getDate() - day + 1)
      start = new Date(temp)
    }

    case 'monthly':
      start = new Date(now.getFullYear(), now.getMonth(), 1)
      break

    case 'yearly':
      start = new Date(now.getFullYear(), 0, 1)
      break

    default:
      start = new Date(now.getFullYear(), now.getMonth(), 1)
  }

  // normalize start
  start.setHours(0, 0, 0, 0)

  // normalize end
  const end = new Date(now)
  end.setHours(23, 59, 59, 999)

  return { start, end }
}
