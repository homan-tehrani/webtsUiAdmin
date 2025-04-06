import axios from "axios";
import {
  MDBSpinner,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
} from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import { ApiWorkFlow } from "../../Api/Api";
import RowMemberList from "./RowMemberList";

const MembersList = ({ id, updateCounter, setUpdateCounter }) => {
  const token = localStorage.getItem("TOKEN");
  const [members, setMembers] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/teamMember/teamMemberAdminApi/getMemberGroupAdmin/?team_id=${id}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => setMembers(res.data.data))
      .finally(() => setLoading(false));
    console.log(updateCounter);
  }, [updateCounter]);

  if (loading) {
    return <MDBSpinner size="sm" role="status" tag="span" color="primary" />;
  }

  return members.length ? (
    <div className="wrapper__table-operation mt-4">
      <div className="d-flex justify-content-center flex-column">
        <MDBTable responsive align="middle">
          <MDBTableHead className="wrapper__thead">
            <tr>
              <th scope="col">نام</th>
              <th scope="col">شماره تلفن</th>
              <th scope="col">سرتیم</th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody className="wrapper__tbody-body">
            {members.map((item, index) => {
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
  ) : (
    <div style={{ marginTop: 40 }}>هنوز کاربری اضافه نشده است</div>
  );
};

export default MembersList;
