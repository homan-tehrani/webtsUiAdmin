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
  MDBTableBody,
  MDBAccordion,
  MDBAccordionItem,
  MDBTableHead,
  MDBTable,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../../../../../providers/CountProvider";
import { ApiWorkFlow } from "../../../../../../Api/Api";
import { useParams } from "react-router-dom";
// import Table from "./Table/table";
import DatePicker, { DateObject, Value } from "react-multi-date-picker";
// import TimePicker from "react-multi-date-picker/plugins/time_picker";
import Toolbar from "react-multi-date-picker/plugins/toolbar";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import weekends from "react-multi-date-picker/plugins/highlight_weekends";
import { TimePicker } from "@vaadin/react-components/TimePicker.js";

const Modal = ({ updateCounter, setUpdateCounter }) => {
  const { stateModalTime, stateItemLisetTime } = useCountState();
  const [toggleModalTime, setToggleModalTime] = stateModalTime;
  const [itemLisetTime, setItemLisetTime] = stateItemLisetTime;
  const [optionFlow, setOptionFlow] = useState("");
  const [schedule, setSchedule] = useState("");
  const [data, setData] = useState("");
  const [startTime, setStartTime] = useState("00:00");
  const [endTime, setEndTime] = useState("00:00");
  const [selectedDays, setSelectedDays] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [getTimeUser, setGetTimeUser] = useState("");
  const [status, setStatus] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(null);
  const [editItem, setEditItem] = useState(null);

  const { catType } = useParams();
  const { projectId } = useParams();
  const handleDeleteClick = (index) => {
    setOpenConfirm(index);
  };
  const handleDelete = (id) => {
    const token = localStorage.getItem("TOKEN");

    var config = {};
    config = {
      method: "delete",
      url: `${ApiWorkFlow}v1/userSchedule/userScheduleApi/deleteUserSchedule/`,
      data: {
        id: id,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        toast.success(res.data.message);
        setStatus(!status);
        setOpenConfirm(!openConfirm);
      })
      .catch(function (error) {
        console.log(error);
        toast.error(error.response?.data?.message);
      });
  };
  const handleCancelDelete = () => {
    setOpenConfirm(!openConfirm);
  };
  const daysOfWeek = [
    { name: "شنبه", value: 0 },
    { name: "یکشنبه", value: 1 },
    { name: "دوشنبه", value: 2 },
    { name: "سه‌شنبه", value: 3 },
    { name: "چهارشنبه", value: 4 },
    { name: "پنج‌شنبه", value: 5 },
    { name: "جمعه", value: 6 },
  ];
  const daysOfWeek2 = [
    "شنبه",
    "یکشنبه",
    "دوشنبه",
    "سه‌شنبه",
    "چهارشنبه",
    "پنج‌شنبه",
    "جمعه",
  ];
  const convertWeekDaysToNames = (weekDays) => {
    const daysArray = JSON.parse(weekDays); // تبدیل رشته به آرایه
    return daysArray.map((day) => daysOfWeek2[day]).join(", ");
  };
  const [selectedItem, setSelectedItem] = useState({
    id: "",
    name: "",
  });
  const handleSelect = (value) => {
    setSelectedItem({
      id: value.id,
      name: value.name,
    });
  };
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleEditClick = (item) => {
    setEditItem(item);
    setStartTime(item.startTime);
    setEndTime(item.endTime);
    setSelectedItem({ id: item.category.id, name: item.category.name });
    setInputValue(item.name);
    setSelectedDays(JSON.parse(item.weekDays));
  };
  const handleCancelEdit = () => {
    setEditItem(null); 
    setStartTime("00:00"); 
    setEndTime("00:00"); 
    setSelectedItem({ id: "", name: "" }); 
    setInputValue("");
    setSelectedDays([]); 
  };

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

    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/userSchedule/scheduleCategoryApi/getScheduleCategory/`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        setSchedule(res.data.data);
      })
      .catch(function (error) {
        console.log(error);
        toast.error(error.response?.data?.message);
      });
  }, [catType, projectId]);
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
  useEffect(() => {
    if (itemLisetTime[0] === "Time-management") {
      const token = localStorage.getItem("TOKEN");

      var config = {
        method: "get",
        url: `${ApiWorkFlow}v1/userSchedule/userScheduleApi/userScheduleByProjectFlow/?user_project_workFlow_id=${itemLisetTime[1]}`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      axios(config)
        .then(function (res) {
          setGetTimeUser(res.data.data);
        })
        .catch(function (error) {
          console.log(error);
          toast.error(error.response?.data?.message);
        });
    }
  }, [itemLisetTime, status]);
  const handleDayChange = (value) => {
    // بررسی اضافه یا حذف شدن روز از لیست
    if (selectedDays.includes(value)) {
      setSelectedDays(selectedDays.filter((day) => day !== value));
    } else {
      setSelectedDays([...selectedDays, value]);
    }
  };
  const sendData = () => {
    var config = {};
    const token = localStorage.getItem("TOKEN");
    if (itemLisetTime[0] === "Time-management") {
      config = {
        method: "post",
        url: `${ApiWorkFlow}v1/userSchedule/userScheduleApi/addUserSchedule/`,
        data: {
          startTime: startTime,
          endTime: endTime,
          scheduleCategory_id: selectedItem.id,
          name: inputValue ? inputValue : selectedItem.name,
          weekDays: selectedDays,
          UserProjectWorkFlow_id: itemLisetTime[1],
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    } else if (itemLisetTime[0] === "delete") {
      config = {
        method: "post",
        url: `${ApiWorkFlow}v1/teamWorkFlow/teamWorkFlowAdminApi/assignTeamToWorkFlow/`,
        data: {
          PworkFlow_id: itemLisetTime[1],
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    }
    axios(config)
      .then((res) => {
        toast.success(res.data.message);
        setStatus(!status);
        resetForm();
        setUpdateCounter(updateCounter + 1);
      })
      .catch(function (error) {
        console.log(error);
      });
  };
  const handleUpdateSubmit = () => {
    const token = localStorage.getItem("TOKEN");

    const config = {
      method: "put",
      url: `${ApiWorkFlow}v1/userSchedule/userScheduleApi/editUserSchedule/`,
      data: {
        id: editItem.id,
        startTime: startTime,
        endTime: endTime,
        scheduleCategory_id: selectedItem.id,
        name: inputValue ? inputValue : selectedItem.name,
        weekDays: selectedDays,
        UserProjectWorkFlow_id:itemLisetTime[1],
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        toast.success(res.data.message);
        setStatus(!status); 
        setEditItem(null); 
        resetForm();
        setUpdateCounter(updateCounter + 1);
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.response?.data?.message);
      });
  };

 
  const toggleModal = () => {
    setToggleModalTime(!toggleModalTime);
    
      resetForm(); 
  };
   const resetForm = () => {
    setStartTime("00:00"); // Reset start time
    setEndTime("00:00"); // Reset end time
    setSelectedItem({ id: "", name: "" }); // Clear selected item
    setInputValue(""); // Clear input value
    setSelectedDays([]); // Clear selected days
    setEditItem(null); // Clear edit state if used
    setOpenConfirm(null); // Close any confirmation modals
  };

  return (
    <>
      <MDBModal tabIndex="-1" show={toggleModalTime}>
        <MDBModalDialog
          size={`${itemLisetTime[0] === "Time-management" && "lg"}`}
          centered={itemLisetTime[0] === "Team-assignment" ? false : true}
        >
          <MDBModalContent
            style={{ zIndex: 1050, position: "relative", height: "75vh" }}
          >
            <MDBModalHeader
              className={`${
                itemLisetTime[0] === "delete" ? "bg-danger" : "bg-primary"
              }`}
            >
              <MDBModalTitle>
                {itemLisetTime[0] === "Time-management"
                  ? " مدیریت زمان بندی"
                  : "حذف جریان"}
              </MDBModalTitle>
              <MDBBtn
                className="btn-close btn-close-white"
                color="none"
                onClick={toggleModal}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody style={{ overflow: "auto" }}>
              {itemLisetTime[0] === "Time-management" && (
                <>
                  {/*    time    */}
                  <div>
                    <TimePicker
                      label="زمان شروع"
                      value={startTime}
                      step={60 * 15}
                      style={{
                        margin: "0px 15px",
                        borderColor: startTime > endTime ? "red" : "initial",
                        borderWidth: startTime > endTime ? "2px" : "1px",
                        borderStyle: startTime > endTime ? "solid" : "none",
                        borderRadius: "10px",
                        padding: "3px",
                      }}
                      onChange={(e) => setStartTime(e.target.value)}
                    />
                    <TimePicker
                      label="زمان پایان"
                      value={endTime}
                      step={60 * 15}
                      style={{
                        borderColor: startTime > endTime ? "red" : "initial",
                        borderWidth: startTime > endTime ? "2px" : "1px",
                        borderStyle: startTime > endTime ? "solid" : "none",
                        borderRadius: "10px",
                        padding: "3px",
                      }}
                      onChange={(e) => setEndTime(e.target.value)}
                    />
                    <div>
                      {startTime > endTime && (
                        <>
                          <p
                            style={{
                              color: "red",
                            }}
                          >
                            زمان شروع نباید از زمان پایان بزرگتر باشد
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                  {/*    days   */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "start",
                      margin: " 15px  0px",
                    }}
                  >
                    <h6
                      style={{
                        margin: " 4px  0px",
                      }}
                    >
                      روزهای هفته:
                    </h6>
                    {daysOfWeek.map((day) => (
                      <div
                        key={day.value}
                        style={{
                          display: "flex",
                          justifyContent: "start",
                          margin: "0px 7px",
                        }}
                      >
                        <input
                          type="checkbox"
                          id={`day-${day.value}`}
                          value={day.value}
                          checked={selectedDays.includes(day.value)}
                          onChange={() => handleDayChange(day.value)}
                          style={{
                            width: "100%",
                            height: "100%",
                            verticalAlign: "middle",
                            margin: "0 4px ",
                          }}
                        />
                        <label htmlFor={`day-${day.value}`}>{day.name}</label>
                      </div>
                    ))}
                  </div>
                  {/*    name & cat    */}
                  <div
                    style={{
                      display: "flex",
                      marginTop: "40px",
                    }}
                  >
                    <div style={{ width: "50%", margin: "0 0 0 5px" }}>
                      <MDBInput
                        label="نام"
                        value={inputValue}
                        onChange={handleInputChange}
                        style={{ marginTop: "1px", padding: "15px" }}
                      />
                    </div>
                    <MDBAccordion style={{ width: "50%", padding: "0" }}>
                      <MDBAccordionItem collapseId={1} headerTitle="دسته بندی">
                        {schedule.length !== 0 &&
                          schedule?.map((item, index) => (
                            <div
                              key={index}
                              style={{
                                borderRadius: "18px",
                                padding: "4px",
                                cursor: "pointer",
                                backgroundColor:
                                  selectedItem.id === item.id
                                    ? "#3472ce63"
                                    : "transparent",
                              }}
                              onClick={() =>
                                handleSelect({ id: item.id, name: item.name })
                              }
                            >
                              {item.name}
                            </div>
                          ))}
                      </MDBAccordionItem>
                    </MDBAccordion>
                  </div>
                  {editItem && (
                    <div style={{ marginTop: "15px" }}>
                      <MDBBtn onClick={handleUpdateSubmit}>ثبت</MDBBtn>
                      <MDBBtn
                        color="secondary"
                        onClick={handleCancelEdit}
                        style={{ marginLeft: "10px" }}
                      >
                        انصراف
                      </MDBBtn>
                    </div>
                  )}

                  <MDBTable
                    align="middle"
                    style={{
                      marginTop: "30px",
                    }}
                  >
                    <MDBTableHead className={"wrapper__thead"}>
                      <tr>
                        <th scope="col"> شماره</th>
                        <th scope="col"> نام</th>
                        <th scope="col"> زمان شروع </th>
                        <th scope="col"> زمان پایان</th>
                        <th scope="col"> روز ها </th>
                        <th scope="col">عملیات</th>
                      </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                      {getTimeUser &&
                      getTimeUser !== "" &&
                      getTimeUser.length !== 0 ? (
                        getTimeUser?.map((item, index) => (
                          <tr
                            className={"wrapper__tbody-body border-bottom"}
                            key={index}
                          >
                            <td>{index + 1}-</td>
                            <td>{item.name}</td>
                            <td>{item.startTime}</td>
                            <td>{item.endTime}</td>
                            <td>{convertWeekDaysToNames(item.weekDays)}</td>
                            <td
                              style={{ display: "flex", position: "relative" }}
                            >
                              <MDBBtn
                                size="sm"
                                onClick={() => handleEditClick(item)}
                              >
                                ویرایش
                              </MDBBtn>
                              <MDBBtn
                                size="sm"
                                className="bg-danger"
                                onClick={() => handleDeleteClick(index)}
                              >
                                حذف
                              </MDBBtn>
                              {openConfirm === index && (
                                <div
                                  style={{
                                    position: "absolute",
                                    backgroundColor: "white",
                                    padding: "10px",
                                    border: "1px solid #ccc",
                                    borderRadius: "5px",
                                    top: "35px",
                                    zIndex: 1,
                                  }}
                                >
                                  آیا از حذف کردن مطمئن هستید؟
                                  <div style={{ marginTop: "10px" }}>
                                    <MDBBtn
                                      size="sm"
                                      className="bg-danger"
                                      onClick={() => handleDelete(item.id)}
                                    >
                                      بله
                                    </MDBBtn>
                                    <MDBBtn
                                      size="sm"
                                      color="secondary"
                                      onClick={handleCancelDelete}
                                    >
                                      خیر
                                    </MDBBtn>
                                  </div>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={6}>آیتمی یافت نشد</td>
                        </tr>
                      )}
                    </MDBTableBody>
                  </MDBTable>
                </>
              )}
              {itemLisetTime[0] === "delete" && (
                <span>آیا از حذف کردن این جریان مطمعن هستید ؟</span>
              )}
            </MDBModalBody>
            <MDBModalFooter>
              <>
                {itemLisetTime[0] === "Time-management" && (
                  <MDBBtn onClick={() => sendData()}> ثبت </MDBBtn>
                )}
                {itemLisetTime[0] === "delete" && (
                  <MDBBtn className="bg-danger" onClick={() => sendData()}>
                    حذف
                  </MDBBtn>
                )}
              </>

              <MDBBtn
                color="secondary"
                onClick={toggleModal}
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
