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
import { ApiWorkFlow } from "../../Api/Api";
import { toast } from "react-toastify";
import MembersList from "../Table/MembersList";

const MemberModal = ({ toggleShow, showModal, setShowModal, team }) => {
  const token = localStorage.getItem("TOKEN");
  const [tel, setTel] = useState("");

  const submitHandler = () => {
    var config = {
      method: "post",
      url: `${ApiWorkFlow}v1/teamMember/teamMemberAdminApi/assignMemberToTeam/`,
      data: {
        phone: tel,
        team_id: team.id,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) =>
        res.data.code == 200
          ? toast.success(res.data.message)
          : toast.error(res.data.message)
      )
      .catch((error) => toast.error("خطا در اتصال"));
  };
  return (
    <MDBModal tabIndex="-1" show={showModal} setShow={setShowModal}>
      <MDBModalDialog centered size="xl">
        <MDBModalContent>
          <MDBModalHeader className="bg-primary">
            <MDBModalTitle className="text-white">اعضای تیم</MDBModalTitle>
            <MDBBtn
              className="btn-close btn-close-white"
              color="none"
              onClick={toggleShow}
            ></MDBBtn>
          </MDBModalHeader>
          <MDBModalBody className="col-12">
            <div className="d-flex">
              <MDBInput
                className="me-4"
                label="شماره تماس"
                value={tel}
                type="number"
                onChange={(e) => setTel(e.target.value)}
              />
              <MDBBtn className="mx-1" onClick={submitHandler}>
                افزودن
              </MDBBtn>
            </div>
            <MembersList id={team.id} />
          </MDBModalBody>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};

export default MemberModal;
