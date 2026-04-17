export default function Results({ data }) {
  if (!data) return null;

  return (
    <div style={{ marginTop: 20 }}>
      <h2>Results</h2>

      <p><b>Total Invested:</b> ₦{data.invested.toFixed(2)}</p>
      <p><b>Future Value:</b> ₦{data.future.toFixed(2)}</p>
      <p><b>Real Value (Inflation Adjusted):</b> ₦{data.real.toFixed(2)}</p>
      <p><b>Profit:</b> ₦{data.profit.toFixed(2)}</p>
    </div>
  );
}