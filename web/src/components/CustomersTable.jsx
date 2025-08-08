import { useEffect, useState } from 'react'
import { getRecurringCustomers } from '../api'

export default function CustomersTable() {
  const [rows, setRows] = useState([])

  useEffect(() => {
    getRecurringCustomers().then(setRows)
  }, [])

  return (
    <div className="card">
      <h3>Recurring Customers</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
