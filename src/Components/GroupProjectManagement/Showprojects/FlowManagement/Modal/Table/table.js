import axios from "axios";
import { MDBBtn, MDBTable, MDBTableBody, MDBTableHead } from "mdb-react-ui-kit";
import React, { useEffect, useState } from "react";
import { CgCheck } from "react-icons/cg";
import { toast } from "react-toastify";
import { useCountState } from "../../../../../../providers/CountProvider";
const Table = ({ workFlow_id, setUpdateCounter, updateCounter }) => {
  const { stateItemLisetTime, stateModalUser } = useCountState();
  const [itemLisetTime, setItemLisetTime] = stateItemLisetTime;
  const [openConfirm, setOpenConfirm] = useState(null);
  const [data, setData] = useState([]);
  const token = localStorage.getItem("TOKEN");

  useEffect(() => {
    const config = {
      method: "get",
      url: `https://workflow.basynergy.ir/v1/WorkFlow/User_Project_WorkFlow/User_Project_WorkFlowApi/getUserProjectWorkflow/`,
      params: {
        projectWorkflow_id: workFlow_id,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        setData(res.data.data);
      })
      .catch(function (error) {
        toast.error(error.response?.data?.message);
      });
  }, [workFlow_id, token]);

  const handleDeleteClick = (index) => {
    setOpenConfirm(index);
  };

  const handleDelete = (id) => {
    const config = {
      method: "delete",
      url: `https://workflow.basynergy.ir/v1/WorkFlow/User_Project_WorkFlow/User_Project_WorkFlowApi/deassignTeamMemberToUserProjectFlow/`,
      params: {
        id: id,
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

  if (!data) return null;

  console.log(data, "dabksjdf");

  return (
    <div className={"wrapper__table-operation"}>
      <div className={"d-flex justify-content-center  flex-column"}>
        <MDBTable align="middle">
          <MDBTableHead className={"wrapper__thead"}>
            <tr>
              <th scope="col"> نام</th>
              <th scope="col"> سرتیم </th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {data && data !== "" && data.length !== 0 ? (
              data?.map((item, index) => (
                <tr className={"wrapper__tbody-body border-bottom"} key={index}>
                  <td>{item?.user?.name}</td>
                  <td>
                    {item?.user?.isLeader ? (
                      <CgCheck
                        style={{
                          width: "17px",
                          height: "17px",
                          backgroundColor: "#4ade80",
                          color: "#fff",
                          cursor: "pointer",
                          borderRadius: "50%",
                        }}
                      />
                    ) : null}
                  </td>
                  <td
                    style={{
                      position: "relative",
                    }}
                  >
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
                            onClick={() => handleDelete(item?.id)}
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
