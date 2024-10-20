import {
  MDBBtn
} from "mdb-react-ui-kit";
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useCountState } from "../../../../providers/CountProvider";
import Sidebar from "../../../Sidebar/Sidebar";
import Breadcrumbs from "../../../Temp/Breadcrump/Breadcrump";
import Modal from "./Modal/modal.js";
import Table from "./Table/table";
import ModalTime from "./Modal/Modal/ModalTime.js";
const Flowmanagement = () => {
  const {
    stateDataForm,
    stateModalContent,
    stateItemLiset,
    stateIdData,
    stateSingleDataContent,
    stateIdProject,
    stateUpdate,
  } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [updateCounter, setUpdateCounter] = useState(0);
  const { groupId } = useParams();
  const { projectId } = useParams();
  const { catType } = useParams();

  return (
    <>
      <div className={" row wrapper_page"}>
        <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
          <Sidebar />
        </div>
        <div className="col-xl-10 col-lg-9 col-md-12 col-sm-12 py-2">
          <div
            className=" bg-white h-full w-full rounded p-3"
            style={{ height: "100%" }}
          >
            <Breadcrumbs
              Breadcrumb={[
                ["مدیریت گروه پروژه ها", "/admin/group-project-management"],
                ["پروژه ها",`/admin/group-project-management/project/${groupId}`],
                ["مدیریت جریان  ",`/admin/group-project-management/project/${groupId}/flow-management/${projectId}/${catType}`],
              ]}
            />
            <Modal
              updateCounter={updateCounter}
              setUpdateCounter={setUpdateCounter}
            />
            <MDBBtn
              className="border border-info border-2 text-info bg-white "
              onClick={function (event) {
                setToggleModalContent(!toggleModalContent);
                setItemLiset(["add-flow"]);
              }}
            >
              + افزودن جریان
            </MDBBtn>
            <div className="pt-4">
              <Table updateCounter={updateCounter} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Flowmanagement;
