import React, { useState, useEffect } from "react";
import Sidebar from "../../Sidebar/Sidebar";
import DepositList from "./Table/DepositList.js";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import AddDepositModal from "./Modal/AddDepositModal";
import { useCountState } from "../../../providers/CountProvider";
import { MDBBtn } from "mdb-react-ui-kit";
import { useParams } from "react-router-dom";

const Financialmanagement = () => {
  const { stateModalContent, stateItemLiset } = useCountState();
  const [addCounter, setAddCounter] = useState(0);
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
          <div
            className=" bg-white h-full w-full rounded p-3"
            style={{ height: "100%" }}
          >
            <Breadcrumbs
              Breadcrumb={[
                ["مدیریت گروه پروژه ها", "/admin/group-project-management"],
                [
                  "مدیریت مالی گروه پروژه ",
                  `/admin/group-project-management/financial-management/${id}`,
                ],
              ]}
            />

            <AddDepositModal
              addCounter={addCounter}
              setAddCounter={setAddCounter}
            />
            <MDBBtn
              className="border border-info border-2 text-info bg-white "
              onClick={function (event) {
                setToggleModalContent(!toggleModalContent);
                setItemLiset(["add-deposit", id]);
              }}
            >
              + ثبت واریزی
            </MDBBtn>
            <div className="pt-4">
              <DepositList addCounter={addCounter} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Financialmanagement;
