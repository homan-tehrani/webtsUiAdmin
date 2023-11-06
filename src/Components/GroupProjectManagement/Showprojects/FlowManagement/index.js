import React, { useState, useEffect } from "react";
import axios from "axios";
import {toast} from "react-toastify";
import { useParams } from "react-router-dom";
import Sidebar from "../../../Sidebar/Sidebar";
import Table from "./Table/table";
import Breadcrumbs from "../../../Temp/Breadcrump/Breadcrump";
import Modal from "./Modal/modal.js";
import { useCountState } from "../../../../providers/CountProvider";
import { workflow } from "../../../Api/Api";
import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBIcon,
  MDBInput,
} from "mdb-react-ui-kit";

const Flowmanagement = () => {
  const {
    stateDataForm,
    stateModalContent,
    stateItemLiset,
    stateIdData,
    stateSingleDataContent,
  } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [data , setData] = useState('');
  let {id} = useParams();

  useEffect(() => {
    
    const token = localStorage.getItem('TOKEN')
    var config = {
        method: 'get',
        url: `${workflow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/showProjectWorkFlow/?project_id=${id}`,
        headers: {
            'Authorization': `Bearer ${token}`
        }
    }
    axios(config)
        .then(function (res) {
            setData(res.data.data)
        })
        .catch(function (error) {
          console.log(error)
            // toast.error(error.response?.data?.message)
            // if (error.response?.status === 403)
            //     navigate('/Login')
        });
}, []);

  return (
    <>
      <div className={" row wrapper_page"}>
        <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
          <Sidebar />
        </div>
        <div className="col-xl-10 col-lg-9 col-md-12 col-sm-12 py-2">
          <div className=" bg-white h-full w-full rounded p-3">
            <Breadcrumbs
              Breadcrumb={[["مدیریت جریان  " , `/groupprojectmanagement/showproject/flowmanagement/${id}`]]}
            />
            <Modal />
            <MDBBtn
              className="border border-info border-2 text-info bg-white "
              onClick={function (event) {
                setToggleModalContent(!toggleModalContent);
                setItemLiset(["add-flow"]);
              }}
            >
              +  افزودن جریان
            </MDBBtn>
            <div className="pt-4">
              <Table data={data}/>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Flowmanagement;
