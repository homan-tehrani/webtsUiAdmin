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
import Popover from "../../../common/Popover/Popover";
import { toast } from "react-toastify";
const TaskListItem = (props) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = "Bearer "+localStorage.getItem("TOKEN");

  const [flow, setFlow] = useState("");
  const [showFlowModal, setShowFlowModal] = useState(false);

  const [addModal, setAddModal] = useState(false);

  const addtoggleShow = () => setAddModal(!addModal);
  const flowToggleShow = () => setShowFlowModal(!showFlowModal);

  const deleteModelHandler = (id) => {
    const config = {
      method: "delete",
      url: `https://supervisor.sirafgroup.com/v1/task/taskApi/deleteTaskItem/?id=${id}`,
      // data: { id: id },
      headers: { Authorization: token },
    };

    axios(config)
      .then(function (res) {
        setLoad(!load)
        toast.success(res?.data?.message);
      })
      .catch(function (error) {
        toast.error(error?.response?.data?.message);
      });
  };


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
                        <div style={{display:"flex",alignItems:"center",gap:5,justifyContent:"center"}}>
                          <MDBBtn
                            onClick={function (e) {
                              setFlow({ ...item, dayDefault: props.flow.dayDefault });
                              flowToggleShow();
                              
                            }}
                          >
                            ویرایش
                          </MDBBtn>
                          <div>
                            <Popover
                              key={item?.id}
                              position="right"
                              align="center"
                              color="#fafafa"
                              shadow
                              arrow
                              content={
                                <div
                                  style={{
                                    textAlign: "center",
                                    fontSize: "12px",
                                  }}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                  }}
                                >
                                  <div
                                    style={{
                                      width: "250px",
                                      marginBottom: "10px",
                                      color: "#5f5f5f",
                                      direction: "rtl",
                                    }}
                                  >
                                    آیا از حذف تسک{" "}
                                    {item?.name} مطمئن
                                    هستید؟
                                  </div>
                                  <MDBBtn
                                    size="md"
                                    color="danger"
                                    style={{
                                      borderRadius: "8px",
                                      marginLeft: "5px",
                                      fontSize: "10px",
                                    }}
                                    onClick={(e) => {
                                      deleteModelHandler(
                                        item?.id
                                      );
                                    }}
                                  >
                                    بله حذف کن
                                  </MDBBtn>
                                </div>
                              }
                            >
                              <MDBBtn
                                color="danger"
                                onClick={(e) => {
                                  // e.stopPropagation();
                                }}
                              >
                                حذف
                              </MDBBtn>
                            </Popover>
                          </div>
                        </div>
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
