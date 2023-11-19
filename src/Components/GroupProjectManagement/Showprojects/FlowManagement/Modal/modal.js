import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBIcon,
  MDBInput,
  MDBTextArea,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../../../providers/CountProvider";
import { ApiWorkFlow } from "../../../../Api/Api";
import { useParams } from "react-router-dom";
import Table from "./Table/table";

const Modal = ({ categoryType }) => {
  const { id } = useParams();
  
  
  const token = localStorage.getItem("TOKEN");
  const {
    stateDataForm,
    stateModalContent,
    stateItemLiset,
    stateIdData,
    stateSingleDataContent,
    stateUpdate,
  } = useCountState();
  const [workFlow , setWorkFlow] = useState('')
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [dataupdate, setDataupdate] = stateUpdate;
  const [optionFlow, setOptionFlow] = useState("");
  const [selectFilter, setSelectFilter] = useState("DEFAULT");
  const [whight, setWhight] = useState("");
  const [data, setData] = useState("");



  useEffect(() => {
    const token = localStorage.getItem("TOKEN");

    if (
      !isNaN(categoryType) &&
      categoryType !== null &&
      categoryType !== undefined
    ) {
      setWorkFlow(categoryType)
    } else {
      // در اینجا مقدار دلخواه یا پیش‌فرض را تعیین کنید، مثلا یک عدد خاص یا null
      setWorkFlow (null);
    }
   
  }, []);
  useEffect(() => {
    const token = localStorage.getItem("TOKEN");

   
    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/WorkFlow/workFlow/WorkFlowApi/WorkFlows/?type=${workFlow}&isStart=0`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        setOptionFlow(res.data.data);
      })
      .catch(function (error) {
        console.log(error);
        toast.error(error.response?.data?.message);
      });
  }, [workFlow]);

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");

    if (itemLiset.includes("Team-assignment")) {
      var config2 = {
        method: "get",
        url: `${ApiWorkFlow}v1/team/teamAdminApi/getTeamsAdmin/?workFlow_id=${itemLiset[3]}`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      axios(config2)
        .then(function (res) {
          setData(res.data.data);
        })
        .catch(function (error) {
          console.log(error);
          toast.error(error.response?.data?.message);
        });
    }
  }, [itemLiset]);

  const SelectFil = (e) => {
    setSelectFilter(e.target.value);
  };
  const sendData = () => {
    var config = {};
    const token = localStorage.getItem("TOKEN");
    if (itemLiset[0] === "add-flow") {
      config = {
        method: "post",
        url: `${ApiWorkFlow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/addProjectWorkFlow/`,
        data: {
          project_id: id,
          workFlow_id: selectFilter,
          weight: whight,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    } else if (itemLiset[0] === "Team-assignment") {
      config = {
        method: "post",
        url: `${ApiWorkFlow}v1/teamWorkFlow/teamWorkFlowAdminApi/assignTeamToWorkFlow/`,
        data: {
          PworkFlow_id: itemLiset[1],
          team_id: selectFilter,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    } else if (itemLiset[0] === "delete") {
      config = {
        method: "put",
        url: `${ApiWorkFlow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/disableProjectWorkFlow/`,
        data: {
          project_id: itemLiset[1],
          workFlow_id: itemLiset[2],
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    }
    axios(config)
      .then(function (res) {
        console.log(res.data.data);
        toast.success(res.data.message);
        setToggleModalContent(false);
        setDataupdate(true);
      })
      .catch(function (error) {
        console.log(error);
      });
  };
  return (
    <>
      <MDBModal staticBackdrop tabIndex="-1" show={toggleModalContent}>
        <MDBModalDialog size="lg">
          <MDBModalContent>
            <MDBModalHeader>
              <MDBModalTitle>
                {itemLiset[0] === "Team-assignment"
                  ? " مدیریت تیم"
                  : itemLiset[0] === "add-flow"
                  ? " افزودن جریان "
                  : "حذف جریان"}
              </MDBModalTitle>
              <MDBBtn
                className="btn-close btn-close-white"
                color="none"
                onClick={() => setToggleModalContent(!toggleModalContent)}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              {itemLiset[0] === "Team-assignment" && (
                <div className="">
                  <div className="d-flex col-12 mb-4">
                    <select
                      onChange={(e) => SelectFil(e)}
                      className="form-select"
                      aria-label="Default select example"
                      defaultValue={selectFilter}
                      value={selectFilter}
                    >
                      <option value={"DEFAULT"} disabled="disabled">
                        جریان
                      </option>
                      {data &&
                        data?.map((item, index) => (
                          <>
                            <option key={index} value={item.id}>
                              {item.name}
                            </option>
                          </>
                        ))}
                    </select>
                    <MDBBtn
                      className="col-2 mx-2 rounded-3 "
                      onClick={() => sendData()}
                    >
                      افزودن
                    </MDBBtn>
                  </div>

                  <Table data={itemLiset[2]} />
                </div>
              )}
              {itemLiset[0] === "add-flow" && (
                <div className="pt-3">
                  <select
                    onChange={(e) => SelectFil(e)}
                    // id={id}
                    className="form-select mb-3 p-3"
                    aria-label="Default select example"
                    defaultValue={selectFilter}
                    value={selectFilter}
                  >
                    <option value={"DEFAULT"} disabled="disabled">
                      جریان
                    </option>
                    {optionFlow &&
                      optionFlow?.map((item, index) => (
                        <>
                          <option
                            key={index}
                            value={item.id}
                            disabled="disabled"
                          >
                            {item.name}
                          </option>

                          {item.items.map((itemm, indexx) => (
                            <>
                              <option key={indexx} value={itemm.id}>
                                {itemm.name}
                              </option>
                            </>
                          ))}
                        </>
                      ))}
                  </select>
                  {/* <small className={"error_message"}>{messageError.selectFilter ? messageError.selectFilter : ''}</small> */}

                  <MDBInput
                    className="p-3 mb-3"
                    onChange={(e) => setWhight(e.target.value)}
                    value={whight}
                    label="وزن"
                    id="name"
                    type="number"
                  />
                </div>
              )}
              {itemLiset[0] === "delete" && (
                <div className=" m-4">
                  <span>آیا از حذف کردن درخواست مطمعن هستید ؟</span>
                </div>
              )}
            </MDBModalBody>
            <MDBModalFooter>
              <>
                {/* <MDBBtn className="bg-info" onClick={() => sendData()}>
                  {itemLiset[0] === "Team-assignment" && <> ثبت</>}
                  {itemLiset[0] === "delete" && <>بله حذف کن</>}
                  {itemLiset[0] === "add-flow" && <>ثبت</>}
                </MDBBtn> */}

                {itemLiset[0] === "Team-assignment" && (
                  <MDBBtn onClick={() => sendData()}> ثبت </MDBBtn>
                )}
                {itemLiset[0] === "add-flow" && (
                  <MDBBtn onClick={() => sendData()}> ثبت </MDBBtn>
                )}
                {itemLiset[0] === "delete" && (
                  <MDBBtn className="bg-danger" onClick={() => sendData()}>
                    بله حذف کن{" "}
                  </MDBBtn>
                )}
              </>

              <MDBBtn
                color="secondary"
                onClick={() => setToggleModalContent(!toggleModalContent)}
              >
                انصراف
              </MDBBtn>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default Modal;
