import React, { useState, useEffect } from "react";
import Sidebar from "../../Sidebar/Sidebar";
import DepositList from "./Table/DepositList.js";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import Modal from "./Modal/modal.js";
import { useCountState } from "../../../providers/CountProvider";
import { MDBBtn } from "mdb-react-ui-kit";
import { useParams } from "react-router-dom";
// import { Bar } from 'react-chartjs-2';

const Financialmanagement = () => {
  const { stateModalContent, stateItemLiset } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const { id } = useParams();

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
                  "مدیریت مالی گروه پروژه ها",
                  `/admin/group-project-management/financial-management/${id}`,
                ],
              ]}
            />

            <Modal />
            <MDBBtn
              className="border border-info border-2 text-info bg-white "
              onClick={function (event) {
                setToggleModalContent(!toggleModalContent);
                setItemLiset(["add-deposit"]);
              }}
            >
              + ثبت واریزی
            </MDBBtn>
            {/* <Bar
  options={...}
  data={...}
  {...props}
/> */}
            {/* <div className="pt-4">
              <DepositList />
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Financialmanagement;
