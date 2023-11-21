import { Bar } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";

const data = {
  labels: ["Red", "Blue", "Yellow", "Green", "Purple", "Orange"],
  datasets: [
    {
      label: "واریزی ",
      data: [12, 19, 3, 5, 2, 3],
    },
  ],
};

const TimeBarChart = () => {
  Chart.register(...registerables);

  return (
    <div className="my-auto">
      <Bar data={data} />
    </div>
  );
};

export default TimeBarChart;