import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Customers
  const alice = await prisma.customer.create({ data: { name: 'Alice Kim', email: 'alice@example.com', phone: '555-1111' } })
  const bob = await prisma.customer.create({ data: { name: 'Bob Rivera', email: 'bob@example.com', phone: '555-2222' } })
  const carol = await prisma.customer.create({ data: { name: 'Carol Nguyen', email: 'carol@example.com', phone: '555-3333' } })

  // Classes
  const now = new Date()
  const lastMonth = new Date(now.getFullYear(), now.getMonth()-1, 10, 15, 30)
  const nextWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate()+7, 16, 0)

  const c1 = await prisma.class.create({
    data: { title: 'Charisma Counts', description: '4-week charisma training', date: lastMonth, price: 49.00, capacity: 25 }
  })
  const c2 = await prisma.class.create({
    data: { title: 'Tape Teamwork', description: 'Parents + kids self-tape clinic', date: now, price: 30.00, capacity: 25 }
  })
  const c3 = await prisma.class.create({
    data: { title: 'Get Out of Your Head', description: 'Meisner through impulse', date: nextWeek, price: 60.00, capacity: 25 }
  })

  // Attendance + Payments
  await prisma.attendance.create({ data: { classId: c1.id, customerId: alice.id, paid: 49.00, attended: true }})
  await prisma.attendance.create({ data: { classId: c1.id, customerId: bob.id,   paid: 49.00, attended: true }})
  await prisma.attendance.create({ data: { classId: c2.id, customerId: alice.id, paid: 30.00, attended: true }})
  await prisma.attendance.create({ data: { classId: c2.id, customerId: carol.id, paid: 30.00, attended: true }})

  await prisma.payment.create({ data: { customerId: alice.id, amount: 49.00, source: 'manual', classId: c1.id }})
  await prisma.payment.create({ data: { customerId: bob.id,   amount: 49.00, source: 'stripe', classId: c1.id }})
  await prisma.payment.create({ data: { customerId: alice.id, amount: 30.00, source: 'stripe', classId: c2.id }})
  await prisma.payment.create({ data: { customerId: carol.id, amount: 30.00, source: 'paypal', classId: c2.id }})

  // Marketing
  await prisma.marketing.create({ data: { classId: c2.id, campaignName: 'Email Blast 07/25', platform: 'Mailchimp', cost: 0, clicks: 210, signups: 12 }})
  await prisma.marketing.create({ data: { classId: c2.id, campaignName: 'FB Ads - Parents', platform: 'Meta', cost: 25.00, clicks: 150, signups: 6 }})
  await prisma.marketing.create({ data: { classId: c1.id, campaignName: 'Instagram Reels', platform: 'Instagram', cost: 0, clicks: 1200, signups: 18 }})
}

main().then(async () => {
  await prisma.$disconnect()
}).catch(async (e) => {
  console.error(e)
  await prisma.$disconnect()
  process.exit(1)
})
