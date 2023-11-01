import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
} from "mdb-react-ui-kit";

const RemoveReqModal = ({
  toggleShow,
  showModal,
  setShowModal,
  removeReqHandler,
}) => {
  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog centered>
          <MDBModalContent>
            <MDBModalHeader className="bg-danger">
              <MDBModalTitle>رد کردن درخواست</MDBModalTitle>
              <MDBBtn
                className="btn-close btn-close-white"
                color="none"
                onClick={toggleShow}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody className="d-flex justify-content-center mt-1">
              آیا از رد کردن این درخواست مطمئن هستید ؟
            </MDBModalBody>

            <MDBModalFooter>
              <MDBBtn
                className="ml-2"
                color="danger"
                onClick={removeReqHandler}
              >
                بله رد کن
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

export default RemoveReqModal;
