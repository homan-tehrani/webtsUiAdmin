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

const EditTeamModal = ({ toggleShow, showModal, setShowModal, team }) => {
  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog centered>
          <MDBModalContent>
            <MDBModalHeader>
              <MDBModalTitle>مشاهده اطلاعات تیم </MDBModalTitle>
              <MDBBtn color="warning" className="mx-4">
                ویرایش
              </MDBBtn>
              <MDBBtn
                className="btn-close btn-close-white"
                color="none"
                onClick={toggleShow}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody className="d-flex justify-content-center mt-1"></MDBModalBody>
              
            <MDBModalFooter>
              <MDBBtn className="ml-2">ذخیره کردن</MDBBtn>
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

export default EditTeamModal;
