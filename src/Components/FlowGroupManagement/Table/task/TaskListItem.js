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
import EditTaskItem from "../../Modal/Task/EditTaskItem";
import { useCountState } from "../../../../providers/CountProvider";
import AddTaskItem from "../../Modal/Task/AddTaskItem";
const TaskListItem = (props) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [list, setList] = useState("");
  const [flow, setFlow] = useState("");
  const [showFlowModal, setShowFlowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const deletetoggleShow = () => setShowDeleteModal(!showDeleteModal);
  const addtoggleShow = () => setAddModal(!addModal);
  const flowToggleShow = () => setShowFlowModal(!showFlowModal);

  console.log('33',props.flow);

  return (
    <>
      <div className="wrapper__table-operation mt-4 ">
        <div className="d-flex justify-content-center flex-column">
          <MDBTable responsive align="middle">
            <MDBTableHead className="wrapper__thead">
              <tr>
                <th>#</th>
                <th scope="col">نام آیتم</th>
                <th scope="col">وزن</th>
                <th scope="col">عملیات</th>
              </tr>
            </MDBTableHead>
            <MDBTableBody className="wrapper__tbody-body">
              {props.flow.items ? (
                props.flow.items?.map((item, index) => {
                  return (
                    <tr key={item.id} className="border-bottom">
                      <th scope="row">{index + 1}</th>
                      <td>{item.name}</td>
                      <td>{item.weight}</td>
                      <td>
                        <MDBBtn
                          onClick={function (e) {
                            setFlow({ ...item, dayDefault: props.flow.dayDefault });
                            flowToggleShow();
                          }}
                        >
                          ویرایش
                        </MDBBtn>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6}> آیتمی یافت نشد</td>
                </tr>
              )}
            </MDBTableBody>
          </MDBTable>
        </div>
      </div>
      {showFlowModal && (
        <EditTaskItem
          showModal={showFlowModal}
          setShowModal={setShowFlowModal}
          toggleShow={flowToggleShow}
          flow={flow}
        />
      )}
      {/* {showDeleteModal && (
        <DeleteTask
          showModal={showDeleteModal}
          setShowModal={setShowDeleteModal}
          toggleShow={deletetoggleShow}
          flow={flow}
        />
      )} */}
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

export default TaskListItem;
