import React, { useEffect, useState, useRef } from "react";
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
// import Table from "./Table/table";
import DatePicker, { DateObject, Value } from "react-multi-date-picker";
import TimePicker from "react-multi-date-picker/plugins/time_picker";

const Modal = ({ updateCounter, setUpdateCounter }) => {
  const { stateModalTime, stateItemLisetTime } = useCountState();
  const [toggleModalTime, setToggleModalTime] = stateModalTime;
  const [itemLisetTime, setItemLisetTime] = stateItemLisetTime;
  const [optionFlow, setOptionFlow] = useState("");
  const [selectFilter, setSelectFilter] = useState("");
  const [whight, setWhight] = useState("");
  const [data, setData] = useState("");

  const { catType } = useParams();
  const { projectId } = useParams();

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");

    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/WorkFlow/workFlow/WorkFlowApi/WorkFlows/?type=${catType}&isStart=0`,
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
  }, [catType]);

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");

    if (itemLisetTime.includes("Team-assignment")) {
      var config2 = {
        method: "get",
        url: `${ApiWorkFlow}v1/team/teamAdminApi/getTeamsAdmin/?workFlow_id=${itemLisetTime[3]}`,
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
  }, [itemLisetTime]);

  const SelectFil = (e) => {
    setSelectFilter(e.target.value);
  };

  const sendData = () => {
    var config = {};
    const token = localStorage.getItem("TOKEN");
    if (itemLisetTime[0] === "add-flow") {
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
    } else if (itemLisetTime[0] === "Team-assignment") {
      config = {
        method: "post",
        url: `${ApiWorkFlow}v1/teamWorkFlow/teamWorkFlowAdminApi/assignTeamToWorkFlow/`,
        data: {
          PworkFlow_id: itemLisetTime[1],
          team_id: parseInt(selectFilter),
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

  const datePickerRef = useRef();

  return (
    <>
      <MDBModal tabIndex="-1" show={toggleModalTime}>
        <MDBModalDialog
          size={`${itemLisetTime[0] === "Team-assignment" && "xl"}`}
          centered={itemLisetTime[0] === "Team-assignment" ? false : true}
        >
          <MDBModalContent>
            <MDBModalHeader
              className={`${
                itemLisetTime[0] === "delete" ? "bg-danger" : "bg-primary"
              }`}
            >
              <MDBModalTitle>
                {itemLisetTime[0] === "Team-assignment"
                  ? " مدیریت تیم"
                  : itemLisetTime[0] === "add-flow"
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
              {itemLisetTime[0] === "Team-assignment" && (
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
                        data?.map((item, index) => (
                          <>
                            <option key={index} value={item.id}>
                              {item.name}
                            </option>
                          </>
                        ))}
                    </select>
                    <MDBBtn className=" mx-2 rounded-3 " onClick={sendData}>
                      افزودن
                    </MDBBtn>
                  </div>
                  {/* <Table data={itemLiset[2]} updateCounter={updateCounter}/> */}
                  <DatePicker
                    id="datePicker"
                    value={value}
                    onChange={(date) => setValue(date?.toString())}
                    inputClass="custom-input"
                    ref={datePickerRef}
                    editable={false}
                    onOpenPickNewDate={false}
                    placeholder={placeholder}
                    minDate={minDate}
                    maxDate={maxDate}
                    calendar={persian}
                    format={format}
                    style={{ fontFamily: "IRANSans" }}
                    locale={locale}
                    calendarPosition="bottom-center"
                    monthYearSeparator="|"
                    plugins={[
                      weekends([6]),
                      <Toolbar
                        position="bottom"
                        sort={["deselect", "today"]}
                        names={{
                          today: "امروز",
                          deselect: "حذف",
                          close: "بستن",
                        }}
                        onClick={() => datePickerRef.current.closeCalendar()}
                      />,
                      <TimePicker
                        position="bottom"
                        hStep={2}
                        mStep={3}
                        sStep={4}
                      />,
                    ]}
                  />
                </>
              )}
              {itemLisetTime[0] === "add-flow" && (
                <div className="pt-3">
                  <select
                    onChange={(e) => SelectFil(e)}
                    className="form-select mb-3"
                    aria-label="Default select example"
                    defaultValue={selectFilter}
                    value={selectFilter}
                  >
                    <option value={"DEFAULT"} disabled="disabled" hidden>
                      جریان
                    </option>
                    {optionFlow &&
                      optionFlow?.map((item, index) => (
                        <>
                          <option
                            key={index}
                            value={item.id}
                            disabled="disabled"
                            className="bg-secondary text-dark"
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
                  <MDBInput
                    onChange={(e) => setWhight(e.target.value)}
                    value={whight}
                    label="وزن"
                    id="name"
                    type="number"
                  />
                </div>
              )}
              {itemLisetTime[0] === "delete" && (
                <span>آیا از حذف کردن این جریان مطمعن هستید ؟</span>
              )}
            </MDBModalBody>
            <MDBModalFooter>
              <>
                {itemLisetTime[0] === "add-flow" && (
                  <MDBBtn onClick={() => sendData()}> ثبت </MDBBtn>
                )}
                {itemLisetTime[0] === "delete" && (
                  <MDBBtn className="bg-danger" onClick={() => sendData()}>
                    حذف
                  </MDBBtn>
                )}
              </>

              {itemLisetTime[0] != "Team-assignment" && (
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
