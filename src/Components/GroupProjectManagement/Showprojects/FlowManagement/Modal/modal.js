import axios from "axios";
import {
  MDBBtn,
  MDBInput,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter,
  MDBModalHeader,
  MDBModalTitle,
} from "mdb-react-ui-kit";
import React, { useEffect, useState } from "react";
import { CgCheck } from "react-icons/cg";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useCountState } from "../../../../../providers/CountProvider";
import { ApiWorkFlow } from "../../../../Api/Api";
import Table from "./Table/table";

const Modal = ({ updateCounter, setUpdateCounter }) => {
  const { stateModalContent, stateItemLiset } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [optionFlow, setOptionFlow] = useState("");
  const [selectFilter, setSelectFilter] = useState("");
  const [whight, setWhight] = useState("");
  const [data, setData] = useState([]);
  const [typecheck, setTypecheck] = useState("implementation");

  const { catType } = useParams();
  const { projectId } = useParams();

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");

    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/WorkFlow/workFlow/WorkFlowApi/WorkFlows/?type=${
        typecheck === "analysis"
          ? 3
          : typecheck === "scrum"
          ? 5
          : catType === "3"
          ? 4
          : catType === "4"
          ? 2
          : 1
      }&isStart=0`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        setOptionFlow(res?.data?.data);
      })
      .catch(function (error) {
        console.log(error);
        toast.error(error.response?.data?.message);
      });
  }, [catType, typecheck]);

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");
    if (itemLiset.includes("Team-assignment")) {
      var config2 = {
        method: "get",
        url: `${ApiWorkFlow}v1/team/teamAdminApi/getTeamsAdmin/?groupProject_id=${itemLiset?.[4]}`,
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
  }, [itemLiset, updateCounter]);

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
          project_id: parseInt(projectId),
          workFlow_id: parseInt(selectFilter),
          weight: parseInt(whight),
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    } else if (itemLiset?.[0] === "Team-assignment") {
      config = {
        method: "post",
        url: `${ApiWorkFlow}v1/WorkFlow/User_Project_WorkFlow/User_Project_WorkFlowApi/assignTeamMemberToUserProjectFlow/`,
        data: {
          projectWorkFlow_id: itemLiset?.[1],
          teamMember_id: parseInt(selectFilter),
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    } else if (itemLiset?.[0] === "delete") {
      config = {
        method: "put",
        url: `${ApiWorkFlow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/disableProjectWorkFlow/`,
        data: {
          project_id: itemLiset?.[1],
          workFlow_id: itemLiset?.[2],
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    }
    axios(config)
      .then((res) => {
        toast.success(res.data.message);
        setUpdateCounter(updateCounter + 1);
        setSelectFilter("");
      })
      .catch(function (error) {
        console.log(error);
      });
  };

  return (
    <>
      <MDBModal staticBackdrop tabIndex="-1" show={toggleModalContent}>
        <MDBModalDialog
          size={`${itemLiset[0] === "Team-assignment" && "xl"}`}
          centered={itemLiset[0] === "Team-assignment" ? false : true}
        >
          <MDBModalContent>
            <MDBModalHeader
              className={`${
                itemLiset[0] === "delete" ? "bg-danger" : "bg-primary"
              }`}
            >
              <MDBModalTitle>
                {itemLiset[0] === "Team-assignment"
                  ? ` مدیریت تیم برای جریان ${itemLiset[5]}`
                  : itemLiset[0] === "add-flow"
                  ? " افزودن جریان"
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
                <>
                  <div className="d-flex col-6 mb-4">
                    <select
                      onChange={SelectFil}
                      className="form-select"
                      aria-label="Default select example"
                      value={selectFilter}
                    >
                      <option value={null} selected hidden>
                        جریان
                      </option>

                      {data &&
                        data?.map((item) => (
                          <optgroup label={item?.name} key={item?.id}>
                            {item?.teamMembers?.map((members) => {
                              return (
                                <option key={members?.id} value={members?.id}>
                                  {members?.user_id?.name}
                                </option>
                              );
                            })}
                          </optgroup>
                        ))}
                    </select>
                    <MDBBtn className=" mx-2 rounded-3 " onClick={sendData}>
                      افزودن
                    </MDBBtn>
                  </div>

                  <Table
                    workFlow_id={itemLiset?.[1]}
                    updateCounter={updateCounter}
                    setUpdateCounter={setUpdateCounter}
                  />
                </>
              )}
              {itemLiset[0] === "add-flow" && (
                <div className="pt-3">
                  <div
                    style={{
                      userSelect: "none",
                      direction: "rtl",
                      display: "flex",
                      gap: "10px",
                      marginTop: "10px",
                      width: "100%",
                      marginBottom: "10px",
                    }}
                  >
                    <div
                      onClick={() => setTypecheck("implementation")}
                      style={{
                        cursor: "pointer",
                        border: "2px solid #e2dddd",
                        borderRadius: "12px",
                        padding: "5px 10px",
                        fontSize: "14px",
                        textAlign: "center",
                        display: "flex",
                        alignItems: "center",
                        width: "100%",
                        gap: 5,
                        backgroundColor: "#fff",
                        color: "#000",
                      }}
                    >
                      {typecheck === "implementation" ? (
                        <CgCheck
                          className="rounded-3"
                          style={{
                            width: "17px",
                            height: "17px",
                            backgroundColor: "#4ade80",
                            color: "#fff",
                            cursor: "pointer",
                          }}
                        />
                      ) : (
                        <div
                          className="rounded-3"
                          style={{
                            width: "17px",
                            height: "17px",
                            backgroundColor: "#d4d4d8",
                            cursor: "pointer",
                          }}
                        />
                      )}
                      <span>پیاده‌سازی</span>
                    </div>
                    {/* دکمه تحلیل */}
                    <div
                      onClick={() => setTypecheck("analysis")}
                      style={{
                        cursor: "pointer",
                        border: "2px solid #e2dddd",
                        borderRadius: "12px",
                        padding: "5px 10px",
                        fontSize: "14px",
                        textAlign: "center",
                        display: "flex",
                        alignItems: "center",
                        width: "100%",
                        gap: 5,
                        backgroundColor: "#fff",
                        color: "#000",
                      }}
                    >
                      {typecheck === "analysis" ? (
                        <CgCheck
                          className="rounded-3"
                          style={{
                            width: "17px",
                            height: "17px",
                            backgroundColor: "#4ade80",
                            color: "#fff",
                            cursor: "pointer",
                          }}
                        />
                      ) : (
                        <div
                          className="rounded-3"
                          style={{
                            width: "17px",
                            height: "17px",
                            backgroundColor: "#d4d4d8",
                            cursor: "pointer",
                          }}
                        />
                      )}
                      <span>تحلیل</span>
                    </div>
                    {/* دکمه اسکرام */}
                    <div
                      onClick={() => setTypecheck("scrum")}
                      style={{
                        cursor: "pointer",
                        border: "2px solid #e2dddd",
                        borderRadius: "12px",
                        padding: "5px 10px",
                        fontSize: "14px",
                        textAlign: "center",
                        display: "flex",
                        alignItems: "center",
                        width: "100%",
                        gap: 5,
                        backgroundColor: "#fff",
                        color: "#000",
                      }}
                    >
                      {typecheck === "scrum" ? (
                        <CgCheck
                          className="rounded-3"
                          style={{
                            width: "17px",
                            height: "17px",
                            backgroundColor: "#4ade80",
                            color: "#fff",
                            cursor: "pointer",
                          }}
                        />
                      ) : (
                        <div
                          className="rounded-3"
                          style={{
                            width: "17px",
                            height: "17px",
                            backgroundColor: "#d4d4d8",
                            cursor: "pointer",
                          }}
                        />
                      )}
                      <span>اسکرام</span>
                    </div>
                  </div>
                  <select
                    onChange={(e) => SelectFil(e)}
                    className="form-select mb-3"
                    aria-label="Default select example"
                    defaultValue={selectFilter}
                    value={selectFilter}
                  >
                    <option value={null} hidden selected>
                      جریان
                    </option>
                    {optionFlow &&
                      optionFlow?.map((item, index) => (
                        <>
                          <option
                            key={index}
                            value={item?.id}
                            disabled="disabled"
                            className="bg-secondary text-dark"
                          >
                            {item?.name}
                          </option>

                          {item.items.map((itemm, indexx) => (
                            <>
                              <option key={indexx} value={itemm?.id}>
                                {itemm?.name}
                              </option>
                            </>
                          ))}
                        </>
                      ))}
                  </select>
                  <MDBInput
                    onChange={(e) => setWhight(e.target.value)}
                    value={whight}
                    label="وزن"
                    id="name"
                    type="number"
                  />
                </div>
              )}
              {itemLiset[0] === "delete" && (
                <span>آیا از حذف کردن این جریان مطمعن هستید ؟</span>
              )}
            </MDBModalBody>
            <MDBModalFooter>
              <>
                {itemLiset[0] === "add-flow" && (
                  <MDBBtn onClick={() => sendData()}> ثبت </MDBBtn>
                )}
                {itemLiset[0] === "delete" && (
                  <MDBBtn className="bg-danger" onClick={() => sendData()}>
                    حذف
                  </MDBBtn>
                )}
              </>

              {itemLiset[0] != "Team-assignment" && (
                <MDBBtn
                  color="secondary"
                  onClick={() => setToggleModalContent(!toggleModalContent)}
                >
                  انصراف
                </MDBBtn>
              )}
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default Modal;
