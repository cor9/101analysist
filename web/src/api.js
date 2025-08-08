const base = import.meta.env.VITE_API_BASE || ''

export async function getSummary() {
  const res = await fetch(`${base}/api/summary`)
  return res.json()
}

export async function getClasses() {
  const res = await fetch(`${base}/api/classes`)
  return res.json()
}

export async function getAttendanceTrend() {
  const res = await fetch(`${base}/api/attendance/trend`)
  return res.json()
}

export async function getRevenueTrend() {
  const res = await fetch(`${base}/api/revenue/trend`)
  return res.json()
}

export async function getRecurringCustomers() {
  const res = await fetch(`${base}/api/customers/recurring`)
  return res.json()
}
