import {
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBBtn,
  MDBSpinner,
} from "mdb-react-ui-kit";
import RowMemberList from "./RowMemberList";
import { useEffect } from "react";
import { ApiWorkFlow } from "../../Api/Api";
import axios from "axios";
import { useState } from "react";

const MembersList = ({ id, updateCounter, setUpdateCounter }) => {
  const token = localStorage.getItem("TOKEN");
  const [members, setMembers] = useState("");

  useEffect(() => {
    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/teamMember/teamMemberAdminApi/getMemberGroupAdmin/?team_id=${id}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config).then((res) => setMembers(res.data.data));
    console.log(updateCounter)
  }, [updateCounter]);

  if (!members || members.length == 0) {
    return <MDBSpinner size="sm" role="status" tag="span" color="primary" />;
  }

  return (
    <div className="wrapper__table-operation mt-4">
      <div className="d-flex justify-content-center flex-column">
        <MDBTable responsive align="middle">
          <MDBTableHead className="wrapper__thead">
            <tr>
              <th scope="col">نام</th>
              <th scope="col">شماره تلفن</th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody className="wrapper__tbody-body">
            {members &&
              members.map((item, index) => {
                return (
                  <RowMemberList
                    item={item}
                    updateCounter={updateCounter}
                    setUpdateCounter={setUpdateCounter}
                  />
                );
              })}
          </MDBTableBody>
        </MDBTable>
      </div>
    </div>
  );
};

export default MembersList;
