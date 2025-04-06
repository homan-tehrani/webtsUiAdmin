import axios from "axios";

import {
  MDBBtn,
  MDBCheckbox,
  MDBInput,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalHeader,
  MDBModalTitle,
} from "mdb-react-ui-kit";

import { useState } from "react";
import { toast } from "react-toastify";
import { ApiWorkFlow } from "../../Api/Api";
import MembersList from "../Table/MembersList";

const MemberModal = ({ toggleShow, showModal, setShowModal, team }) => {
  const token = localStorage.getItem("TOKEN");
  const [tel, setTel] = useState("");
  const [isLeader, setIsLeader] = useState(false);
  const [updateCounter, setUpdateCounter] = useState(0);

  const submitHandler = () => {
    var config = {
      method: "post",
      url: `${ApiWorkFlow}v1/teamMember/teamMemberAdminApi/assignMemberToTeam/`,
      data: {
        phone: tel,
        team_id: team.id,
        isLeader,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => {
        toast.success(res.data.message);
        setUpdateCounter(updateCounter + 1);
      })
      .catch((error) => toast.error(error.response.data.message));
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
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "start",
                  alignItems: "center",
                  gap: 35,
                }}
              >
                <MDBInput
                  className="me-4"
                  label="شماره تماس"
                  value={tel}
                  type="number"
                  onChange={(e) => setTel(e.target.value)}
                />
                <div>
                  <MDBCheckbox
                    name="flexCheck"
                    value={isLeader}
                    onChange={() => setIsLeader(!isLeader)}
                    label="سرتیم"
                  />
                </div>
              </div>
              <MDBBtn className="mx-1" onClick={submitHandler}>
                افزودن
              </MDBBtn>
            </div>
            <MembersList
              id={team.id}
              updateCounter={updateCounter}
              setUpdateCounter={setUpdateCounter}
            />
          </MDBModalBody>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};

export default MemberModal;
