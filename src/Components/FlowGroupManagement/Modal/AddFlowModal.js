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
import { ApiWorkFlow } from "../../Api/Api";
import axios from "axios";
import { toast } from "react-toastify";

const AddFlowModal = ({ toggleShow, showModal, setShowModal }) => {
  const token = localStorage.getItem("TOKEN");
  const [data, setData] = useState({ name: "", weight: "", logo: "" });

  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  // useEffect(() => {
  //   var config = {
  //     method: "get",
  //     url: `${workflow}`,
  //     headers: {
  //       Authorization: `Bearer ${token}`,
  //     },
  //   };
  //   axios(config)
  //     .then(function (res) {
  //       // setFlowOptions(res.data.data);
  //     })
  //     .catch(function (error) {
  //       console.log(error);
  //     });
  // }, []);

  const submitHandler = () => {
    setData({ name: "", weight: "", logo: "" });
    console.log(data);
    var config = {
      method: "put",
      url: `${ApiWorkFlow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/editWorkFlow/`,
      // url:"https://workflow.sirafgroup.com/v1/WorkFlow/Project_workFlow/Project_workFlowApi/editWorkFlow/",
      data: {
        name: data.name,
        weight: data.weight,
        logo: data.logo,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        res.code == 200
          ? toast.success(" جریان با موفقیت اضافه شد")
          : toast.error("خطا در افزودن  جریان");
      })
      .catch((error) => toast.error("خطا در افزودن  جریان"));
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
            <MDBFile
              label="لوگو"
              className="mb-2 rounded-5"
              onChange={(e) => setData({ ...data, logo: e.target.value })}
            />
            <MDBInput
              className="mb-2"
              value={data.name}
              onChange={changeHandler}
              label="نام گروه جریان"
              name="name"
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

export default AddFlowModal;
