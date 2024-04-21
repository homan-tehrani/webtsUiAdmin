import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { ApiWorkFlow } from "../../Api/Api";
import {
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBBtn,
  MDBSpinner,
} from "mdb-react-ui-kit";
import { Link } from "react-router-dom";
import RemoveFlowModal from "../Modal/RemoveFlowModal";
import { useParams } from "react-router-dom";
import EditFlowModal from "../Modal/EditFlowModal";

const FlowList = (props) => {
  const token = localStorage.getItem("TOKEN");
  const [list, setList] = useState("");
  const { id } = useParams();
  const [flow, setFlow] = useState("");
  const [edited, setEdited] = useState(false);

  const [showFlowModal, setShowFlowModal] = useState(false);
  const flowToggleShow = () => setShowFlowModal(!showFlowModal);

  useEffect(() => {
    const param = `workFlowCategory_id=${id}`;
    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/workFlowByGroup/?${param}`,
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
        در حال بارگذاری لیست جریان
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
                <th scope="col">نام گروه جریان</th>
                <th scope="col">وزن</th>
                <th scope="col">لوگو</th>
                <th scope="col">وضعیت</th>
                <th scope="col">عملیات</th>
              </tr>
            </MDBTableHead>
            <MDBTableBody className="wrapper__tbody-body">
              {list ? (
                list.map((item, index) => {
                  return (
                    <tr key={item.id} className="border-bottom">
                      <th scope="row">{index + 1}</th>
                      <td>{item.name}</td>
                      <td>{item.weight}</td>
                      <td className="d-flex justify-content-center">
                        <img
                          style={{ width: "45px", height: "45px" }}
                          className="rounded-circle p-1 border"
                          src={item.logoImage}
                        />
                      </td>
                      <td>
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
                      </td>

                      <td>
                        <Link
                          className="text-white"
                          to={`/admin/flow-group-management/flow-management/task-management/${item.id}&${item.name}`}
                        >
                          <MDBBtn>مدیریت تسک</MDBBtn>
                        </Link>
                        <Link
                          className="text-white mx-1"
                          to={`/admin/flow-group-management/flow-management/Check-List/${item.id}&${item.name}`}
                        >
                          <MDBBtn> چک لیست ها </MDBBtn>
                        </Link>
                        <Link
                          className="text-white"
                          to={`/admin/flow-group-management/flow-management/add-User/${item.id}`}
                        >
                          <MDBBtn>مدیریت کاربران</MDBBtn>
                        </Link>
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
        <EditFlowModal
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

export default FlowList;
