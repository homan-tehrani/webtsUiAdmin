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
} from "mdb-react-ui-kit";
import { useState, useEffect } from "react";
import { ApiSupervisor } from "../../../Api/Api";
import axios from "axios";

import { toast } from "react-toastify";

import  { useCountState } from '../../../../providers/CountProvider'

const AddCheckList = ({ toggleShow, showModal, setShowModal, workflow_id , workFlowName}) => {

  const token = localStorage.getItem("TOKEN");
  const [data, setData] = useState({
    name: "",
  });
    const { stateLoad } = useCountState()
  const [load, setLoad] = stateLoad 
  const submitHandler = () => {
    var config = {
      method: "post",
      url: `${ApiSupervisor}v1/checkList/checkListApi/addChecklist/`,
      data: {
        name: data.name,
        workFlowName: workFlowName ,
        workFlow_id: workflow_id,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => {
        toast.success(res.data.message);
        setLoad( !load );
        toggleShow();
      })

      .catch((error) => {
        toast.error(error.response.data.message);
        console.log(error);
      })    
  };
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  return (
    <MDBModal tabIndex="-1" show={showModal} setShow={setShowModal}>
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalHeader className="bg-primary">
            <MDBModalTitle>افزودن گروه</MDBModalTitle>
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
              label="نام گروه"
              name="name"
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
export default AddCheckList;