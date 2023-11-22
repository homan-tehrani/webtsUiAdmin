import { useState, useEffect } from "react";
import {
  MDBBtn,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
  MDBSpinner,
} from "mdb-react-ui-kit";
import { ApiFinancial } from "../../../Api/Api";
import axios from "axios";
import { useParams } from "react-router-dom";

const ProjectDepositList = (props) => {
  const token = localStorage.getItem("TOKEN");
  const [list, setlist] = useState([
    ["title","project1", "project2", "project3", "project4", "project5"],
    ["هفته اول", "123", "123", "123", "123", "123"],
    ["هفته دوم", "123", "123", "123", "123", "123"],
  ]);
  //
  // useEffect(() => {
  //   const param = `projectGroupId=${id}`;
  //   var config = {
  //     method: "get",
  //     url: `${ApiFinancial}/v1/project/projectDeposit/projectDepositApi/projectDeposits/?${param}`,
  //     headers: {
  //       Authorization: `Bearer ${token}`,
  //     },
  //   };

  //   axios(config).then((res) => setlist(res.data.data));
  // }, []);

  // if (!list) {
  //   return (
  //     <MDBBtn disabled className="d-flex mt-4 bg-info text-black">
  //       <MDBSpinner size="sm" role="status" tag="span" className="me-2" />
  //       در حال بارگذاری لیست تیم ها
  //     </MDBBtn>
  //   );
  // }

  return (
    <>
      <MDBBtn className="mb-3">افزودن فیلتر</MDBBtn>
      <div className={"wrapper__table-operation"}>
        <div className={"d-flex justify-content-center  flex-column"}>
          <MDBTable align="middle">
            <MDBTableHead className={"wrapper__thead"}>
              <tr>
                <th scope="col">#</th>
                {list[0].map((hItem, index) => {
                  return (
                    <th scope="col" key={index}>
                      {hItem}
                    </th>
                  );
                })}
              </tr>
            </MDBTableHead>
            <MDBTableBody>
              {list ? (
                list.slice(1).map((item, index) => (
                  <tr
                    className={"wrapper__tbody-body border-bottom"}
                    key={index}
                  >
                    <td>{index + 1}</td>
                    
                    {item.map((innerItem, innerIndex) => {
                      return (
                        <th scope="col" key={innerIndex}>
                          {innerItem}
                        </th>
                      );
                    })}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10}>ایتیمی یافت نشد</td>
                </tr>
              )}
            </MDBTableBody>
          </MDBTable>
        </div>
      </div>
    </>
  );
};

export default ProjectDepositList;
