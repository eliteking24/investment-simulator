import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function InvestmentChart({ yearlyData }) {
  const data = {
    labels: yearlyData.map((_, i) => `Year ${i + 1}`),
    datasets: [
      {
        label: "Portfolio Growth",
        data: yearlyData,
        borderColor: "blue",
        fill: false
      }
    ]
  };

  return (
    <div style={{ marginTop: 30 }}>
      <Line data={data} />
    </div>
  );
}