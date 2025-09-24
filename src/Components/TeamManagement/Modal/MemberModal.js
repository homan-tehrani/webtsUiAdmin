import axios from "axios";

import {
  MDBBtn,
  MDBCheckbox,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalHeader,
  MDBModalTitle,
} from "mdb-react-ui-kit";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ApiWorkFlow } from "../../Api/Api";
import MembersList from "../Table/MembersList";

const MemberModal = ({ toggleShow, showModal, setShowModal, team }) => {
  const token = localStorage.getItem("TOKEN");
  const [userId, setUserId] = useState("");
  const [isLeader, setIsLeader] = useState(false);
  const [teamMembers, setTeamMembers] = useState([]);
  const [updateCounter, setUpdateCounter] = useState(0);

  useEffect(() => {
    const config = {
      method: "get",
      url: `https://auth.basynergy.ir/user/users/getUsers/`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config).then((res) => {
      setTeamMembers(res.data.data);
    });
  }, []);

  const submitHandler = () => {
    var config = {
      method: "post",
      url: `${ApiWorkFlow}v1/teamMember/teamMemberAdminApi/assignMemberToTeam/`,
      data: {
        user_id: userId,
        team_id: team.id,
        isLeader: isLeader ? 1 : 0,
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
                <div>
                  <select
                    className="form-select mt-1"
                    name="fieldTypeId"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                  >
                    <option selected hidden>
                      <p className="mx-2">کاربر</p>
                    </option>
                    {teamMembers?.map((item) => (
                      <option value={item.id}>
                        <p className="mx-2">{item.name}</p>
                      </option>
                    ))}
                  </select>
                </div>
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
