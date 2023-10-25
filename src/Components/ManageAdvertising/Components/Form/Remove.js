import React, {useEffect, useMemo, useRef, useState} from "react";
import {DatePicker} from "zaman";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBTextArea} from "mdb-react-ui-kit";
import proImg from '../../../../Assets/image/imege.jpg'
import {ApiNativeTeacher} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";

const Remove = () => {
    const token = localStorage.getItem('TOKEN')
    const navigate = useNavigate()
    const {stateDataEdit, stateModalUser, statelDataListAdvantage} = useCountState();
    const [dataEdit, setDataEdit] = stateDataEdit
    const [dataListAdvantage, setDataListAdvantage] = statelDataListAdvantage
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const toggleShow = () => {
        setDataEdit([])
        setToggleModalUser(false)
    }

    const handleClick = () => {
        const token = localStorage.getItem('TOKEN')
        setStatusLoaderinPage(['remove', true])
        var config = {
            method: 'put',
            url: `${ApiNativeTeacher}api/v1/teacher/admin/disadddddbleTeacher/?id=${dataEdit.id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                const filteredData = dataListAdvantage.filter(item => item.id !== dataEdit.id);
                setDataListAdvantage(filteredData);
                setStatusLoaderinPage(['remove', false])
                toggleShow()
                toast.success(res.data.message)
            })
            .catch(function (error) {
                toast.error(error.response.data.message)
                setStatusLoaderinPage(['remove', false])
                console.log(error)
            });
    }

    return (
        <div className={'show__data-modal show__form_survay-remove'}>
            <div className={"wrapper__body-modal"}>
                <p>آیا از حذف کردن تبیلغ مطمئن هستید؟</p>
            </div>
            <div className={"modal-footer d-flex "}>
                <MDBBtn disabled={statusLoaderinPage[1] === true ? "disabled" : ""} id={'save'} color='success'
                        onClick={() => handleClick()}>
                    {
                        statusLoaderinPage[0] === "remove" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading"}>بله</span>
                            :
                            "بله"
                    }
                </MDBBtn>
                <MDBBtn id={'close'} color='secondary' onClick={() => toggleShow()}>انصراف</MDBBtn>
            </div>

        </div>);
}

export default Remove;