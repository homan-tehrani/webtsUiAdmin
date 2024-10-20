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
import { useCountState } from "../../../../../../../providers/CountProvider";
import { ApiWorkFlow } from "../../../../../../Api/Api";

const ModalDel = ({ updateCounter, setUpdateCounter }) => {
  const { stateModalTime, stateItemLisetTime } = useCountState();
  const [toggleModalTime, setToggleModalTime] = stateModalTime;
  const [itemLisetTime, setItemLisetTime] = stateItemLisetTime;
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
    if (itemLisetTime[0] === "delete") {
      config = {
        method: "post",
        url: `${ApiWorkFlow}v1/WorkFlow/User_Project_WorkFlow/User_Project_WorkFlowApi/deleteUserProjectFlow/`,
        data: {
          project_workFlow_id: itemLisetTime[1],
          user_id: itemLisetTime[2],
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
        UserProjectWorkFlow_id: itemLisetTime[1],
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
        setUpdateCounter(updateCounter + 1);
      })
      .catch((error) => {
        console.log(error);
        toast.error(error.response?.data?.message);
      });
  };
  const toggleModal = () => {
    setToggleModalTime(!toggleModalTime);

  };
 

  return (
    <>
      <MDBModal tabIndex="-1" show={toggleModalTime}>
        <MDBModalDialog
          size={"md"}
          centered={ true}
        >
          <MDBModalContent
            style={{ zIndex: 1050, position: "relative", height: "75vh" }}
          >
            <MDBModalHeader
              className={ "bg-danger"}
            >
              <MDBModalTitle>
                   حذف جریان
              </MDBModalTitle>
              <MDBBtn
                className="btn-close btn-close-white"
                color="none"
                onClick={toggleModal}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody style={{ overflow: "auto" }}>
             
              {itemLisetTime[0] === "delete" && (
                <span>آیا از حذف کردن این جریان مطمعن هستید ؟</span>
              )}
            </MDBModalBody>
            <MDBModalFooter>
              <>
                {itemLisetTime[0] === "delete" && (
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

export default ModalDel;
