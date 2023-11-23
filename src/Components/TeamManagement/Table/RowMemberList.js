import { useState } from "react";
import { MDBBtn, MDBInput } from "mdb-react-ui-kit";
import axios from "axios";
import { toast } from "react-toastify";
import { ApiWorkFlow } from "../../Api/Api";


const RowMemberList = ({ item,updateCounter,setUpdateCounter }) => {
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(false);

  const removeHandler = () => {
    var config = {
      method: "put",
      url: `${ApiWorkFlow}v1/teamMember/teamMemberAdminApi/removeMemberToTeam/`,
      data: {
        id: item.id,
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
      .catch((error) => toast.error(error.response.data));
    setUpdateCounter(updateCounter + 1);
  };

  return !editClicked ? (
    <tr key={item.id} className="border-bottom">
      <td className="col-4">{item.user_id.name}</td>
      <td className="col-4">{item.user_id.phone}</td>
      <td className="col-4">
        <MDBBtn size="sm" onClick={() => setEditClicked(true)}>
          ویرایش
        </MDBBtn>
        <MDBBtn className="bg-danger" size="sm" onClick={removeHandler}>
          حذف
        </MDBBtn>
      </td>
    </tr>
  ) : (
    <tr key={item.id} className="border-bottom   border-danger rounded-9 ">
      <td className="col-4">
        <MDBInput size="sm" label={item.user_id.name} />
      </td>
      <td className="col-4">
        <MDBInput size="sm" label={item.user_id.phone} />
      </td>
      <td className="col-4">
        <MDBBtn
          className="bg-warning"
          size="sm"
          onClick={() => setEditClicked(false)}
        >
          ذخیره
        </MDBBtn>
        <MDBBtn className="bg-danger" size="sm" onClick={removeHandler}>
          حذف
        </MDBBtn>
      </td>
    </tr>
  );
};

export default RowMemberList;
