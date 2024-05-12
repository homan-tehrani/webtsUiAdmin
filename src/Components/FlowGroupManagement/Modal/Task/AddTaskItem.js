import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBInput,
} from "mdb-react-ui-kit";
import { ApiSupervisor } from "../../../Api/Api";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import { useCountState } from "../../../../providers/CountProvider";
import TaskListItem from "../../Table/task/TaskListItem";
const AddTaskItem = ({
  toggleShow,
  showModal,
  setShowModal,
  flowGroup,
  flow,
}) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({ name:"" , weight:""});
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitEdit = () => {
    const weight = parseInt(data.weight);
    var config = {
      method: "post",
      url: `${ApiSupervisor}v1/task/taskApi/addTaskItem/`,
      data: {
        name: data.name,
        weight: weight,
        id: flow._id,
        day: flow.dayDefault,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        toast.success(res.data.message);
        setLoad(!load);
        setData({ name:"" , weight:""});
      })
      .catch((error) => {
        toast.error(error.response.data.message);
        console.log(error);
      });
  };
  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog centered size="lg">
          <MDBModalContent>
            <MDBModalHeader className={"bg-primary"}>
              <MDBModalTitle>{"اضافه کردن آیتم"}</MDBModalTitle>

              <MDBBtn
                className={`btn-close ${!editClicked && "btn-close-white"}`}
                color="none"
                onClick={toggleShow}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              <div className="d-flex justify-content-between">
                <MDBInput
                  label="نام آیتم "
                  value={data?.name}
                  type="text"
                  name="name"
                  onChange={changeHandler}
                  className="my-1 w-full"
                />
                <MDBInput
                  label="وزن"
                  value={data?.weight}
                  type="number"
                  name="weight"
                  onChange={changeHandler}
                  className="my-1 w-full"
                />
                <MDBBtn className="ml-2" onClick={submitEdit}>
                  ذخیره کردن
                </MDBBtn>
              </div>
              <div>
                <TaskListItem flow={flow} />
              </div>
            </MDBModalBody>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default AddTaskItem;