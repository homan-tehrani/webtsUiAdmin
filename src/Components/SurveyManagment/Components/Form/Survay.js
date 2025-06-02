import React, {useEffect, useMemo, useRef, useState} from "react";
import {DatePicker} from "zaman";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBTextArea, MDBSwitch} from "mdb-react-ui-kit";
import proImg from '../../../../Assets/image/imege.jpg'
import {ApiSurvey} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";

const Survay = () => {
    const token = localStorage.getItem('TOKEN')
    const navigate = useNavigate()
    const {stateDataEdit, statelDataListSurvey, stateModal, stateModalUser, stateOperation} = useCountState();
    const [dataListSurvey, setDataListSurvey] = statelDataListSurvey
    const [dataEdit, setDataEdit] = stateDataEdit
    const [idOperation, setIdOperation] = stateOperation
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [validationMessages, setValidationMessages] = useState([]);
    const [formData, setFormData] = useState({
        'image': proImg,
        'timeDuration': "",
        'title': "",
        'status': false,
        'description': "",
    });
    var moon = {
        "Jan": '1',
        "Feb": '2',
        "Mar": '3',
        "Apr": '4',
        "May": '5',
        "Jun": '6',
        "Jul": '7',
        "Aug": '8',
        "Sep": '9',
        "Oct": '10',
        "Nov": '11',
        "Dec": '12'
    }
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const handleChange = (e) => {
        if (e.target.name === "image") {
            if (e.target.files) {
                setFormData({...formData, [e.target.name]: e.target.files[0]});
            }
        } else if (e.target.type === "checkbox") {
            setFormData({...formData, [e.target.name]: e.target.checked});
        } else {
            setFormData({...formData, [e.target.name]: e.target.value});
        }
    }
    const RefreshData = () => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiSurvey}v1/survey/survey/surveies/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setStatusLoaderinPage(['portal', false])
                setDataListSurvey(res.data.data)
                toggleShow()
            })
            .catch(function (error) {
                setStatusLoaderinPage(['portal', false])
                console.log(error);
            });


    }
    useEffect(() => {
        if (dataEdit.length !== 0) {
            var itemList = {
                'description': dataEdit?.description,
                'image': dataEdit?.image === null ? proImg : dataEdit?.image,
                'timeDuration': dataEdit?.timeDuration,
                'title': dataEdit?.title,
                'status': dataEdit?.status,
            }
            setFormData(itemList);
        }
    }, [dataEdit])
    const handleClick = () => {
        if (validateForm()) {
            var dataForm = new FormData();
            dataForm.append('title', formData?.title);
            dataForm.append('timeDuration', formData?.timeDuration);
            dataForm.append('status', formData?.status ? 1 : 0);
            if (dataEdit?.image !== formData?.image)
                dataForm.append('image', formData?.image);
            dataForm.append('description', formData?.description);
            if (idOperation === 'survey_edit')
                dataForm.append('survey_id', dataEdit?.id);

            var config = {}
            if (idOperation === 'survey_edit') {
                config = {
                    method: 'put',
                    url: `${ApiSurvey}v1/survey/survey/editSurvey/`,
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    data: dataForm
                };
            } else {
                config = {
                    method: 'post',
                    url: `${ApiSurvey}v1/survey/survey/addSurvey/`,
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    data: dataForm
                };
            }
            setStatusLoaderinPage(['portal', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        toast.success(res.data.message)
                        RefreshData()
                    } else if (res.data.code === 402) {
                        toast.error(res.data.message)
                        navigate('/Login')
                    } else {

                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['portal', false])
                    toast.error(error?.response?.data?.message)
                });
        }

    }
    const toggleShow = () => {
        setDataEdit([])
        setToggleModalUser(false)
        setValidationMessages([]);
        setFormData({
            'image': proImg,
            'timeDuration': "",
            'title': "",
            'description': "",
            'status': false,
        })
    }
    const validateForm = () => {
        const {
            image,
            timeDuration,
            title,
            description,
            status,
        } = formData;
        setValidationMessages([]);
        let messages = {
            'image': "",
            'timeDuration': "",
            'title': "",
            'status': "",
            'description': "",
        };
        if (!timeDuration) {
            messages["timeDuration"] = "تاریخ ایجاد الزامی است.";
        }
        if (!title) {
            messages["title"] = "عنوان الزامی است";
        }
        if (!description) {
            messages["description"] = "توضیحات الزامی است";
        }
        if (status === '') {
            messages["status"] = "وضعیت الزامی است";
        }
        if (image === proImg) {
            messages["image"] = "تصویر الزامی است";
        }
        if (timeDuration !== '' && title !== '' && description !== '' && status !== '' && image !== proImg) {
            return true
        } else {
            toast.error("موارد الزامی را پر کنید")
        }
        setValidationMessages(messages);
    }

    const sedDateTime = (dateTime, type) => {
        if (type === 'timeDuration') {
            var dateTimeEvent = dateTime?.toString()?.split(" ")
            var convertDateTime = `${dateTimeEvent[3]}-${moon[dateTimeEvent[1]]}-${dateTimeEvent[2]} `
            setFormData({...formData, 'timeDuration': convertDateTime});
        }
    }
    return (
        <div className={'show__data-modal show__form_survay'}>
            <form className={"w-100"} style={{display: 'flex', flexDirection: 'column'}}>
                <div className={'row'}>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 `}>
                        <div className={`wrapper__input-survay ${validationMessages.title ? "error_border" : ""}`}>
                            <MDBInput label='عنوان' id='title' type='text'
                                      className={validationMessages.title ? "error_input" : ""}
                                      value={formData?.title || ''}
                                      name={'title'}
                                      onChange={(e) => handleChange(e)}/>
                            <p className={"error_message"}>{validationMessages.title ? validationMessages.title : ""}</p>
                        </div>
                        <div
                            className={`wrapper__input-survay  ${validationMessages.timeDuration ? "error_border" : ""}`}>
                            <MDBInput label='مدت زمان' id='timeDuration' type='text'
                                      className={validationMessages.timeDuration ? "error_input" : ""}
                                      value={formData?.timeDuration || ''}
                                      name={'timeDuration'}
                                      onChange={(e) => handleChange(e)}/>
                            <p className={"error_message"}>{validationMessages.timeDuration ? validationMessages.timeDuration : ""}</p>
                        </div>

                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.image ? "error_border" : ""}`}>
                        <div className={"part__img-survay"}>
                            <div className={"input__upload-img-survay cursor-pointer"}>
                                <input accept="image/*" id="icon-button-file"
                                       type="file" style={{display: 'none'}} name={'image'}
                                       onChange={(e) => handleChange(e)}
                                />
                                <label htmlFor="icon-button-file">
                                    <div className={"part__item-img"}>
                                        {
                                            <div style={{
                                                backgroundImage: `url(${typeof formData?.image === "string" ? formData?.image : URL.createObjectURL(formData?.image)})`
                                            }}>
                                            </div>
                                        }
                                        <MDBIcon fas icon="pencil-alt"/>
                                    </div>
                                </label>
                            </div>
                        </div>
                        <p className={"error_message"}>{validationMessages.image ? validationMessages.image : ""}</p>
                    </div>
                    <div className={'col-md-12 col-sm-12 col-lg-12 col-xl-12 wrapper__switch-survay'}>
                        <MDBSwitch onChange={(e) => handleChange(e)} name={'status'} id='inactive'
                                   checked={formData?.status ? 'checked' : ''}
                                   label='وضعیت'/>
                        <p className={"error_message"}>{validationMessages.status ? validationMessages.status : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-lg-12 col-sm-12 col-lx-12  mt-1 ${validationMessages.description ? "error_border" : ""}`}>
                        <MDBTextArea
                            onChange={(e) => handleChange(e)}
                            name={"description"} value={formData.description || ''}
                            label='توضیحات'
                            id='label' rows={4}/>
                        <p className={"error_message"}>{validationMessages.description ? validationMessages.description : ""}</p>
                    </div>

                </div>
            </form>
            <div className={"modal-footer d-flex "}>
                <MDBBtn disabled={statusLoaderinPage[1] === true ? "disabled" : ""} id={'save'} color='success'
                        onClick={() => handleClick()}>
                    {
                        statusLoaderinPage[0] === "portal" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading"}></span>
                            :
                            "ذخیره"
                    }</MDBBtn>
                <MDBBtn id={'close'} color='secondary' onClick={() => toggleShow()}>انصراف</MDBBtn>
            </div>

        </div>);
}

export default Survay;