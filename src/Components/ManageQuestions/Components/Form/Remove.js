import React, {useEffect, useMemo, useRef, useState} from "react";
import {DatePicker} from "zaman";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBTextArea} from "mdb-react-ui-kit";
import proImg from '../../../../Assets/image/imege.jpg'
import {ApiSurvey} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";
import {useParams} from 'react-router-dom';

const Remove = () => {
    const {id} = useParams()
    const token = localStorage.getItem('TOKEN')
    const navigate = useNavigate()
    const {stateDataEdit, stateModalUser, statelDataListQuestions} = useCountState();
    const [dataEdit, setDataEdit] = stateDataEdit
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [dataListQuestions, setDataListQuestions] = statelDataListQuestions
    const toggleShow = () => {
        setDataEdit([])
        setToggleModalUser(false)
    }
    const RefreshData = () => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiSurvey}v1/survey/question/questionsAdmin/?servey_id=${id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setDataListQuestions(res.data.data)
                setStatusLoaderinPage(['remove', false])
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
            url: `${ApiSurvey}v1/survey/question/deleteQuestion/?question_id=${dataEdit.id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                RefreshData()
                toast.success(res.data.message)

            })
            .catch(function (error) {
                toast.error("عملیات انجام نشد.")
                setStatusLoaderinPage(['remove', false])
                console.log(error)
            });
    }

    return (
        <div className={'show__data-modal show__form_survay-remove'}>
            <div className={"wrapper__body-modal"}>
                <p>آیا از حذف سوال مطمئن هستید؟</p>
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