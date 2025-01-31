import axios from "axios";
import {
  MDBBtn,
  MDBInput,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalHeader,
  MDBModalTitle,
} from "mdb-react-ui-kit";
import { useState } from "react";
import { toast } from "react-toastify";
import { useCountState } from "../../../../providers/CountProvider";
import { ApiSupervisor } from "../../../Api/Api";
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
  const [data, setData] = useState({ name: "", weight: "", description: "" });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitEdit = () => {
    var config = {
      method: "post",
      url: `${ApiSupervisor}v1/task/taskApi/addTaskItem/`,
      data: {
        name: data.name,
        weight: data.weight,
        id: flow._id,
        day: flow.dayDefault,
        description: data?.description,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        toast.success(res.data.message);
        setLoad(!load);
        setData({ name: "", weight: "",description:"" });
      })
      .catch((error) => {
        toast.error(error.response.data.message);
        console.log(error);
      });
  };
  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog centered size="xl">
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
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 5 ,width:"85%"}}>
                  <MDBInput
                    label="نام آیتم "
                    value={data?.name}
                    type="text"
                    name="name"
                    onChange={changeHandler}
                  />
                  <MDBInput
                    label="وزن"
                    value={data?.weight}
                    type="number"
                    name="weight"
                    onChange={changeHandler}
                  />
                  <MDBInput
                    label="توضیحات"
                    value={data?.description}
                    name="description"
                    onChange={changeHandler}
                    style={{width:"400px"}}
                  />
                </div>
                <MDBBtn onClick={submitEdit}>
                  ذخیره کردن
                </MDBBtn>
              </div>
              <div>
                <TaskListItem flow={flow}/>
              </div>
            </MDBModalBody>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default AddTaskItem;
