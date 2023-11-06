import React, { useState, useEffect } from "react";
import axios from "axios";
import {toast} from "react-toastify";
import { useParams } from "react-router-dom";
import Sidebar from "../../Sidebar/Sidebar";
import Table from "./Table/table";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import Modal from "./Modal/modal.js";
import { useCountState } from "../../../providers/CountProvider";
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

const ShowProject = () => {
  const {
    stateDataForm,
    stateModalContent,
    stateItemLiset,
    stateIdData,
    stateSingleDataContent,
  } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;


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
                ["نمایش پروژه ها", "/groupprojectmanagement/showproject/?id=1"],
              ]}
            />

            <Modal />
            <MDBBtn
              className="border border-info border-2 text-info bg-white "
              onClick={function (event) {
                setToggleModalContent(!toggleModalContent);
                setItemLiset(["add-project"]);
              }}
            >
              + افزودن پروژه
            </MDBBtn>
            <div className="pt-4">
              <Table  />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShowProject;
