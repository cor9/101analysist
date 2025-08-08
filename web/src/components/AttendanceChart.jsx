import { useEffect, useState } from 'react'
import { BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar, ResponsiveContainer } from 'recharts'
import { getAttendanceTrend } from '../api'

export default function AttendanceChart() {
  const [trend, setTrend] = useState([])

  useEffect(() => {
    getAttendanceTrend().then(setTrend)
  }, [])

  return (
    <div className="card">
      <h3>Attendance Trend</h3>
      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={trend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="attendees" name="Attendees by Month" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
