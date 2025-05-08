import axios from "axios";
import {
  MDBBtn,
  MDBSpinner,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
} from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useCountState } from "../../../../../providers/CountProvider";
import { ApiWorkFlow } from "../../../../Api/Api";
import ModalTime from "../Modal/Modal/ModalTime";
const Table = ({ updateCounter }) => {
  const { stateModalContent, stateItemLiset, stateModalUser, stateModalTime } =
    useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [toggleModalTime, setToggleModalTime] = stateModalTime;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [data, setData] = useState("");
  const { projectId } = useParams();

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");
    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/showProjectWorkFlow/?project_id=${projectId}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => setData(res.data.data))
      .catch(function (error) {
        toast.error(error.response?.data?.message);
      });
  }, [updateCounter]);

  if (!data) {
    return (
      <MDBBtn disabled className="d-flex mt-4 bg-info text-black">
        <MDBSpinner size="sm" role="status" tag="span" className="me-2" />
        در حال بارگذاری جریان ها
      </MDBBtn>
    );
  }

  return (
    <div className={"wrapper__table-operation"}>
      <div className={"d-flex justify-content-center  flex-column"}>
        <MDBTable align="middle">
          <MDBTableHead className={"wrapper__thead"}>
            <tr>
              <th scope="col">#</th>
              <th scope="col"> مراحل جریان</th>
              <th scope="col"> جریان </th>
              <th scope="col"> وزن </th>
              <th scope="col">نام تیم </th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {data && data !== "" && data.length !== 0 ? (
              data?.map((item, index) => (
                <tr className={"wrapper__tbody-body border-bottom"} key={index}>
                  <td>{index + 1}</td>
                  <td>{item.workFlow_id.name}</td>
                  <td>{item.workFlow_id.workFlowCategory.name}</td>
                  <td>{item.workFlow_id.weight}</td>
                  <td>
                    {item?.teamProjectWorkFlows?.map((itemm, indexx) => (
                      <div className="d-flex">
                        <p className="badge badge-danger p-2 ">
                          {itemm?.team?.name}
                        </p>
                        <p>
                          {itemm?.team?.members.map((itemN, indexN) => (
                            <span
                              className="badge badge-success mx-1 p-2 "
                              style={{ cursor: "pointer" }}
                              onClick={function (event) {
                                setToggleModalTime(!toggleModalTime);
                                setItemLiset([
                                  "Time-management",
                                  itemN.userProjectWorkFlow,
                                ]);
                              }}
                            >
                              {itemN?.name}
                            </span>
                          ))}
                        </p>
                      </div>
                    ))}
                  </td>
                  <td>
                    <MDBBtn
                      onClick={function (event) {
                        setItemLiset([
                          "Team-assignment",
                          item?.id,
                          item?.teamProjectWorkFlows,
                          item?.workFlow_id?.id,
                          item?.project_id?.group_id,
                          item.workFlow_id.name
                        ]);
                        setToggleModalContent(!toggleModalContent);
                      }}
                    >
                      مدیریت تیم
                    </MDBBtn>
                    <MDBBtn
                      onClick={function (event) {
                        setToggleModalContent(!toggleModalContent);
                        setItemLiset(["delete", item.id, item.workFlow_id.id]);
                      }}
                    >
                      حذف
                    </MDBBtn>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6}>ایتیمی یافت نشد</td>
              </tr>
            )}
          </MDBTableBody>
        </MDBTable>
        {toggleModalTime && <ModalTime />}
      </div>
    </div>
  );
};

export default Table;
