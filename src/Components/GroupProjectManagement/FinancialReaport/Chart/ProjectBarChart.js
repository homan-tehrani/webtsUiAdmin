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
    },
  ],
};

const ProjectBarChart = () => {
  Chart.register(...registerables);

  return (
    <div className="my-auto">
      <Bar data={data} options={[1,2]}/>
    </div>
  );
};

export default ProjectBarChart;
