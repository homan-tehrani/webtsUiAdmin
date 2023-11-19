import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import Sidebar from "../../../Sidebar/Sidebar";
import Table from "./Table/table";
import Breadcrumbs from "../../../Temp/Breadcrump/Breadcrump";
import Modal from "./Modal/modal.js";
import { useCountState } from "../../../../providers/CountProvider";
import { ApiWorkFlow } from "../../../Api/Api";
import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBIcon,
  MDBInput,
} from "mdb-react-ui-kit";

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
  const [projectId, setProjectId] = stateIdProject;
  const [dataupdate,setDataupdate] = stateUpdate;
  const [data, setData] = useState("");
  const { id } = useParams();
  const project_id = parseInt(projectId[0]);
  const categoryType = parseInt(projectId[1]);

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");
    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/showProjectWorkFlow/?project_id=${id}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        setData(res.data.data);
      })
      .catch(function (error) {
        toast.error(error.response?.data?.message);
      });
  }, [dataupdate]);
console.log(projectId)
  return (
    <>
      <div className={" row wrapper_page"}>
        <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
          <Sidebar />
        </div>
        <div className="col-xl-10 col-lg-9 col-md-12 col-sm-12 py-2">
          <div className=" bg-white h-full w-full rounded p-3">
            <Breadcrumbs
              Breadcrumb={[
                ["مدیریت گروه پروژه ها", "/admin/group-project-management"],
                [
                  "پروژه ها",
                  `/admin/group-project-management/project/${project_id}`,
                ],
                [
                  "مدیریت جریان  ",
                  `/groupprojectmanagement/showproject/flowmanagement/${id}`,
                ],
              ]}
            />
            <Modal categoryType={categoryType} />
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
              <Table data={data} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Flowmanagement;
