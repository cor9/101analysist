import KPI from './KPI.jsx'

export default function SummaryCards({ summary }) {
  return (
    <div className="kpis">
      <KPI label="Total Revenue" value={`$${(summary?.totalRevenue ?? 0).toLocaleString()}`} />
      <KPI label="Total Attendees" value={summary?.attendees ?? 0} />
      <KPI label="Customers" value={summary?.customers ?? 0} />
      <KPI label="Recurring Rate" value={`${Math.round((summary?.recurringRate ?? 0)*100)}%`} />
    </div>
  )
}
