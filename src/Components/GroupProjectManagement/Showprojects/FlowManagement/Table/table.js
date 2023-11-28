import { useEffect, useState } from "react";
import {
  MDBBtn,
  MDBIcon,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
  MDBSpinner,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../../../providers/CountProvider";
import { ApiWorkFlow } from "../../../../Api/Api";
import axios from "axios";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";

const Table = ({updateCounter}) => {
  const { stateModalContent, stateItemLiset, stateModalUser } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [data, setData] = useState("");

  const {projectId} = useParams()



  useEffect(() => {
    console.log(updateCounter)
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
              data.map((item, index) => (
                <tr className={"wrapper__tbody-body border-bottom"} key={index}>
                  <td>{index + 1}</td>
                  <td>{item.workFlow_id.name}</td>
                  <td>{item.workFlow_id.workFlowCategory.name}</td>
                  <td>{item.workFlow_id.weight}</td>
                  <td>
                    {item.teams.map((itemm, indexx) => (
                      <div className="d-flex">
                        <p className="badge badge-danger p-2 ">{itemm.name}</p>
                        <p>
                          {itemm.members.map((itemN, indexN) => (
                            <span className="badge badge-success mx-1 p-2">
                              {itemN.name}
                            </span>
                          ))}
                        </p>
                      </div>
                    ))}
                  </td>
                  <td>
                    <MDBBtn
                      onClick={function (event) {
                        setToggleModalContent(!toggleModalContent);
                        setItemLiset([
                          "Team-assignment",
                          item.id,
                          item.teams,
                          item.workFlow_id.id,
                        ]);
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
      </div>
    </div>
  );
};

export default Table;
