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

const RemoveFlowGroupModal = ({ toggleShow, showModal, setShowModal,flowGroup }) => {
  // api delete slected flowGroup
  return (
    <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalHeader className="bg-danger">
            <MDBModalTitle>حذف کردن گروه جریانی</MDBModalTitle>
            <MDBBtn
              className="btn-close btn-close-white"
              color="none"
              onClick={toggleShow}
            ></MDBBtn>
          </MDBModalHeader>
          <MDBModalBody className="d-flex justify-content-center mt-1">
            آیا از حذف کردن این گروه جریانی مطمئن هستید ؟
          </MDBModalBody>

          <MDBModalFooter>
            <MDBBtn className="ml-2" color="danger">
              بله رد کن
            </MDBBtn>
            <MDBBtn color="secondary" onClick={toggleShow}>
              انصراف
            </MDBBtn>
          </MDBModalFooter>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};

export default RemoveFlowGroupModal;
