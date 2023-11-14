import { useState } from "react";
import { MDBBtn, MDBInput } from "mdb-react-ui-kit";

const RowMemberList = ({ item }) => {
    console.log(item.user_id)
  const [editClicked, setEditClicked] = useState(false);

  return !editClicked ? (
    <tr key={item.id} className="border-bottom">
      <td>{item.user_id.name}</td>
      <td>{item.user_id.phone}</td>
      <td>
        <MDBBtn
          className="bg-warning"
          size="sm"
          onClick={() => setEditClicked(true)}
        >
          ویرایش
        </MDBBtn>
        <MDBBtn className="bg-danger" size="sm" onClick={""}>
          حذف
        </MDBBtn>
      </td>
    </tr>
  ) : (
    <tr key={item.id} className="border-bottom">
      <td>
        <MDBInput label={item.user_id.name} />
      </td>
      <td>
        <MDBInput label={item.user_id.phone} />
      </td>
      <td>
        <MDBBtn
          className="bg-warning"
          size="sm"
          onClick={() => setEditClicked(true)}
        >
          ذخیره
        </MDBBtn>
        <MDBBtn className="bg-danger" size="sm" onClick={""}>
          حذف
        </MDBBtn>
      </td>
    </tr>
  );
};

export default RowMemberList;
