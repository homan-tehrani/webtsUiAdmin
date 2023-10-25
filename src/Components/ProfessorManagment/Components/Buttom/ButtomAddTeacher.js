import React, {useState} from 'react';
import {MDBBtn, MDBInput, MDBIcon} from "mdb-react-ui-kit";
import axios from 'axios'
import {ApiNativeTeacher} from '../../../Api/Api'
import {toast} from "react-toastify";
import {useCountState} from "../../../../providers/CountProvider";

const ButtomAddPortal = () => {
    const [showPopconfirm, setShowPopconfirm] = useState(false);
    const {statelDataListTeacher} = useCountState()
    const [titleInput, setTitleInput] = useState("");
    const [typeRole, setTypeRole] = useState("DEFAULT");
    const [dataListTeacher, setDataListTeacher] = statelDataListTeacher
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [messageError, setMessageError] = useState({"nameRole": "", "typeRole": ""})
    const Validation = () => {
        if (!titleInput) {
            setMessageError(messageError => ({
                ...messageError,
                nameRole: "نام پورتال الزامی است"
            }))
        } else {
            setMessageError(messageError => ({
                ...messageError,
                nameRole: ""
            }))
        }
        if (titleInput) {
            return true
        } else {
            return false
        }
    }
    const AddRole = () => {
        var statusValidation = Validation()
        if (statusValidation) {
            const token = localStorage.getItem('TOKEN')
            var dataJson = {"name": titleInput}
            setStatusLoaderinPage(['add', true])
            var config = {
                method: 'post',
                url: `${ApiNativeTeacher}api/v1/teacher/admin/addTeacher/`,
                data: dataJson,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            axios(config)
                .then(function (res) {
                    setStatusLoaderinPage(['add', false])
                    toast.success(res.data.message)
                    setDataListTeacher([res.data.data, ...dataListTeacher])
                    setShowPopconfirm(!showPopconfirm)
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['add', false])
                    console.log(error);
                });
        }
    }
    return (
        <div className={"wrapper__button_add-role"}>
            <div className={"wrapper__part-button"}>
                <MDBBtn
                    className={"me-1"}
                    color={"success"}
                    onClick={() => {
                        setShowPopconfirm(!showPopconfirm);
                    }}
                >
                    <div className={"d-flex align-items-center"}>
                        <MDBIcon fas icon="plus"/>
                        <span className={"text__btn-popconfirm"}>افزودن اساتید</span>
                    </div>
                </MDBBtn>
            </div>
            <div className={`form__popconfirm ${showPopconfirm === true ? "show_popconfirm" : ""}`}>
                <div className={"wrapper__form-popconfirm"}>
                    <div className={"title__popconfirm"}>
                        <MDBInput
                            onChange={(e) => setTitleInput(e.target.value)}
                            label="نام استاد"
                            id="role"
                            type="text"
                        />
                        <small className={"error_message"}>{messageError.nameRole ? messageError.nameRole : ''}</small>
                    </div>
                    <div className={"d-flex part__btn-popconfirm"}>
                        <MDBBtn disabled={statusLoaderinPage[1] === true ? "disabled" : ""}
                                onClick={() => AddRole()}>
                            {
                                statusLoaderinPage[0] === "add" &&
                                statusLoaderinPage[1] === true ?
                                    <span className={"button--loading"}>ذخیره</span>
                                    :
                                    "ذخیره"
                            }</MDBBtn>
                        <MDBBtn
                            className="me-1 flex-fill"
                            color="secondary"
                            onClick={() => {
                                setShowPopconfirm(!showPopconfirm);
                            }}
                        >
                            انصراف
                        </MDBBtn>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ButtomAddPortal;