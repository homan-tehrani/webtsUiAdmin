import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBTextArea,
  MDBInput,
  MDBFile,
} from "mdb-react-ui-kit";
import { useState, useEffect } from "react";
import { ApiSupervisor } from "../../../Api/Api";
import axios from "axios";
import { toast } from "react-toastify";
import { useCountState } from "../../../../providers/CountProvider";

const AddTask = ({
  toggleShow,
  showModal,
  setShowModal,
  workFlow_id,
  workFlowName,
}) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [data, setData] = useState({
    name: "",
    weight: "",
    description: "",
    dayDefault: "",
    functionName: "",
  });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  console.log(workFlowName);
  const submitHandler = () => {
    setData({ name: "", dayDefault: "", functionName: "" , weight:"" , description:""});
    console.log(data);
    var config = {
      method: "post",
      url: `${ApiSupervisor}v1/task/taskApi/addTask/`,
      data: {
        name: data.name,
        weight: data.weight,
        description: data.description,
        dayDefault: data.dayDefault,
        functionName: data.functionName,
        workFlowName: workFlowName,
        workFlow_id: workFlow_id,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => {
        toast.success(res.data.message);
        setLoad(!load);
      })

      .catch((error) => {
        toast.error(error.response.data.message);
        console.log(error);
      });
    toggleShow();
  };

  return (
    <MDBModal tabIndex="-1" show={showModal} setShow={setShowModal}>
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalHeader className="bg-primary">
            <MDBModalTitle>افزودن جریان</MDBModalTitle>
            <MDBBtn
              className="btn-close btn-close-white"
              color="none"
              onClick={toggleShow}
            ></MDBBtn>
          </MDBModalHeader>
          <MDBModalBody>
            <MDBInput
              className="mb-2"
              value={data.name}
              onChange={changeHandler}
              label="نام تسک"
              name="name"
              type="text"
            />
            <MDBInput
              className="mb-2"
              value={data.dayDefault}
              onChange={changeHandler}
              label="dayDefault"
              name="dayDefault"
              type="number"
            />
            <MDBInput
              className="mb-2"
              value={data.functionName}
              onChange={changeHandler}
              label="functionName"
              name="functionName"
              type="text"
            />
            <MDBInput
              className="mb-2"
              value={data.weight}
              onChange={changeHandler}
              label="وزن"
              name="weight"
              type="number"
            />
            <MDBInput
              className="mb-2"
              value={data.description}
              onChange={changeHandler}
              label="توضیحات "
              name="description"
              type="text"
            />
          </MDBModalBody>
          <MDBModalFooter>
            <MDBBtn onClick={submitHandler}>ثبت</MDBBtn>
            <MDBBtn color="secondary" onClick={toggleShow}>
              انصراف
            </MDBBtn>
          </MDBModalFooter>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};
export default AddTask;
