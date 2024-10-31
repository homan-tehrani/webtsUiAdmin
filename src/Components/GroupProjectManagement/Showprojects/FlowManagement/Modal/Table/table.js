import axios from "axios";
import { MDBBtn, MDBTable, MDBTableBody, MDBTableHead } from "mdb-react-ui-kit";
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useCountState } from "../../../../../../providers/CountProvider";
import { ApiWorkFlow } from "../../../../../Api/Api";
const Table = ({ data, workFlow_id , setUpdateCounter ,  updateCounter}) => {
  const { projectId, catType } = useParams();
  const { stateItemLisetTime, stateModalUser } = useCountState();
  const [itemLisetTime, setItemLisetTime] = stateItemLisetTime;
  const [openConfirm, setOpenConfirm] = useState(null);


  const handleDeleteClick = (index) => {
    setOpenConfirm(index);
  };
  const handleDelete = (id) => {
    const token = localStorage.getItem("TOKEN");
    var config = {};
    config = {
      method: "delete",
      url: `${ApiWorkFlow}v1/WorkFlow/User_Project_WorkFlow/User_Project_WorkFlowApi/deleteUserProjectFlow/`,
      data: {
        project_workFlow_id: workFlow_id,
        user_id: id,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        toast.success(res.data.message);
        setUpdateCounter(updateCounter + 1);
        setOpenConfirm(!openConfirm);
      })
      .catch(function (error) {
        console.log(error);
        setOpenConfirm(!openConfirm);
        toast.error(error.response?.data?.message);
      });
  };
  const handleCancelDelete = () => {
    setOpenConfirm(!openConfirm);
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
                  <td>{item.team.name}</td>
                  <td>{item.description}</td>

                  <td>{item.team.createAt}</td>
                  <td style={{
                        position: "relative",
                      }} >
                    <MDBBtn
                      size="sm"
                      className="bg-danger"
                      
                      onClick={() => handleDeleteClick(index)}
                    >
                      حذف
                    </MDBBtn>
                    {openConfirm === index && (
                      <div
                        style={{
                          position: "absolute",
                          backgroundColor: "white",
                          padding: "10px",
                          border: "1px solid #ccc",
                          borderRadius: "5px",
                          top: "55px",
                          zIndex: 1,
                        }}
                      >
                        آیا از حذف کردن مطمئن هستید؟
                        <div style={{ marginTop: "10px" }}>
                          <MDBBtn
                            size="sm"
                            className="bg-danger"
                            onClick={() => handleDelete( item.team.members[0].id)}
                          >
                            بله
                          </MDBBtn>
                          <MDBBtn
                            size="sm"
                            color="secondary"
                            onClick={handleCancelDelete}
                          >
                            خیر
                          </MDBBtn>
                        </div>
                      </div>
                    )}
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
      </div>
    </div>
  );
};

export default Table;
