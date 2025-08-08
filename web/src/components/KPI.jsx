export default function KPI({ label, value, sub }) {
  return (
    <div className="card">
      <div style={{ opacity:.7, fontSize:12 }}>{label}</div>
      <div style={{ fontSize:28, fontWeight:700, marginTop:4 }}>{value}</div>
      {sub ? <div style={{ opacity:.6, fontSize:12, marginTop:6 }}>{sub}</div> : null}
    </div>
  )
}
