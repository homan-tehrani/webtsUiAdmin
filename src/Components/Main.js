import React from 'react';
import {Route, Routes, BrowserRouter} from "react-router-dom"
import {MDBContainer} from 'mdb-react-ui-kit';
import Usermanagment from "./UserManagment/User/DataTable";
import Contentmanagement from "./ContentManagment/Components/Pages/ManagerContent"
import FinancialManagment from "./FinancialManagment/Pages/ManagerFinancial"
import PageFirstContent from "./ContentManagment/Components/Pages/PageFirstContent"
import PageContentCategory from "./ContentManagment/Components/Pages/PageContentCategory"
import ListContent from "./ContentManagment/Components/Pages/ListContent"
import ManagerComment from "./ManageCommand/ManageComment"
import Role from "./UserManagment/Role/DataTable"
import TicketList from "./Ticketing/TicketLisrt"
import GroupList from "./ManageGroups/GroupsList"
import Portalmanagment from "./PortalManagement/MainPortal";
import Profile from "./Profile/Profile.js";
import Modale from "./Temp/Modal/Modal";
import CountProvider from "../providers/CountProvider";
import Login from "./Login/MainLogin";
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ProfessorList from "./ProfessorManagment/ProfessorList";
import SurveyList from "./SurveyManagment/SurveyList";
import ManageQuestions from "./ManageQuestions/ManageQuestions";
import ManageAdvertising from "./ManageAdvertising/AdvertisingList";
import ManagmentInvitations from "./InvitationsManagment/ListInvitations";
import ManageUserSurvey from "./ManageUserSurvey";
import Chat from "./Ticketing/Components/Chat/Chat";
// import ChainTransmission from "./ChainTransmission/ChainTransmission";
import Groupprojectmanagement from './GroupProjectManagement';
import Financialmanagement from './GroupProjectManagement/FinancialManagement';
import ShowProject from './GroupProjectManagement/Showprojects';
import Flowmanagement from './GroupProjectManagement/Showprojects/FlowManagement'
import TeamManagement from './TeamManagement/Pages/TeamManager';
import FlowGroupManagement from './FlowGroupManagement/Pages/FlowGroupManager.js';
import GFlowManagment from "./FlowGroupManagement/Pages/GFlowManagement"
import TaskFlowGroupManager from './FlowGroupManagement/Pages/taskFlowGroupManagment.js';
import AddUserFlow from './FlowGroupManagement/Pages/addUserFlow.js';
import CheckListManagement from './FlowGroupManagement/Pages/CheckListManagement.js';
import FinancialReport from './GroupProjectManagement/FinancialReaport/index.js';
import MainPage from './MainPage/MainPage';

const Main = () => {
    return (
        <CountProvider>
            <BrowserRouter>
                <div className={"page__admin"}>
                    <MDBContainer fluid>
                        <Routes>
                            <Route path="/" element={<MainPage/>}/>
                            <Route path="/admin/group-project-management" element={<Groupprojectmanagement/>}/>
                            <Route path="/admin/group-project-management/financial-management/:id" element={<Financialmanagement/>}/>
                            <Route path="/admin/group-project-management/financial-report/:id" element={<FinancialReport/>}/>
                            <Route path="/admin/group-project-management/project/:id" element={<ShowProject/>}/>
                            <Route path="/admin/group-project-management/project/:groupId/flow-management/:projectId/:catType" element={<Flowmanagement/>}/>
                            <Route path="/admin/financial-management" element={<FinancialManagment/>}/>
                            <Route path="/admin/team-management" element={<TeamManagement/>}/>
                            <Route path="/admin/flow-group-management" element={<FlowGroupManagement/>}/>
                            <Route path="/admin/flow-group-management/flow-management/:id" element={<GFlowManagment/>}/>
                            <Route path="/admin/flow-group-management/flow-management/task-management/:id" element={<TaskFlowGroupManager/>}/>
                            <Route path="/admin/flow-group-management/flow-management/add-User/:id" element={<AddUserFlow/>}/>
                            <Route path="/admin/flow-group-management/flow-management/Check-List/:id" element={<CheckListManagement/>}/>
                            <Route path="/user/profile" element={<Profile/>}/>
                            <Route path="/Login" element={<Login/>}/>
                        </Routes>
                    </MDBContainer>
                    <Modale/>
                    <ToastContainer rtl={true}/>
                </div>
            </BrowserRouter>
        </CountProvider>
    );
};
export default Main;