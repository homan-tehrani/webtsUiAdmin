import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { workflow } from "../../Api/Api";
import {
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBBtn,
  MDBSpinner,
} from "mdb-react-ui-kit";
import RemoveFlowModal from "../Modal/RemoveFlowModal";
import { Link, useParams } from "react-router-dom";

const FlowList = () => {
  const token = localStorage.getItem("TOKEN");
  const [list, setList] = useState("");
  const { id } = useParams();
  console.log(id);
  const [flow, setFlow] = useState("");

  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const removeToggleShow = () => setShowRemoveModal(!showRemoveModal);

  useEffect(() => {
    var config = {
      method: "get",
      url: `${workflow}/v1/WorkFlow/workFlow/WorkFlowApi/WorkFlows?type=2&isStart=0`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config).then((res) => {setList(res.data.data)
    setList(list.filter((p)=> p.id === id))});
  }, []);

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
      <div className="wrapper__table-operation mt-4">
        <div className="d-flex justify-content-center flex-column">
          <MDBTable responsive striped>
            <MDBTableHead className="wrapper__thead">
              <tr>
                <th>#</th>
                <th scope="col">نام گروه جریان</th>
                <th scope="col">وزن</th>
                <th scope="col">لوگو</th>
                <th scope="col">عملیات</th>
              </tr>
            </MDBTableHead>
            <MDBTableBody className="wrapper__tbody-body">
              {list ? (
                list.map((item, index) => {
                  return (
                    <tr key={item.id} className="border-bottom">
                      <th scope="row">{index + 1}</th>
                      <td>{item.flowName}</td>
                      <td>{item.weight}</td>
                      <td>{item.logo}</td>
                      <td>
                        <MDBBtn className="text-black bg-warning">
                          <Link
                            className="text-black"
                            to={`/admin/flow-group-management/flow-management/${item.id}`}
                          >
                            مشاهده
                          </Link>
                        </MDBBtn>
                        <MDBBtn
                          className="text-black bg-warning "
                          onClick={removeToggleShow}
                        >
                          حذف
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
      <RemoveFlowModal
        showModal={showRemoveModal}
        setShowModal={setShowRemoveModal}
        toggleShow={removeToggleShow}
        flow={flow}
      />
    </>
  );
};

export default FlowList;
