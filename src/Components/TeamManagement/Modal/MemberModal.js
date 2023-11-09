import axios from "axios";

import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBInput,
  MDBRow,
  MDBCol,
} from "mdb-react-ui-kit";

import { useState } from "react";
import { workflow } from "../../Api/Api";
import { toast } from "react-toastify";

const MemberModal = ({ toggleShow, showModal, setShowModal }) => {
  const token = localStorage.getItem("TOKEN");
  const [tel, setTel] = useState("");

  const submitHandler = () => {
    const param = `tel=${tel}`;
    var config = {
      method: "post",
      url: `${workflow}v1/teamMember/teamMemberAdminApi/assignMemberToTeam/?${param}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config).then((res) =>
      res.status == 200
        ? toast.success("عضو جدید با موفقیت به تیم اضافه شد")
        : toast.error("خطا در افزودن عضو")
    );
  };
  return (
    <MDBModal tabIndex="-1" show={showModal} setShow={setShowModal}>
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalHeader>
            <MDBModalTitle>اعضای تیم</MDBModalTitle>
            <MDBBtn
              className="btn-close btn-close-white"
              color="none"
              onClick={toggleShow}
            ></MDBBtn>
          </MDBModalHeader>
          <MDBModalBody className="col-12">
            <MDBRow>
              <MDBCol className="col-9">
                <MDBInput
                  label="شماره تماس"
                  value={tel}
                  type="number"
                  onChange={(e) => setTel(e.target.value)}
                />
              </MDBCol>
              <MDBCol className="col-3">
                <MDBBtn onClick={submitHandler}>افزودن</MDBBtn>
              </MDBCol>
            </MDBRow>
            {/* form member team -> no api  */}
          </MDBModalBody>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};

export default MemberModal;
