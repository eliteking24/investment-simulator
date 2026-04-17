import { useState } from "react";
import InputForm from "../components/InputForm";
import Results from "../components/Results";
import InvestmentChart from "../components/InvestmentChart";

import {
  calculateFutureValue,
  adjustForInflation,
  totalInvested
} from "../utils/calculations";

export default function Home() {
  const [result, setResult] = useState(null);
  const [chartData, setChartData] = useState([]);

  const handleCalculate = (form) => {
    const P = Number(form.initial);
    const PMT = Number(form.monthly);
    const t = Number(form.years);
    const r = Number(form.rate);
    const inflation = Number(form.inflation);

    const future = calculateFutureValue(P, PMT, r, t);
    const real = adjustForInflation(future, inflation, t);
    const invested = totalInvested(P, PMT, t);
    const profit = future - invested;

    // yearly breakdown for chart
    let yearly = [];
    for (let i = 1; i <= t; i++) {
      yearly.push(calculateFutureValue(P, PMT, r, i));
    }

    setResult({ future, real, invested, profit });
    setChartData(yearly);
  };

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>💰 What If Investment Simulator</h1>

      <InputForm onCalculate={handleCalculate} />

      <Results data={result} />

      <InvestmentChart yearlyData={chartData} />
    </div>
  );
}