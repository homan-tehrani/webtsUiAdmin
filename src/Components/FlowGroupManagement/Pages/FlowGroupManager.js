import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import Sidebar from "../../Sidebar/Sidebar";
import FlowGroupsList from "../Table/FlowGroupsList";
import { MDBBtn } from "mdb-react-ui-kit";
import AddFlowGroupModal from "../Modal/AddFlowGroupModal";

const FlowGroupManager = () => {
  document.title = "مدیریت گروه جریانی";
  const [showAddTeamModal, setShowAddTeamModal] = useState(false);
  const addTeamToggleShow = () => setShowAddTeamModal(!showAddTeamModal);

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
            ]}
          />
          <MDBBtn
            className="border border-info border-2 text-info bg-white "
            onClick={addTeamToggleShow}
          >
            + افزودن گروه جریان
          </MDBBtn>
          <div className="wrapper_table">
            <FlowGroupsList />
          </div>
        </div>
      </div>
      <AddFlowGroupModal
        showModal={showAddTeamModal}
        setShowModal={setShowAddTeamModal}
        toggleShow={addTeamToggleShow}
      />
    </div>
  );
};

export default FlowGroupManager;
