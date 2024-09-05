import { MDBContainer } from "mdb-react-ui-kit";
import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CountProvider from "../providers/CountProvider";
import FinancialManagment from "./FinancialManagment/Pages/ManagerFinancial";
import Login from "./Login/MainLogin";
import Profile from "./Profile/Profile.js";
import Modale from "./Temp/Modal/Modal";
// import ChainTransmission from "./ChainTransmission/ChainTransmission";
import AddUserFlow from "./FlowGroupManagement/Pages/addUserFlow.js";
import CheckListManagement from "./FlowGroupManagement/Pages/CheckListManagement.js";
import FlowGroupManagement from "./FlowGroupManagement/Pages/FlowGroupManager.js";
import GFlowManagment from "./FlowGroupManagement/Pages/GFlowManagement";
import TaskFlowGroupManager from "./FlowGroupManagement/Pages/taskFlowGroupManagment.js";
import Groupprojectmanagement from "./GroupProjectManagement";
import Financialmanagement from "./GroupProjectManagement/FinancialManagement";
import FinancialReport from "./GroupProjectManagement/FinancialReaport/index.js";
import ShowProject from "./GroupProjectManagement/Showprojects";
import Flowmanagement from "./GroupProjectManagement/Showprojects/FlowManagement";
import MainPage from "./MainPage/MainPage";
import TeamManagement from "./TeamManagement/Pages/TeamManager";
import ManageSkills from "./ManageSkills/index.js";

const Main = () => {
  return (
    <CountProvider>
      <BrowserRouter>
        <div className={"page__admin"}>
          <MDBContainer fluid>
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route
                path="/admin/group-project-management"
                element={<Groupprojectmanagement />}
              />
              <Route
                path="/admin/group-project-management/financial-management/:id"
                element={<Financialmanagement />}
              />
              <Route
                path="/admin/group-project-management/financial-report/:id"
                element={<FinancialReport />}
              />
              <Route
                path="/admin/group-project-management/project/:id"
                element={<ShowProject />}
              />
              <Route
                path="/admin/group-project-management/project/:groupId/flow-management/:projectId/:catType"
                element={<Flowmanagement />}
              />
              <Route
                path="/admin/financial-management"
                element={<FinancialManagment />}
              />
              <Route
                path="/admin/team-management"
                element={<TeamManagement />}
              />
              <Route
                path="/admin/flow-group-management"
                element={<FlowGroupManagement />}
              />
              <Route
                path="/admin/flow-group-management/flow-management/:id"
                element={<GFlowManagment />}
              />
              <Route
                path="/admin/flow-group-management/flow-management/task-management/:id"
                element={<TaskFlowGroupManager />}
              />
              <Route
                path="/admin/flow-group-management/flow-management/add-User/:id"
                element={<AddUserFlow />}
              />
              <Route
                path="/admin/flow-group-management/flow-management/Check-List/:id"
                element={<CheckListManagement />}
              />
              <Route
                path="/admin/manage-skills"
                element={<ManageSkills />}
              />
              <Route path="/user/profile" element={<Profile />} />
              <Route path="/Login" element={<Login />} />
            </Routes>
          </MDBContainer>
          <Modale />
          <ToastContainer rtl={true} />
        </div>
      </BrowserRouter>
    </CountProvider>
  );
};
export default Main;
