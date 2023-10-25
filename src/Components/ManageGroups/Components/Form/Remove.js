import React, {useEffect, useMemo, useRef, useState} from "react";
import {DatePicker} from "zaman";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBTextArea} from "mdb-react-ui-kit";
import proImg from '../../../../Assets/image/imege.jpg'
import {ApiNativeTicket} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";

const Remove = () => {
    const token = localStorage.getItem('TOKEN')
    const navigate = useNavigate()
    const {stateDataEdit, stateModalUser, statelDataListGroup} = useCountState();
    const [dataEdit, setDataEdit] = stateDataEdit
    const [dataListGroup, setDataListGroup] = statelDataListGroup
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const toggleShow = () => {
        setDataEdit([])
        setToggleModalUser(false)
    }
    const RefreshData = () => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiNativeTicket}api/group/admin/groups/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setStatusLoaderinPage(['remove', false])
                setDataListGroup(res.data.data)
                toggleShow()
            })
            .catch(function (error) {
                setStatusLoaderinPage(['remove', false])
                console.log(error);
            });
    }
    const handleClick = () => {
        const token = localStorage.getItem('TOKEN')
        setStatusLoaderinPage(['remove', true])
        var config = {
            method: 'put',
            url: `${ApiNativeTicket}api/group/admin/removeGroup/`,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            data: {'id': dataEdit.id}
        }
        axios(config)
            .then(function (res) {
                RefreshData()
            })
            .catch(function (error) {
                setStatusLoaderinPage(['remove', false])
                console.log(error)
            });
    }

    return (
        <div className={'show__data-modal show__form_survay-remove'}>
            <div className={"wrapper__body-modal"}>
                <p>آیا از حذف نظرسنجی مطمئن هستید؟</p>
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