import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { ApiSupervisor } from "../../../Api/Api";
import {
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBBtn,
  MDBSpinner,
} from "mdb-react-ui-kit";
import EditCheckList from "../../Modal/CheckList/EditCheckList";
import DeleteCheckList from "../../Modal/CheckList/DeleetCheckList";
import { useCountState } from "../../../../providers/CountProvider";
import AddCheckListItem from "../../Modal/CheckList/AddCheckListItem";
const CheckList = (props) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [list, setList] = useState("");
  const [flow, setFlow] = useState("");
  const [addModal, setAddModal] = useState(false);
  const [showFlowModal, setShowFlowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const flowToggleShow = () => setShowFlowModal(!showFlowModal);
  const deletetoggleShow = () => setShowDeleteModal(!showDeleteModal);
  const addtoggleShow = () => setAddModal(!addModal);
  const [index, setIndex] = useState("");

  useEffect(() => {
    var config = {
      method: "get",
      url: `${ApiSupervisor}v1/checkList/checkListApi/getCheckLists/?workFlow_id=${props.workFlow}`,

      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config).then((res) => {
      setList(res.data.data);
      setFlow(res.data.data[index]);
    });
  }, [load]);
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
                <th scope="col">نام گروه</th>
                <th scope="col">workFlow</th>
                <th scope="col">حذف</th>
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
                      <td>{item.workFlow.name}</td>
                      <td>
                        <MDBBtn
                          onClick={function (e) {
                            setFlow(item);
                            deletetoggleShow();
                          }}
                          color="danger"
                        >
                          حذف
                        </MDBBtn>
                      </td>
                      <td>
                        <MDBBtn
                          onClick={function (e) {
                            setFlow(item);
                            setIndex(index);
                            addtoggleShow();
                          }}
                        >
                          آیتم ها
                        </MDBBtn>
                        <MDBBtn
                          onClick={function (e) {
                            setFlow(item);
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
        <EditCheckList
          showModal={showFlowModal}
          setShowModal={setShowFlowModal}
          toggleShow={flowToggleShow}
          flow={flow}
          // setEdited={setEdited}
        />
      )}
      {showDeleteModal && (
        <DeleteCheckList
          showModal={showDeleteModal}
          setShowModal={setShowDeleteModal}
          toggleShow={deletetoggleShow}
          flow={flow}
          // setEdited={setEdited}
        />
      )}
      {addModal && (
        <AddCheckListItem
          showModal={addModal}
          setShowModal={setAddModal}
          toggleShow={addtoggleShow}
          flow={flow}
          // setEdited={setEdited}
        />
      )}
    </>
  );
};
export default CheckList;
