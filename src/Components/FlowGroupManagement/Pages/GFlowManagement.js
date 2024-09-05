import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import Sidebar from "../../Sidebar/Sidebar";
import FlowGroupsList from "../Table/FlowList";
import { MDBBtn } from "mdb-react-ui-kit";
import AddFlowModal from "../Modal/AddFlowModal";
import { useParams } from "react-router-dom";

const FlowGroupManager = () => {
  document.title = "مدیریت گروه جریانی";
  const [showAddTeamModal, setShowAddTeamModal] = useState(false);
  const addTeamToggleShow = () => setShowAddTeamModal(!showAddTeamModal);
  const { id } = useParams();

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
              [
                "مدیریت  جریان",
                `/admin/flow-group-management/flow-management/${id}`,
              ],
            ]}
          />
          <MDBBtn
            className="border border-info border-2 text-info bg-white "
            onClick={addTeamToggleShow}
          >
            + افزودن جریان
          </MDBBtn>
          <FlowGroupsList pageId={id} />
        </div>
      </div>
      {showAddTeamModal && (
        <AddFlowModal
          showModal={showAddTeamModal}
          setShowModal={setShowAddTeamModal}
          toggleShow={addTeamToggleShow}
        />
      )}
    </div>
  );
};

export default FlowGroupManager;
