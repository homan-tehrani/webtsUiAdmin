import { MDBContainer } from "mdb-react-ui-kit";
import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CountProvider from "../providers/CountProvider";
import FinancialManagment from "./FinancialManagment/Pages/ManagerFinancial";
import ProjectGroupPaymentReport from "./FinancialManagment/Pages/ProjectGroupPaymentReport";
import ProjectStatements from "./FinancialManagment/Pages/ProjectStatements";
import Login from "./Login/MainLogin";
import Profile from "./Profile/Profile.js";
import Modale from "./Temp/Modal/Modal";
// import ChainTransmission from "./ChainTransmission/ChainTransmission";
import MainPage from "./MainPage/MainPage";

const Main = () => {
  return (
    <CountProvider>
      <BrowserRouter>
        <div className={"page__admin"}>
          <MDBContainer fluid>
            <Routes>
              <Route path="/" element={<MainPage />} />
              <Route
                path="/admin/financial-management"
                element={<FinancialManagment />}
              />
              <Route path="/admin/project-group-payment-report" element={<ProjectGroupPaymentReport />} />
              <Route path="/admin/project-statements" element={<ProjectStatements />} />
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
