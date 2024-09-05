import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Sidebar from "../../Sidebar/Sidebar";
import Table from "./Table/table";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import Modal from "./Modal/modal.js";
import { useCountState } from "../../../providers/CountProvider";
import { MDBBtn } from "mdb-react-ui-kit";
import { useParams } from "react-router-dom";
import { ApiProject } from "../../Api/Api.js";
const ShowProject = () => {
  const token = localStorage.getItem("TOKEN");

  const { stateModalContent, stateItemLiset } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [data, setData] = useState("");
  const { id } = useParams();

  useEffect(() => {
    const config = {
      method: "get",
      url: `${ApiProject}v1/project/projectAdminApi/getProjectsAdmin/?projectGroup_id=${id}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        setData(res.data.data);
      })
      .catch(function (error) {
        console.log(error);
        toast.error(error.response.data.message);
      });
  }, []);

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
                ["پروژه ها", `/admin/group-project-management/project/${id}`],
              ]}
            />

            <Modal />
            <MDBBtn
              className="border border-info border-2 text-info bg-white "
              onClick={function (event) {
                setToggleModalContent(!toggleModalContent);
                setItemLiset(["add-project", id]);
              }}
            >
              + افزودن پروژه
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

export default ShowProject;
