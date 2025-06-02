import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import Sidebar from "../../Sidebar/Sidebar";
import TaskList from "../Table/task/TaskList";
import { MDBBtn } from "mdb-react-ui-kit";
import { useParams } from "react-router-dom";
import AddTask from "../Modal/Task/AddTask";

const TaskFlowGroupManager = () => {
  document.title = "مدیریت  تسک ها";
  const [showAddTeamModal, setShowAddTeamModal] = useState(false);
  const addTeamToggleShow = () => setShowAddTeamModal(!showAddTeamModal);
  const { id } = useParams();
  const [number, name] = id?.split("&");
  return (
    <div className="row wrapper_page">
      <div className="col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0">
        <Sidebar />
      </div>

      <div className="col-xl-10 col-lg-9 col-md-12 col-sm-12 py-2">
        <div
          className=" bg-white h-full w-full rounded p-3"
          style={{ height: "100%" }}
        >
          <Breadcrumbs
            Breadcrumb={[
              ["مدیریت گروه جریانی", "/admin/flow-group-management"],
              ["مدیریت جریان", "/admin/flow-group-management"],
              [
                " مدیریت تسک ",
                `/admin/flow-group-management/flow-management/task-management/${number}&${name}`,
              ],
            ]}
          />
          <MDBBtn
            className="border border-info border-2 text-info bg-white "
            onClick={addTeamToggleShow}
          >
            + افزودن تسک
          </MDBBtn>
          <TaskList number={number} />
        </div>
      </div>
      {showAddTeamModal && (
        <AddTask
          workFlow_id={number}
          workFlowName={name}
          showModal={showAddTeamModal}
          setShowModal={setShowAddTeamModal}
          toggleShow={addTeamToggleShow}
        />
      )}
    </div>
  );
};

export default TaskFlowGroupManager;
