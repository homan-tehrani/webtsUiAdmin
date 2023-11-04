import React, {useState} from 'react';
import {MDBBtn, MDBInput, MDBIcon} from "mdb-react-ui-kit";
import axios from 'axios'
import {ApiPortalnativ} from '../../../Api/Api'
import {toast} from "react-toastify";
import {useCountState} from "../../../../providers/CountProvider";

const ButtomAddPortal = () => {
    const token = localStorage.getItem('TOKEN')
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [showPopconfirm, setShowPopconfirm] = useState(false);
    const [titleInput, setTitleInput] = useState("");
    const [mobileInput, setMobileInput] = useState("");
    const {statelDataListPortal} = useCountState()
    const [dataListPortal, setDataListPortal] = statelDataListPortal;
    const [messageError, setMessageError] = useState([])
    const Validation = () => {
        let messages = {
            'namePortal': "",
            'mobile': ""
        };
        if (!titleInput) {
            messages['namePortal'] = "نام پورتال الزامی است"
        } else {
            messages['namePortal'] = ''
        }
        var mobileInputCheck = true
        if (!mobileInput) {
            mobileInputCheck = false
            messages['mobile'] = "شماره موبایل الزامی است"
        } else if (mobileInput.length !== 11) {
            mobileInputCheck = false
            messages['mobile'] = "شماره موبایل صحیح نمی باشید"
        } else {
            messages['mobile'] = ''
        }
        if (mobileInputCheck && titleInput !== '') {
            setMessageError({"namePortal": "", "mobile": ""})
            return true
        } else {
            setMessageError(messages)
            return false
        }
    }
    const AddRole = () => {
        var statusValidation = Validation()
        if (statusValidation) {
            var dataJson = {"name": titleInput, "phoneNumber": mobileInput}
            var config = {
                method: 'post',
                url: `${ApiPortalnativ}/api/v1/portal/admin/addPortal/`,
                data: dataJson,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
            }
            setStatusLoaderinPage(['add', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        setStatusLoaderinPage(['add', false])
                        toast.success(res.data.message)
                        setDataListPortal(data => [res.data.data, ...dataListPortal]);
                        setTitleInput('')
                        setMobileInput('')
                        setMessageError([])
                        setShowPopconfirm(!showPopconfirm)
                    } else {
                        setStatusLoaderinPage(['add', false])
                        toast.warning(res.data.message)
                    }
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['add', false])
                    toast.error(error.response.data.message)
                });
        }
    }
    const Exit = () => {
        setTitleInput('')
        setMobileInput('')
        setMessageError([])
        setShowPopconfirm(!showPopconfirm);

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
                        <span className={"text__btn-popconfirm"}>افزودن پورتال</span>
                    </div>
                </MDBBtn>
            </div>
            <div className={`form__popconfirm ${showPopconfirm === true ? "show_popconfirm" : ""}`}>
                <div className={"wrapper__form-popconfirm"}>
                    <div className={"title__popconfirm"}>
                        <MDBInput
                            onChange={(e) => setTitleInput(e.target.value)}
                            label="نام پورتال"
                            id="role"
                            type="text"
                            value={titleInput}
                        />
                        <small
                            className={"error_message"}>{messageError.namePortal ? messageError.namePortal : ''}</small>
                    </div>
                    <div className={"title__popconfirm"}>
                        <MDBInput
                            onChange={(e) => setMobileInput(e.target.value)}
                            value={mobileInput}
                            label="شماره موبایل"
                            id="mobile"
                            type="number"
                        />
                        <small className={"error_message"}>{messageError.mobile ? messageError.mobile : ''}</small>
                    </div>
                    <div className={"d-flex part__btn-popconfirm"}>
                        <MDBBtn disabled={statusLoaderinPage[1] === true ? "disabled" : ""} id={'save'} color='success'
                                onClick={() => AddRole()}>
                            {
                                statusLoaderinPage[0] === "add" &&
                                statusLoaderinPage[1] === true ?
                                    <span className={"button--loading"}></span>
                                    :
                                    "ذخیره"
                            }</MDBBtn>
                        <MDBBtn
                            className="me-1 flex-fill"
                            color="secondary"
                            onClick={() => Exit()}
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