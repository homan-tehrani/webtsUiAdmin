import React, { useEffect } from "react";
import Sidebar from "../Sidebar/Sidebar";
import { ApiFinancial } from "../Api/Api";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump";

const MainPage = () => {
  document.title = "صفحه اصلی";
  const token = localStorage.getItem("TOKEN");
  const navigate = useNavigate();

  useEffect(() => {
    var config = {
      method: "get",
      url: `${ApiFinancial}v1/spend/requestMony/requestMonyApi/requestMonys/`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config).catch((error) => {
      if (error.response?.status == 401) {
        toast.error(error.response.data);
        navigate("/Login");
      }
    });
  }, []);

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
          <Breadcrumbs Breadcrumb={[]} />
          <h1>HOME</h1>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
