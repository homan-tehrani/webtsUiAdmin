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
} from "mdb-react-ui-kit";
import { workflow } from "../../Api/Api";
import axios from "axios";
import { useState } from "react";

const EditFlowModal = ({
  toggleShow,
  showModal,
  setShowModal,
  flow,
  setEdited,
}) => {

  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({
    name: flow.name,
    weight: flow.weight,
    logo: flow.logo,
  });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const submitEdit = () => {
    var config = {
      method: "put",
      url: `${workflow}/v1/WorkFlow/workFlow/WorkFlowApi/editWorkFlow/`,
      data: {
        id: flow.id,
        name: data.name,
        weight: parseInt(data.weight),
        logo: data.logo,
        status: flow.status,
      },
      headers: {
        "Content-Type": "application/json",

        Authorization: `Bearer ${token}`,
      },
    };

    axios(config).then((res) => {
      console.log(config.body);
      setEdited(true);
      toggleShow()
    });
  };

  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog centered>
          <MDBModalContent>
            <MDBModalHeader>
              <MDBModalTitle>مشاهده اطلاعات تیم </MDBModalTitle>
              <MDBBtn
                color="warning"
                className="mx-4"
                onClick={() => setEditClicked(!editClicked)}
              >
                ویرایش
              </MDBBtn>
              <MDBBtn
                className="btn-close btn-close-white"
                color="none"
                onClick={toggleShow}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              <MDBInput
                disabled
                label="نام گروه جریان"
                value={data.name}
                type="text"
                name="name"
                onChange={changeHandler}
              />
              <MDBInput
                disabled={editClicked}
                label="وزن"
                value={data.weight}
                type="number"
                name="weight"
                onChange={changeHandler}
                className="mt-2 mb-2"
              />
              <MDBFile
                disabled={editClicked}
                label="لوگو گروه جریان"
                value={data.logo}
                name="logo"
                onChange={changeHandler}
              />
            </MDBModalBody>
            <MDBModalFooter>
              <MDBBtn className="ml-2" onClick={submitEdit}>
                ذخیره کردن
              </MDBBtn>
              <MDBBtn color="secondary" onClick={toggleShow}>
                انصراف
              </MDBBtn>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default EditFlowModal;
