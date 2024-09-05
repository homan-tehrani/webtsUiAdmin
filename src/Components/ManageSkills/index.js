import React from "react";
import Sidebar from "../Sidebar/Sidebar.js";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump.js";
import Table from "./Table/table.js";

const ManageSkills = () => {
  document.title = "مدیریت مهارت ها";

  return (
    <>
      <div className={" row wrapper_page"}>
        <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
          <Sidebar />
        </div>
        <div className="col-xl-10 col-lg-9 col-md-12 col-sm-12 py-2 ">
          <div
            className=" bg-white h-full w-full rounded p-3"
            style={{ height: "100%" }}
          >
            <Breadcrumbs
              Breadcrumb={[["مدیریت مهارت ها", "/admin/manage-skills"]]}
            />
            <h1 style={{fontSize:"30px"}}>مهارت ها</h1>
            <div className="pt-2">
              <Table />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ManageSkills;
