import React , {useEffect , useState} from "react";
import {
  MDBBtn,
  MDBIcon,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
} from "mdb-react-ui-kit";
import { ApiWorkFlow } from "../../../../../Api/Api";
import axios from "axios";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { useCountState } from "../../../../../../providers/CountProvider";
import Modal from "./Modal/modal";
const Table = ({ data }) => {
  const { projectId, catType } = useParams();
  const { stateModalTime, stateItemLisetTime, stateModalUser } =
    useCountState();
  const [toggleModalTime, setToggleModalTime] = stateModalTime;
  const [itemLisetTime, setItemLisetTime] = stateItemLisetTime;

  const deleteHandler = (uresId) => {
    var config = {};
    const token = localStorage.getItem("TOKEN");
    console.log(uresId);
    config = {
      method: "delete",
      url: `${ApiWorkFlow}v1/WorkFlow/User_Project_WorkFlow/User_Project_WorkFlowApi/deleteUserProjectFlow/`,
      data: {
        project_workFlow_id: projectId,
        user_id: uresId,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => {
        toast.success(res.data.message);
        // setUpdateCounter(updateCounter + 1);
        // setSelectFilter("");
      })
      .catch(function (error) {
        console.log(error);
      });
  };



  return (
    <div className={"wrapper__table-operation"}>
      <div className={"d-flex justify-content-center  flex-column"}>
        <MDBTable align="middle">
          <MDBTableHead className={"wrapper__thead"}>
            <tr>
              <th scope="col"> نام</th>
              <th scope="col"> توضیحات </th>
              <th scope="col">تاریخ ایجاد </th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {data && data !== "" && data.length !== 0 ? (
              data?.map((item, index) => (
                <tr className={"wrapper__tbody-body border-bottom"} key={index}>
                  <td>{item.name}</td>
                  <td>{item.description}</td>

                  <td>{item.createAt}</td>
                  <td>
                    <MDBBtn
                      size="sm"
                      onClick={function (event) {
                        setToggleModalTime(!toggleModalTime);
                        setItemLisetTime([
                          "Time-management",
                          item.id,
                          // item.teams,
                          // item.workFlow_id.id,
                        ]);
                      }}
                    >
                      مدیریت زمان بندی
                    </MDBBtn>
                    {/* <MDBBtn
                      size="sm"
                      className="bg-danger"
                      onClick={() => deleteHandler(item.members[0].id)}
                    >
                      حذف
                    </MDBBtn> */}
                    <MDBBtn
                      size="sm"
                      className="bg-danger"
                      onClick={function (event) {
                        setToggleModalTime(!toggleModalTime);
                        setItemLisetTime([
                          "delete",
                          item.id,
                          // item.teams,
                          // item.workFlow_id.id,
                        ]);
                      }}
                    >
                      حذف
                    </MDBBtn>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4}>ایتیمی یافت نشد</td>
              </tr>
            )}
          </MDBTableBody>
        </MDBTable>
        <Modal />
      </div>
    </div>
  );
};

export default Table;
