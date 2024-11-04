import { TimePicker } from "@vaadin/react-components/TimePicker.js";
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
  MDBTable,
  MDBTableBody,
  MDBTableHead,
} from "mdb-react-ui-kit";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useCountState } from "../../../../../../providers/CountProvider";
import { ApiWorkFlow } from "../../../../../Api/Api";

const ModalTime = ({}) => {
  const { stateModalTime, stateItemLiset } = useCountState();
  const [toggleModalTime, setToggleModalTime] = stateModalTime;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [optionFlow, setOptionFlow] = useState("");
  const [schedule, setSchedule] = useState("");
  const [data, setData] = useState("");
  const [startTime, setStartTime] = useState("07:00");
  const [endTime, setEndTime] = useState("07:00");
  const [selectedDays, setSelectedDays] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [getTimeUser, setGetTimeUser] = useState("");
  const [status, setStatus] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [selectedItem, setSelectedItem] = useState({
    id: "",
    name: "",
  });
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
    setStartTime("07:00");
    setEndTime("07:00");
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
  useEffect(() => {
    if (itemLiset[0] === "Time-management") {
      const token = localStorage.getItem("TOKEN");
      var config = {
        method: "get",
        url: `${ApiWorkFlow}v1/userSchedule/userScheduleApi/userScheduleByProjectFlow/?user_project_workFlow_id=${itemLiset[1]}`,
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
  }, [itemLiset, status]);
  const handleDayChange = (value) => {
    if (selectedDays.includes(value)) {
      setSelectedDays(selectedDays.filter((day) => day !== value));
    } else {
      setSelectedDays([...selectedDays, value]);
    }
  };
  const sendData = () => {
    var config = {};
    const token = localStorage.getItem("TOKEN");
    if (itemLiset[0] === "Time-management") {
      config = {
        method: "post",
        url: `${ApiWorkFlow}v1/userSchedule/userScheduleApi/addUserSchedule/`,
        data: {
          startTime: startTime,
          endTime: endTime,
          scheduleCategory_id: selectedItem.id,
          name: inputValue ? inputValue : selectedItem.name,
          weekDays: selectedDays,
          UserProjectWorkFlow_id: itemLiset[1],
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
    } else if (itemLiset[0] === "delete") {
      config = {
        method: "post",
        url: `${ApiWorkFlow}v1/WorkFlow/User_Project_WorkFlow/User_Project_WorkFlowApi/deleteUserProjectFlow/`,
        data: {
          project_workFlow_id: itemLiset[1],
          user_id: itemLiset[2],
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
        UserProjectWorkFlow_id: itemLiset[1],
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
    setStartTime("07:00");
    setEndTime("07:00");
    setSelectedItem({});
    setInputValue("");
    setSelectedDays([]);
    setEditItem(null);
    setOpenConfirm(null);
  };
  console.log("1", toggleModalTime);

  return (
    <>
      <MDBModal tabIndex="-1" show={toggleModalTime}>
        <MDBModalDialog
          size={`${itemLiset[0] === "Time-management" && "lg"}`}
          centered={itemLiset[0] === "Team-assignment" ? false : true}
        >
          <MDBModalContent
            style={{ zIndex: 1050, position: "relative", height: "75vh" }}
          >
            <MDBModalHeader
              className={`${
                itemLiset[0] === "delete" ? "bg-danger" : "bg-primary"
              }`}
            >
              <MDBModalTitle>
                {itemLiset[0] === "Time-management" && " مدیریت زمان بندی"}
              </MDBModalTitle>
              <MDBBtn
                className="btn-close btn-close-white"
                color="none"
                onClick={toggleModal}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody style={{ overflow: "auto" }}>
              {itemLiset[0] === "Time-management" && (
                <>
                  {/*    time    */}
                  <div>
                    <TimePicker
                      label="زمان شروع"
                      value={startTime}
                      min="07:00"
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
                      min="07:00"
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
                      marginTop: "20px",
                    }}
                  >
                    <div style={{ width: "50%", margin: "0 0 0 5px" }}>
                      <MDBInput
                        label="نام"
                        value={inputValue}
                        onChange={handleInputChange}
                        style={{ marginTop: "1px", padding: "5px" }}
                      />
                    </div>
                    <select
                      style={{
                        width: "50%",
                        padding: "0",
                        position: "relative",
                        borderRadius: "6px",
                      }}
                      value={selectedItem.id || ""} // تنظیم مقدار انتخاب شده
                      onChange={(e) => {
                        const selectedItem = schedule.find(
                          (item) => item.id === parseInt(e.target.value, 10)
                        );
                        handleSelect(selectedItem);
                      }}
                    >
                      <option hidden selected>
                        انتخاب کنید
                      </option>
                      {schedule?.length !== 0 &&
                        schedule?.map((item, index) => (
                          <option
                            key={index}
                            style={{
                              borderRadius: "10px",
                              cursor: "pointer",
                              backgroundColor:
                                selectedItem?.id === item?.id
                                  ? "#3472ce63"
                                  : "transparent",
                            }}
                            value={item?.id} // مقدار value را به id آیتم تنظیم کنید
                          >
                            {item?.name}
                          </option>
                        ))}
                    </select>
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
                  <div
                    style={{
                      maxHeight: "300px",
                      overflowY: "auto",
                      width: "100%",
                    }}
                  >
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
                          <th scope="col"> دسته بندی</th>
                          <th scope="col">عملیات</th>
                        </tr>
                      </MDBTableHead>

                      <MDBTableBody  style={{ overflowY: "auto" , }} >
                        {getTimeUser &&
                        getTimeUser !== "" &&
                        getTimeUser?.length !== 0 ? (
                          getTimeUser?.map((item, index) => (
                            <tr
                              className={"wrapper__tbody-body border-bottom"}
                              style={{ backgroundColor: `${item.status === false && "#dedede"} `,}}
                              key={index}
                            >
                              <td>{index + 1}</td>
                              <td>{item.name}</td>
                              <td>
                                {item?.startTime.match(/^(\d{2}:\d{2})/)[1]}
                              </td>
                              <td>{item?.endTime.match(/^(\d{2}:\d{2})/)[1]}</td>
                              <td>{convertWeekDaysToNames(item?.weekDays)}</td>
                              <td>{schedule?.find(s=>s?.id === item?.category?.id)?.name}</td>
{/* <td>
  {console.log("first",schedule,item)}dsfdfds
</td> */}
                              <td
                                style={{
                                  display: "flex",
                                  position: "relative",
                                }}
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
                  </div>
                </>
              )}
            </MDBModalBody>
            <MDBModalFooter>
              <>
                {itemLiset[0] === "Time-management" && (
                  <MDBBtn onClick={() => sendData()}> ثبت </MDBBtn>
                )}
                {itemLiset[0] === "delete" && (
                  <MDBBtn className="bg-danger" onClick={() => sendData()}>
                    حذف
                  </MDBBtn>
                )}
              </>

              <MDBBtn color="secondary" onClick={toggleModal}>
                انصراف
              </MDBBtn>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default ModalTime;
