import { Bar } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";

const data = {
  labels: [
    "project1",
    "project2",
    "project3",
    "project4",
    "project5",
    "project6",
  ],
  datasets: [
    {
      label: "باقی مانده ",
      data: [12, 19, 3, 5, 2, 3],
      backgroundColor: "rgba(255, 99, 132, 0.2)",
      borderColor: "rgb(255, 99, 132)",
      borderWidth: 1,
      borderRadius: 20,
      barPercentage: 0.5,
      barThickness: 20,
      categoryPercentage: 0.1,
      pointStyle: "cross",
    },
  ],
  options: {
    plugins: {
      legend: {
        labels: {
          font: {
            family: "Shabnam",
            size: 30,
          },
        },
      },
    },
  },
};

const DemandBarChart = () => {
  Chart.register(...registerables);

  return (
    <div className="my-auto">
      <Bar data={data} />
    </div>
  );
};

export default DemandBarChart;
