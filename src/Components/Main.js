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


const Main = () => {
    return (
        <CountProvider>
            <BrowserRouter>
                <div className={"page__admin"}>
                    <MDBContainer fluid>
                        <Routes>
                            <Route path="/" element={<FinancialManagment/>}/>
                            <Route path="/groupprojectmanagement" element={<Groupprojectmanagement/>}/>
                            <Route path="/groupprojectmanagement/financialmanagement" element={<Financialmanagement/>}/>
                            <Route path="/groupprojectmanagement/showproject/:id" element={<ShowProject/>}/>
                            <Route path="/groupprojectmanagement/showproject/flowmanagement/:id/:type" element={<Flowmanagement/>}/>
                            <Route path="/admin/financial-management" element={<FinancialManagment/>}/>
                            <Route path="/admin/team-management" element={<TeamManagement/>}/>
                            <Route path="/admin/flow-group-management" element={<FlowGroupManagement/>}/>
                            <Route path="/admin/flow-group-management/flow-management/:id" element={<GFlowManagment/>}/>
                            <Route path="/test" element={<Modale/>}/>
                            <Route path="/user/profile" element={<Profile/>}/>
                            <Route path="/Login" element={<Login/>}/>
                            {/* <Route path="/admin/portal/portal-management" element={<Portalmanagment/>}/> */}
                            {/* <Route path="/admin/user/user-management" element={<Usermanagment/>}/> */}
                            {/* <Route path="/admin/content/content-management" element={<Contentmanagement/>}/> */}
                            {/* <Route path="/admin/content/first-content" element={<PageFirstContent/>}/> */}
                            {/* <Route path="/admin/content/content-category" element={<PageContentCategory/>}/> */}
                            {/* <Route path="/admin/content/comment/:id" element={<ManagerComment/>}/> */}
                            {/* <Route path="/admin/content/list-content" element={<ListContent/>}/> */}
                            {/* <Route path="/admin/advertising" element={<ManageAdvertising/>}/> */}
                            {/* <Route path="/admin/user/role" element={<Role/>}/> */}
                            {/* <Route path="/admin/group" element={<GroupList/>}/> */}
                            {/* <Route path="/admin/group/ticket/:id" element={<TicketList/>}/> */}
                            {/* <Route path="/admin/group/ticket/chat/:id" element={<Chat/>}/> */}
                            {/* <Route path="/admin/survey" element={<SurveyList/>}/> */}
                            {/* <Route path="/admin/survey/manage-questions/:id" element={<ManageQuestions/>}/> */}
                            {/* <Route path="/admin/survey/manage-User/:id" element={<ManageUserSurvey/>}/> */}
                            {/* <Route path="/admin/professor" element={<ProfessorList/>}/> */}
                            {/* <Route path="/admin/professor/invitations-managment/:id" element={<ManagmentInvitations/>}/> */}
                            {/*<Route path="/admin/portal/chain-transmission" element={<ChainTransmission/>}/>*/}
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