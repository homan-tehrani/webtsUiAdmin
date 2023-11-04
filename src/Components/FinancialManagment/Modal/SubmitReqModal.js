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
} from "mdb-react-ui-kit";
import { useState } from "react";

const SubmitReqModal = ({
  toggleShow,
  showModal,
  setShowModal,
  submitReqHandler,
}) => {
  const [data, setData] = useState({ name: "", code: "", description: "" });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitHandler = () => {
    setData({ name: "", code: "", description: "" });
    submitReqHandler(data);
  };

  return (
    <MDBModal tabIndex="-1" show={showModal} setShow={setShowModal}>
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalHeader className="bg-primary">
            <MDBModalTitle>ثبت واریز مالی</MDBModalTitle>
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
              label="نام"
              name="name"
              type="text"
            />
            <MDBInput
              className="mb-2"
              value={data.code}
              onChange={changeHandler}
              label="کد پیگیری"
              name="code"
              type="phone"
            />
            <MDBTextArea
              value={data.description}
              onChange={changeHandler}
              label="توضیحات"
              name="description"
              rows={4}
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

export default SubmitReqModal;
