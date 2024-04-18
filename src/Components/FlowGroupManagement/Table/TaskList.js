import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { ApiSupervisor } from "../../Api/Api";
import {
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBBtn,
  MDBSpinner,
} from "mdb-react-ui-kit";
import RemoveFlowModal from "../Modal/RemoveFlowModal";
import { useParams } from "react-router-dom";
import EditFlowModal from "../Modal/EditFlowModal";
import EditTask from "../Modal/EditTask";
const TaskList = (props) => {
  const token = localStorage.getItem("TOKEN");
  const [list, setList] = useState("");
  const [flow, setFlow] = useState("");
  const [edited, setEdited] = useState(false);
  const [showFlowModal, setShowFlowModal] = useState(false);
  const flowToggleShow = () => setShowFlowModal(!showFlowModal);
  useEffect(() => {
    var config = {
      method: "get",
      url: `${ApiSupervisor}v1/task/taskApi/getTasks/?${props.number}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config).then((res) => {
      setList(res.data.data);
    });
  }, [edited]);
  if (!list) {
    return (
      <MDBBtn disabled className="d-flex mt-4 bg-info text-black">
        <MDBSpinner size="sm" role="status" tag="span" className="me-2" />
        در حال بارگذاری لیست تسک ها
      </MDBBtn>
    );
  }

  return (
    <>
      <div className="wrapper__table-operation mt-4 ">
        <div className="d-flex justify-content-center flex-column">
          <MDBTable responsive align="middle">
            <MDBTableHead className="wrapper__thead">
              <tr>
                <th>#</th>
                <th scope="col">نام گروه تسک</th>
                <th scope="col">dayDefault</th>
                <th scope="col">functionName</th>
                <th scope="col">workFlowName</th>
                <th scope="col">عملیات</th>
              </tr>
            </MDBTableHead>
            <MDBTableBody className="wrapper__tbody-body">
              {list ? (
                list?.map((item, index) => {
                  return (
                    <tr key={item.id} className="border-bottom">
                      <th scope="row">{index + 1}</th>
                      <td>{item.name}</td>
                      <td>{item.dayDefault}</td>
                      <td>{item.functionName}</td>
                      <td>{item.workFlow.name}</td>
                      {/* <td className="d-flex justify-content-center">
                        <img
                          style={{ width: "45px", height: "45px" }}
                          className="rounded-circle p-1 border"
                          src={item.logoImage}
                        />
                      </td> */}
                      {/* <td>
                        {item.status == 0 ? (
                          <div className="badge badge-danger rounded-pill p-2">
                            غیرفعال
                          </div>
                        ) : item.status == 1 ? (
                          <div className="badge badge-success rounded-pill p-2">
                            فعال
                          </div>
                        ) : (
                          <div className="badge badge-secondary  rounded-pill p-2">
                            نامشخص
                          </div>
                        )}
                      </td> */}
                      <td>
                        <MDBBtn
                          onClick={function (e) {
                            setFlow(item);
                            setEdited(false);
                            flowToggleShow();
                          }}
                        >
                          مشاهده و ویرایش
                        </MDBBtn>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6}>گروه جریانی یافت نشد</td>
                </tr>
              )}
            </MDBTableBody>
          </MDBTable>
        </div>
      </div>
      {showFlowModal && (
        <EditTask
          showModal={showFlowModal}
          setShowModal={setShowFlowModal}
          toggleShow={flowToggleShow}
          flow={flow}
          setEdited={setEdited}
        />
      )}
    </>
  );
};

export default TaskList;
