import React, {useEffect, useMemo, useRef, useState} from "react";
import {DatePicker} from "zaman";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBTextArea} from "mdb-react-ui-kit";
import proImg from '../../../../Assets/image/imege.jpg'
import {ApiSurvey} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";

const Remove = () => {
    const token = localStorage.getItem('TOKEN')
    const navigate = useNavigate()
    const {stateModalUser, stateDataEdit} = useCountState();
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [dataEdit, setDataEdit] = stateDataEdit
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const toggleShow = () => {
        setToggleModalUser(false)
        setDataEdit([])
    }
    const handleClick = () => {

    }

    return (
        <div className={'show__data-modal show__form_survay-remove'}>
            {console.log(dataEdit)}
            <div className={"wrapper__body-modal"}>
                <div className={"wrapper__list_user-survey"}>
                    <div className={"title__item__survay"}>
                        سوال
                    </div>
                    <div className={"list__survay_item"}>
                        {dataEdit.length !== 0 && dataEdit.map((item, index) => (
                            <div className={"part__survay"}>
                                <div className={"wrapper__title_survays"}>
                                    <div className={"title__survay"}>
                                        {item.title}
                                    </div>
                                    <div className={"list__survay d-flex justify-content-between"}>
                                        {item.choices.length !== 0 && item.choices.map((item, index) => (
                                            <div className={"item__survay d-flex align-items-center"}>
                                                <span>{item.title}</span>
                                                <span className={item.isChosen ? 'active' : ''}></span>
                                            </div>
                                        ))
                                        }
                                    </div>

                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className={"modal-footer d-flex "}>
                <MDBBtn id={'close'} color='secondary' onClick={() => toggleShow()}>خروج</MDBBtn>
            </div>

        </div>);
}

export default Remove;