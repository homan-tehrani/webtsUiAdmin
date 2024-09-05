import React, { useState, useEffect } from "react";
import Sidebar from "../../Sidebar/Sidebar.js";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import { useParams } from "react-router-dom";
import ProjectDepositList from "./Table/ProjectDepositList";
import DepositBarChart from "./Chart/DepositBarChart";
import DemandBarChart from "./Chart/DemandBarChart.js";
import {
  MDBRow,
  MDBCol,
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBSwitch,
  MDBContainer,
} from "mdb-react-ui-kit";
import FullBarChart from "./Chart/FullBarChart.js";
import ToggleSwitch from "../../Temp/ToggleSwitch/ToggleSwitch.js";

const FinancialReport = () => {
  const { id } = useParams();
  const [mode, setMode] = useState(true);

  const modeHandler = () => {
    setMode(!mode);
  };
  return (
    <>
      <div className={" row wrapper_page"}>
        <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0 "}>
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
                  "گزارش مالی گروه پروژه ها",
                  `/admin/group-project-management/financial-report/${id}`,
                ],
              ]}
            />

            <MDBCard className="bg-primary">
              <MDBCardBody>
                <MDBCardTitle className="text-white">
                  <div className="d-flex justify-content-between">
                    <div>جمع کل واریزی </div>
                    <div onClick={modeHandler}>
                      <ToggleSwitch />
                    </div>
                  </div>
                </MDBCardTitle>
                {mode ? (
                  <MDBRow className="mt-4">
                    <MDBCol sm="6">
                      <MDBCard>
                        <MDBCardBody>
                          <MDBCardTitle>باقی مانده واریزی پروژه</MDBCardTitle>
                          <DemandBarChart />
                        </MDBCardBody>
                      </MDBCard>
                    </MDBCol>
                    <MDBCol sm="6">
                      <MDBCard>
                        <MDBCardBody>
                          <MDBCardTitle>واریزی پروژه </MDBCardTitle>
                          <DepositBarChart />
                        </MDBCardBody>
                      </MDBCard>
                    </MDBCol>
                  </MDBRow>
                ) : (
                  <MDBCard className="mt-4">
                    <MDBCardBody>
                      <MDBCardTitle>باقی مانده واریزی پروژه</MDBCardTitle>
                      <FullBarChart />
                    </MDBCardBody>
                  </MDBCard>
                )}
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
