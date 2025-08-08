import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import SummaryCards from './components/SummaryCards.jsx'
import RevenueChart from './components/RevenueChart.jsx'
import AttendanceChart from './components/AttendanceChart.jsx'
import CustomersTable from './components/CustomersTable.jsx'
import { getSummary } from './api'

export default function App() {
  const [summary, setSummary] = useState(null)

  useEffect(() => {
    getSummary().then(setSummary)
  }, [])

  return (
    <>
      <Navbar />
      <div className="container">
        <SummaryCards summary={summary} />
        <div className="grid" style={{ marginTop: 16 }}>
          <div className="card" style={{ gridColumn: 'span 12' }}>
            <RevenueChart />
          </div>
        </div>
        <div className="grid" style={{ marginTop: 16 }}>
          <div className="card" style={{ gridColumn: 'span 7' }}>
            <AttendanceChart />
          </div>
          <div className="card" style={{ gridColumn: 'span 5' }}>
            <CustomersTable />
          </div>
        </div>
      </div>
    </>
  )
}
