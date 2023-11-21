import { useState, useEffect } from "react";
import {
  MDBBtn,
  MDBIcon,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
  MDBSpinner,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../../providers/CountProvider";
import { ApiFinancial, ApiWorkFlow } from "../../../Api/Api";
import axios from "axios";
import { useParams } from "react-router-dom";

const DepositList = ({addCounter}) => {
  const token = localStorage.getItem("TOKEN");
  const { stateModalContent, stateItemLiset, stateModalUser } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [toggleModalUser, setToggleModalUser] = stateModalUser;
  const { id } = useParams();
  const [list, setlist] = useState("");

  useEffect(() => {
    const param = `projectGroupId=${id}`;
    var config = {
      method: "get",
      url: `${ApiFinancial}/v1/project/projectDeposit/projectDepositApi/projectDeposits/?${param}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config).then((res) => setlist(res.data.data));
  }, [addCounter]);

  if (!list) {
    return (
      <MDBBtn disabled className="d-flex mt-4 bg-info text-black">
        <MDBSpinner size="sm" role="status" tag="span" className="me-2" />
        در حال بارگذاری لیست تیم ها
      </MDBBtn>
    );
  }

  return (
    <div className={"wrapper__table-operation"}>
      <div className={"d-flex justify-content-center  flex-column"}>
        <MDBTable align="middle">
          <MDBTableHead className={"wrapper__thead"}>
            <tr>
              <th className="col-1">#</th>
              <th className="col-1" scope="col">مبلغ</th>
              <th scope="col">توضیحات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {list ? (
              list.map((item, index) => (
                <tr className={"wrapper__tbody-body border-bottom"} key={index}>
                  <td>{index + 1}</td>
                  <td>{item.price}</td>
                  <td>{item.description}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3}>ایتیمی یافت نشد</td>
              </tr>
            )}
          </MDBTableBody>
        </MDBTable>
      </div>
    </div>
  );
};

export default DepositList;
