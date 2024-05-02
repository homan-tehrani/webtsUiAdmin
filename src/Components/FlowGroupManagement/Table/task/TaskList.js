import { useState, useEffect } from "react";
import axios from "axios";
import { ApiSupervisor } from "../../../Api/Api";
import {
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBBtn,
  MDBSpinner,
} from "mdb-react-ui-kit";
import DeleteTask from "../../Modal/Task/DeleeteTask";
import EditTask from "../../Modal/Task/EditTask";
import { useCountState } from "../../../../providers/CountProvider";
import AddTaskItem from "../../Modal/Task/AddTaskItem";
const TaskList = (props) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [list, setList] = useState("");
  const [index, setIndex] = useState("");
  const [flow, setFlow] = useState("");
  const [edited, setEdited] = useState(false);
  const [showFlowModal, setShowFlowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const deletetoggleShow = () => setShowDeleteModal(!showDeleteModal);
  const addtoggleShow = () => setAddModal(!addModal);
  const flowToggleShow = () => setShowFlowModal(!showFlowModal);
  useEffect(() => {
    var config = {
      method: "get",
      url: `${ApiSupervisor}v1/task/taskApi/getTasks/?workFlow_id=${props.number}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config).then((res) => {
      setList(res.data.data);
      setFlow(res.data.data[index]);
    });
  }, [load]);
  // useEffect(() => {
  //   setFlow(list.index)
  // }, [load]);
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
                <th scope="col">نام تسک</th>
                <th scope="col">وزن</th>
                <th scope="col">توضیحات</th>
                <th scope="col">dayDefault</th>

                <th scope="col">functionName</th>
                <th scope="col">workFlowName</th>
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
                      <td>{item.weight}</td>
                      <td>{item.description}</td>
                      <td>{item.dayDefault}</td>
                      <td>{item.functionName}</td>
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
        <EditTask
          showModal={showFlowModal}
          setShowModal={setShowFlowModal}
          toggleShow={flowToggleShow}
          flow={flow}
        />
      )}
      {showDeleteModal && (
        <DeleteTask
          showModal={showDeleteModal}
          setShowModal={setShowDeleteModal}
          toggleShow={deletetoggleShow}
          flow={flow}
        />
      )}
      {addModal && (
        <AddTaskItem
          showModal={addModal}
          setShowModal={setAddModal}
          toggleShow={addtoggleShow}
          flow={flow}
        />
      )}
    </>
  );
};

export default TaskList;
