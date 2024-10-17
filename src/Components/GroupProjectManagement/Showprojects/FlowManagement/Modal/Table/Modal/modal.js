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
  const [selectFilter, setSelectFilter] = useState("");
  const [schedule, setSchedule] = useState("");
  const [data, setData] = useState("");
  const [startTime, setStartTime] = useState("00:30"); // مقدار پیش‌فرض زمان شروع
  const [endTime, setEndTime] = useState("02:15");
  const [selectedDays, setSelectedDays] = useState([]); // لیست روزهای انتخاب‌شده
  const [inputValue, setInputValue] = useState("");
  const [getTimeUser, setGetTimeUser] = useState("");
  const [status, setStatus] = useState(false);

  const daysOfWeek = [
    { name: "شنبه", value: 0 },
    { name: "یکشنبه", value: 1 },
    { name: "دوشنبه", value: 2 },
    { name: "سه‌شنبه", value: 3 },
    { name: "چهارشنبه", value: 4 },
    { name: "پنج‌شنبه", value: 5 },
    { name: "جمعه", value: 6 },
  ];

  const [selectedItem, setSelectedItem] = useState({
    id: "",
    name: "",
  });
  const { catType } = useParams();
  const { projectId } = useParams();
  const handleSelect = (value) => {
    setSelectedItem({
      id: value.id,
      name: value.name,
    });
  };
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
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

  const SelectFil = (e) => {
    setSelectFilter(e.target.value);
  };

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
        setStatus(!status);
        setUpdateCounter(updateCounter + 1);
        setSelectFilter("");
      })
      .catch(function (error) {
        console.log(error);
      });
  };
  const datePickerRef = useRef();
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
                onClick={() => setToggleModalTime(!toggleModalTime)}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody style={{ overflow: "auto" }}>
              {itemLisetTime[0] === "Time-management" && (
                <>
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
                            // display: "inline-block", // برای نمایش خطی چک‌باکس
                            verticalAlign: "middle", // وسط‌چین کردن چک‌باکس به صورت عمودی
                            margin: "0 4px ", // فاصله از سمت راست چک‌باکس
                          }}
                        />
                        <label htmlFor={`day-${day.value}`}>{day.name}</label>
                      </div>
                    ))}
                  </div>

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

                            <td style={{display:"flex"}}>
                              <MDBBtn size="sm">ویرایش</MDBBtn>
                              <MDBBtn size="sm" className="bg-danger">
                                حذف
                              </MDBBtn>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4}>ایتیمی یافت نشد</td>
                        </tr>
                      )}
                    </MDBTableBody>
                  </MDBTable>

                  {/* <div
                    style={{
                      margin: " 15px  0px",
                    }}
                  >
                    {getTimeUser &&
                      getTimeUser !== "" &&
                      getTimeUser.length !== 0 &&
                      getTimeUser?.map((item, index) => (
                        <div
                          style={{
                            display: "flex",
                            margin: "10px 0",
                          }}
                        >
                          <p
                            style={{
                              margin: " 0px  4px",
                            }}
                          >
                            {index + 1}-
                          </p>
                          <p>{item.name}</p>
                          <div
                            style={{
                              display: "flex",
                              margin: "0px 5px",
                            }}
                          >
                            <p
                              style={{
                                margin: " 0px  5px",
                              }}
                            >
                              تاریخ شروع
                            </p>
                            <p
                              style={{
                                margin: " 0px  5px",
                              }}
                            >
                              {item.startTime}
                            </p>
                          </div>
                          <div
                            style={{
                              display: "flex",
                              margin: "0px 5px",
                            }}
                          >
                            <p>تاریخ پایان</p>
                            <p>{item.endTime}</p>
                          </div>
                        </div>
                      ))}
                  </div> */}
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
                onClick={() => setToggleModalTime(!toggleModalTime)}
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
