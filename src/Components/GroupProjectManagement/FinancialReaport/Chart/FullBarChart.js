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
      label: "واریزی ",
      data: [12, 19, 3, 5, 2, 3],
      backgroundColor:"rgba(75, 192, 192, 0.2)",
      borderColor:"rgba(75, 192, 192)",
      borderWidth:1,
      borderRadius: 20,
      barPercentage: 0.5,
      barThickness:20,
      categoryPercentage:0.1,
      pointStyle : "cross"
    },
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

};

const FullBarChart = () => {
  Chart.register(...registerables);

  return (
    <div className="my-auto">
      <Bar data={data} options={[1,2]}/>
    </div>
  );
};

export default FullBarChart;
