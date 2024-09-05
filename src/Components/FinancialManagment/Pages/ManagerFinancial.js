import React, { useState } from "react";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import Sidebar from "../../Sidebar/Sidebar";
import RequestsLsit from "../Table/RequestsList";

const ManagerFinancial = () => {
  document.title = "مدیریت مالی";

  return (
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
            Breadcrumb={[["مدیریت مالی", "/admin/financial-management"]]}
          />
          <div className="wrapper_table" style={{ maxHeight: "90vh" }}>
            <RequestsLsit />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerFinancial;
