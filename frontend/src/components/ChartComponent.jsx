import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ChartComponent({ data }) {

  if (
    !Array.isArray(data) ||
    data.length === 0
  ) {
    return null;
  }

  // Get columns dynamically
  const keys = Object.keys(data[0]);

  const labelKey = keys[0];
  const valueKey = keys[1];

  const chartData = {
    labels: data.map(
      (item) => item[labelKey]
    ),

    datasets: [
      {
        label: valueKey,

        data: data.map(
          (item) => item[valueKey]
        ),

        backgroundColor: [
          "#3b82f6",
          "#10b981",
          "#f59e0b",
          "#ef4444",
          "#8b5cf6",
        ],
      },
    ],
  };

  return (
    <Bar
      data={chartData}
      options={{
        responsive: true,

        plugins: {
          legend: {
            display: true,
          },

          title: {
            display: true,
            text: "Data Analysis",
          },
        },
      }}
    />
  );
}

export default ChartComponent;