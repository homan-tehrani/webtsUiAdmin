import React, { useState, useEffect } from "react";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import axios from "axios";
import Sidebar from "../../Sidebar/Sidebar";
import TeamsList from "../Table/TeamsList";
import { MDBBtn } from "mdb-react-ui-kit";
import { ApiWorkFlow } from "../../Api/Api";
import AddTeamModal from "../Modal/AddTeamModal";

const TeamManager = () => {
  document.title = "مدیریت تیم ها";
  const [updateCounter, setUpdateCounter] = useState(0);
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
            Breadcrumb={[["مدیریت تیم ها", "/admin/team-management"]]}
          />
          <MDBBtn
            className="border border-info border-2 text-info bg-white "
            onClick={addTeamToggleShow}
          >
            + افزودن تیم
          </MDBBtn>
          <div className={"wrapper_table"}>
            <TeamsList
              updateCounter={updateCounter}
              setUpdateCounter={setUpdateCounter}
            />
          </div>
        </div>
      </div>
      <AddTeamModal
        showModal={showAddTeamModal}
        setShowModal={setShowAddTeamModal}
        toggleShow={addTeamToggleShow}
        updateCounter={updateCounter}
        setUpdateCounter={setUpdateCounter}
      />
    </div>
  );
};

export default TeamManager;
