import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBInput,
  MDBFile,
  MDBRow,
  MDBCol,
} from "mdb-react-ui-kit";
import { ApiSupervisor } from "../../../Api/Api";
import axios from "axios";
import { useState } from "react";
import { useCountState } from "../../../../providers/CountProvider";
import TaskListItem from "../../Table/task/TaskListItem";
import CheckListItem from "../../Table/checklist/CheckListItem";
const AddTaskItem = ({ toggleShow, showModal, setShowModal, flowGroup , flow}) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({ ...flowGroup });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitEdit = () => {
    // var form_data = new FormData();

    // for (var key in data) {
    //   form_data.append(key, data[key]);
    // }

    var config = {
      method: "post",
      url: `${ApiSupervisor}v1/task/taskApi/addTaskItem/`,
      data: {
        name : data.name , 
        id : flow._id , 
        day : flow.dayDefault , 
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config).then((res) => {
      console.log(config.body);
      console.log(res.data.datat);
      setLoad(!load);
      toggleShow();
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
            <MDBModalBody >
              <div className="d-flex justify-content-between">
                 <MDBInput
                label="نام آیتم "
                value={data.name}
                type="text"
                name="name"
                onChange={changeHandler}
                className="my-1 w-full"
              />
              <MDBBtn className="ml-2" onClick={submitEdit}>
                ذخیره کردن
              </MDBBtn>
              </div>
              <div>
                  < TaskListItem flow={flow} />
              </div>
             
            </MDBModalBody>
            {/* <MDBModalFooter>
              <MDBBtn className="ml-2" onClick={submitEdit}>
                ذخیره کردن
              </MDBBtn>
              <MDBBtn color="secondary" onClick={toggleShow}>
                انصراف
              </MDBBtn>
            </MDBModalFooter> */}
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default AddTaskItem;
