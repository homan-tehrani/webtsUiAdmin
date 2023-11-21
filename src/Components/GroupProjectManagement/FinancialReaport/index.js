import React, { useState, useEffect } from "react";
import Sidebar from "../../Sidebar/Sidebar.js";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump.js";
import { useParams } from "react-router-dom";
import ProjectDepositList from "./Table/ProjectDepositList.js";
import ProjectBarChart from "./Chart/ProjectBarChart.js";
import TimeBarChart from "./Chart/TimeBarChart.js";
import { MDBContainer,MDBRow,MDBCol,MDBCard,MDBCardBody,MDBCardTitle } from "mdb-react-ui-kit";

const FinancialReport = () => {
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
                  "گزارش مالی گروه پروژه ها",
                  `/admin/group-project-management/financial-report/${id}`,
                ],
              ]}
            />

            <MDBCard>
              <MDBCardBody>
                <MDBCardTitle>جمع کل واریزی ها : فلان قدر</MDBCardTitle>
                <MDBRow className="mt-4">
                  <MDBCol sm="6">
                    <MDBCard>
                      <MDBCardBody>
                        <MDBCardTitle>واریز هفتگی</MDBCardTitle>
                        <TimeBarChart />
                      </MDBCardBody>
                    </MDBCard>
                  </MDBCol>
                  <MDBCol sm="6">
                    <MDBCard>
                      <MDBCardBody>
                        <MDBCardTitle>واریز پروژه ای</MDBCardTitle>
                        <ProjectBarChart />
                      </MDBCardBody>
                    </MDBCard>
                  </MDBCol>
                </MDBRow>
              </MDBCardBody>
            </MDBCard>

            <div className="pt-4">
              <ProjectDepositList />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FinancialReport;
