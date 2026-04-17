import { useState } from "react";

export default function InputForm({ onCalculate }) {
  const [form, setForm] = useState({
    initial: "",
    monthly: "",
    years: "",
    rate: "",
    inflation: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ddd", borderRadius: 10 }}>
      <h2>What If Simulator</h2>

      <input name="initial" placeholder="Initial Investment" onChange={handleChange} />
      <br />

      <input name="monthly" placeholder="Monthly Investment" onChange={handleChange} />
      <br />

      <input name="years" placeholder="Years" onChange={handleChange} />
      <br />

      <input name="rate" placeholder="Interest Rate (%)" onChange={handleChange} />
      <br />

      <input name="inflation" placeholder="Inflation (%)" onChange={handleChange} />
      <br />

      <button
        onClick={() => onCalculate(form)}
        style={{ marginTop: 10, padding: 10 }}
      >
        Simulate
      </button>
    </div>
  );
}