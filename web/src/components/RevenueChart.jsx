import { useEffect, useState } from 'react'
import { BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Bar, ResponsiveContainer } from 'recharts'
import { getClasses, getRevenueTrend } from '../api'

export default function RevenueChart() {
  const [data, setData] = useState([])
  const [trend, setTrend] = useState([])

  useEffect(() => {
    getClasses().then(setData)
    getRevenueTrend().then(setTrend)
  }, [])

  return (
    <div className="card">
      <h3>Revenue</h3>
      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="title" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" name="Income" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <hr />
      <div style={{ height: 260 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={trend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="revenue" name="Revenue by Month" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
