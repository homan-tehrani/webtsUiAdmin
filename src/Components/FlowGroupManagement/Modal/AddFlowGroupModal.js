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

const AddFlowGroupModal = ({ toggleShow, showModal, setShowModal }) => {
  const token = localStorage.getItem("TOKEN");
  const [data, setData] = useState({
    flowGroupName: "",
    type: "",
    refName: "",
  });

  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    var config = {
      method: "get",
      url: `${ApiWorkFlow}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        // setFlowOptions(res.data.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, []);

  const submitHandler = () => {
    setData({ flowGroupName: "", type: "", refName: "" });
    var config = {
      method: "post",
      url: `${ApiWorkFlow}v1/team/teamAdminApi/addTeamAdmin/`,
      // data: {
      //   name: data.name,
      //   description: data.description,
      //   workFlow_id: parseInt(data.workflow_id),
      // },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        res.code == 200
          ? toast.success("گروه جریانی با موفقیت اضافه شد")
          : toast.error("خطا در افزودن گروه جریانی");
      })
      .catch((error) => toast.error("خطا در افزودن گروه جریانی"));
    toggleShow();
  };

  return (
    <MDBModal tabIndex="-1" show={showModal} setShow={setShowModal}>
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalHeader className="bg-primary">
            <MDBModalTitle>افزودن گروه جریان</MDBModalTitle>
            <MDBBtn
              className="btn-close btn-close-white"
              color="none"
              onClick={toggleShow}
            ></MDBBtn>
          </MDBModalHeader>
          <MDBModalBody>
            <MDBFile label="لوگو گروه جریانی" className="mb-2 rounded-5" />
            <MDBInput
              className="mb-2"
              value={data.name}
              onChange={changeHandler}
              label="نام گروه جریانی"
              name="flowGroupName"
              type="text"
            />
            <MDBInput
              className="mb-2"
              value={data.name}
              onChange={changeHandler}
              label="نوع"
              name="type"
              type="text"
            />
            <MDBInput
              className="mb-2"
              value={data.name}
              onChange={changeHandler}
              label="نام ارجاع"
              name="refName"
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

export default AddFlowGroupModal;
