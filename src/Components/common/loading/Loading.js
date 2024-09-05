import { MDBSpinner } from "mdb-react-ui-kit";

const Loading = ({ title }) => {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        gap:7
      }}
    >
      <MDBSpinner size="sm" color="secondary"></MDBSpinner>
      <span>{title}</span>
    </div>
  );
};

export default Loading;
