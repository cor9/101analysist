import { Router } from 'express'
import { prisma } from './lib/db.js'

export const router = Router()

router.get('/summary', async (_req, res) => {
  // Revenue YTD, MTD, attendees, recurring customers rate
  const [payments, attendance, customers] = await Promise.all([
    prisma.payment.findMany(),
    prisma.attendance.findMany(),
    prisma.customer.findMany()
  ])

  const totalRevenue = payments.reduce((sum, p) => sum + Number(p.amount), 0)
  const attendees = attendance.length

  const attendanceByCustomer = attendance.reduce((map, a) => {
    map.set(a.customerId, (map.get(a.customerId) || 0) + 1)
    return map
  }, new Map<number, number>())

  const recurring = Array.from(attendanceByCustomer.values()).filter(v => v > 1).length
  const recurringRate = customers.length ? (recurring / customers.length) : 0

  res.json({
    totalRevenue,
    attendees,
    customers: customers.length,
    recurringRate
  })
})

router.get('/classes', async (_req, res) => {
  const classes = await prisma.class.findMany({
    include: { attendance: true }
  })
  const rows = classes.map(c => ({
    id: c.id,
    title: c.title,
    date: c.date,
    price: Number(c.price),
    attendees: c.attendance.length,
    income: c.attendance.reduce((s, a) => s + Number(a.paid || 0), 0)
  }))
  res.json(rows)
})

router.get('/customers/recurring', async (_req, res) => {
  const att = await prisma.attendance.groupBy({
    by: ['customerId'],
    _count: { id: true }
  })
  const ids = att.filter(a => a._count.id > 1).map(a => a.customerId)
  const customers = await prisma.customer.findMany({ where: { id: { in: ids }}})
  const withTimes = customers.map(c => ({
    id: c.id,
    name: c.name,
    email: c.email
  }))
  res.json(withTimes)
})

router.get('/attendance/trend', async (_req, res) => {
  const data = await prisma.$queryRawUnsafe<any[]>(`
    SELECT to_char(date_trunc('month', c.date), 'YYYY-MM') AS month,
           COUNT(a.id) as attendees
    FROM "Class" c
    LEFT JOIN "Attendance" a ON a."classId" = c.id
    GROUP BY 1
    ORDER BY 1 ASC;
  `)
  res.json(data)
})

router.get('/revenue/trend', async (_req, res) => {
  const data = await prisma.$queryRawUnsafe<any[]>(`
    SELECT to_char(date_trunc('month', p."createdAt"), 'YYYY-MM') AS month,
           SUM(p.amount) as revenue
    FROM "Payment" p
    GROUP BY 1
    ORDER BY 1 ASC;
  `)
  res.json(data)
})

router.get('/marketing/roi', async (_req, res) => {
  const data = await prisma.$queryRawUnsafe<any[]>(`
    SELECT m.id, m."campaignName", m.platform, m.cost::numeric as cost,
           COALESCE(m.signups, 0) as signups
    FROM "Marketing" m
    ORDER BY m."createdAt" DESC;
  `)
  res.json(data)
})
