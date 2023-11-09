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
import { workflow } from "../../../../Api/Api";
import { useParams } from "react-router-dom";
import Table from "./Table/table";
const Modal = () => {
  let { id } = useParams();
  console.log(id);
  const token = localStorage.getItem("TOKEN");
  const {
    stateDataForm,
    stateModalContent,
    stateItemLiset,
    stateIdData,
    stateSingleDataContent,
  } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [optionFlow, setOptionFlow] = useState("");
  const [selectFilter, setSelectFilter] = useState("DEFAULT");
  const [whight, setWhight] = useState("");
  const [data, setData] = useState("");
  useEffect(() => {
    const token = localStorage.getItem("TOKEN");
    var config = {
      method: "get",
      url: `${workflow}v1/WorkFlow/workFlow/WorkFlowApi/WorkFlows/?type=2&isStart=0`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        // toast.success(res.data.message);
        setOptionFlow(res.data.data);
      })
      .catch(function (error) {
        console.log(error);
        // toast.error(error.response?.data?.message)
        // if (error.response?.status === 403)
        //     navigate('/Login')
      });
    var config2 = {
      method: "get",
      url: `${workflow}v1/team/teamAdminApi/getTeamsAdmin/?workFlow_id=3`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config2)
      .then(function (res) {
        // toast.success(res.data.message);
        setData(res.data.data);
      })
      .catch(function (error) {
        console.log(error);
        // toast.error(error.response?.data?.message)
        // if (error.response?.status === 403)
        //     navigate('/Login')
      });
  }, []);

  const SelectFil = (e) => {
    setSelectFilter(e.target.value);
  };
  const sendData = () => {
    var config = {};
    const token = localStorage.getItem("TOKEN");
    if (itemLiset[0] === "add-flow") {
      config = {
        method: "post",
        url: `${workflow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/addProjectWorkFlow/`,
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
        url: `${workflow}v1/teamWorkFlow/teamWorkFlowAdminApi/assignTeamToWorkFlow/`,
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
        url: `${workflow}v1/WorkFlow/Project_workFlow/Project_workFlowApi/disableProjectWorkFlow/`,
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
        // toast.success(res.data.message);
        console.log(res.data.data);
      })
      .catch(function (error) {
        console.log(error);
        // toast.error(error.response?.data?.message)
      });
  };
  return (
    <>
      <MDBModal staticBackdrop tabIndex="-1" show={toggleModalContent}>
        <MDBModalDialog scrollable size="lg">
          <MDBModalContent>
            <MDBModalHeader className="d-flex justify-content-between">
              <MDBModalTitle>
                <div>
                  {itemLiset[0] === "Team-assignment" && (
                    <span className="text-white">مدیریت تیم </span>
                  )}
                  {itemLiset[0] === "add-flow" && (
                    <span className="text-white"> افزودن جریان </span>
                  )}
                </div>
              </MDBModalTitle>
              <MDBModalTitle>
                <div className="d-flex">
                  <div>
                    <MDBBtn
                      className="bg-black border border-white"
                      onClick={() => setToggleModalContent(!toggleModalContent)}
                    >
                      X
                    </MDBBtn>
                  </div>
                </div>
              </MDBModalTitle>
            </MDBModalHeader>
            <MDBModalBody className={"p-2"}>
              {itemLiset[0] === "Team-assignment" && (
                <div className="pt-3">
                  <select
                    onChange={(e) => SelectFil(e)}
                    // id={id}
                    className="form-select mb-3 p-3"
                    aria-label="Default select example"
                    defaultValue={selectFilter}
                    value={selectFilter}
                  >
                    {console.log(selectFilter)}
                    <option value={"DEFAULT"} disabled="disabled">
                      جریان
                    </option>
                    {data?.map((item, index) => (
                      <>
                        <option key={index} value={item.id}>
                          {item.name}
                        </option>
                      </>
                    ))}
                  </select>
                  <MDBBtn className="mb-3" onClick={() => sendData()}>
                    افزودن
                  </MDBBtn>

                  <Table data={data} />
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
                    {optionFlow?.map((item, index) => (
                      <>
                        <option key={index} value={item.id} disabled="disabled">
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
            <MDBModalFooter className="d-flex justify-content-around">
              <>
                {/* <MDBBtn className="bg-info" onClick={() => sendData()}>
                  {itemLiset[0] === "Team-assignment" && <> ثبت</>}
                  {itemLiset[0] === "delete" && <>بله حذف کن</>}
                  {itemLiset[0] === "add-flow" && <>ثبت</>}
                </MDBBtn> */}

                {itemLiset[0] === "Team-assignment" && (
                  <MDBBtn className="bg-info" onClick={() => sendData()}>
                    {" "}
                    ثبت{" "}
                  </MDBBtn>
                )}
                {itemLiset[0] === "add-flow" && (
                  <MDBBtn className="bg-info" onClick={() => sendData()}>
                    {" "}
                    ثبت{" "}
                  </MDBBtn>
                )}
                {itemLiset[0] === "delete" && (
                  <MDBBtn className="bg-danger" onClick={() => sendData()}>
                    بله حذف کن{" "}
                  </MDBBtn>
                )}
              </>

              <MDBBtn
                className="bg-info"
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
