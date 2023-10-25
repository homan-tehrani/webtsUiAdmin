import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBSwitch, MDBTextArea} from "mdb-react-ui-kit";
import React, {useEffect, useMemo, useRef, useState} from "react";
import proImg from '../../../../Assets/image/profile.png'
import {ApiSurvey} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";

const FormAdver = () => {
    const token = localStorage.getItem('TOKEN')
    const navigate = useNavigate()
    const {stateDataEdit, statelDataListAdvantage, stateModal, stateModalUser} = useCountState();
    const [dataListAdvantage, setDataListAdvantage] = statelDataListAdvantage
    const [dataEdit, setDataEdit] = stateDataEdit
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [validationMessages, setValidationMessages] = useState([]);
    const [formData, setFormData] = useState({
        'image': proImg,
        'name': "",
        'url': "",
        'section': "DEFAULT",
        'description': "",
        'type': "DEFAULT",
        'status': false,
    });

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
    useEffect(() => {
        if (dataEdit.length !== 0) {
            var itemList = {
                'type': dataEdit.type === null ? "" : dataEdit.type,
                'name': dataEdit.title === null ? "" : dataEdit.title,
                'url': dataEdit.url === null ? "" : dataEdit.url,
                'section': dataEdit.section === null ? "" : dataEdit.section,
                'description': dataEdit.description === null ? "" : dataEdit.description,
                'image': dataEdit.image !== null ? dataEdit.image : proImg,
                'status': dataEdit.status,
            }
            setFormData(itemList);
        }
    }, [dataEdit])
    const RefreshData = () => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiSurvey}v1/advantage/advantage/advantages/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setStatusLoaderinPage(['Adver', false])
                setDataListAdvantage(res.data.data)
                toggleShow()
            })
            .catch(function (error) {
                setStatusLoaderinPage(['Adver', false])
                console.log(error);
            });
    }
    const listSection = {'section1': 1, 'section2': 2, 'section3': 3, 'section4': 4}
    const handleClick = () => {
        if (validateForm()) {
            var dataForm = new FormData();
            if (dataEdit.id)
                dataForm.append('advantage_id', dataEdit.id);
            dataForm.append('type', formData.type === "MULTI_SELECT" ? 2 : 1);
            dataForm.append('title', formData.name);
            dataForm.append('weight', 1);
            dataForm.append('section', listSection[formData.section]);
            dataForm.append('url', formData.url);
            dataForm.append('description', formData.description);
            dataForm.append('status', formData.status ? 1 : 0);
            dataForm.append('image', formData.image);
            var config = {}
            if (dataEdit.id) {
                config = {
                    method: 'put',
                    url: `${ApiSurvey}v1/advantage/advantage/editAdvantage/`,
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    data: dataForm
                }
            } else {
                config = {
                    method: 'post',
                    url: `${ApiSurvey}v1/advantage/advantage/addAdvantage/`,
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    data: dataForm
                }
            }
            setStatusLoaderinPage(['Adver', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        toast.success(res.data.message)
                        RefreshData()
                    } else if (res.data.code === 402) {
                        toast.error(res.data.message)
                        navigate('/Login')
                    } else {
                        setStatusLoaderinPage(['Adver', false])
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['Adver', false])
                    toast.error(error.response.data.message)
                });
        }

    }
    const toggleShow = () => {
        setStatusLoaderinPage(['Adver', false])
        setDataEdit([])
        setToggleModalUser(false)
        setValidationMessages([]);
        setFormData({
            'image': proImg,
            'name': "",
            'url': "",
            'section': "DEFAULT",
            'type': "DEFAULT",
            'description': "",
            'status': false,
        })
    }
    const validateForm = () => {
        const {
            type,
            name,
            url,
            description,
            section,
            status,
            image
        } = formData;
        setValidationMessages([]);
        let messages = {
            'type': "",
            'name': "",
            'description': "",
            'status': "",
        };
        if (!url) {
            messages["url"] = "لینک الزامی است.";
        }
        if (type === "DEFAULT") {
            messages["type"] = "نوع الزامی است.";
        }
        if (section === "DEFAULT") {
            messages["section"] = "جایگاه الزامی است.";
        }
        if (!name) {
            messages["name"] = "عنوان الزامی است";
        }
        if (status === '') {
            messages["status"] = "وضعیت الزامی است";
        }
        if (!description) {
            messages["description"] = "توضیحات الزامی است";
        }
        var statusImg = true
        if (typeof image === 'string')
            if (image?.includes("data:image")) {
                messages["image"] = "تصویر الزامی است";
                statusImg = false
            }


        if (type !== 'DEFAULT' && section !== "DEFAULT" && name !== '' && status !== '' && url !== '' && description !== '' && statusImg) {
            return true
        } else {
            toast.error("موارد الزامی را پر کنید")
        }
        setValidationMessages(messages);
    }


    const dataItem = useMemo(
        () => [
            {text: "One", value: 1},
            {text: "Two", value: 2},
            {text: "Three", value: 3},
            {text: "Four", value: 4},
            {text: "Other", value: 5},
        ],
        []
    );

    const [currentValue, setCurrentValue] = useState(dataItem[0]);
    const [inputActive, setInputActive] = useState(false);

    const otherInputEl = useRef(null);

    useEffect(() => {
        const lastIndex = dataItem.length - 1;
        if (currentValue.value == dataItem[lastIndex].value) {
            setInputActive(true);
            setTimeout(() => {
                otherInputEl.current?.focus();
            });
        } else {
            setInputActive(false);
        }
    }, [currentValue]);


    return (
        <div className={'show__data-modal p-0'}>
            <form className={"w-100"} style={{display: 'flex', flexDirection: 'column'}}>

                <div className={'row'}>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-12 col-xl-12 ${validationMessages.image ? "error_border" : ""}`}>
                        <div className={"part__img-profilr"}>
                            <div className={"input__upload-img cursor-pointer"}>
                                <input accept="image/*" id="icon-button-file"
                                       type="file" style={{display: 'none'}} name={'image'}
                                       onChange={(e) => handleChange(e)}
                                />
                                <label htmlFor="icon-button-file">
                                    <div className={"part__item-img"}>
                                        {
                                            <img
                                                src={typeof formData?.image === "string" ? formData?.image : URL.createObjectURL(formData?.image)}
                                                alt="img"/>
                                        }
                                        <MDBIcon fas icon="pencil-alt"/>
                                    </div>
                                </label>
                            </div>
                        </div>
                        <p className={"error_message"}>{validationMessages.image ? validationMessages.image : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.name ? "error_border" : ""}`}>
                        <MDBInput label='عنوان تبلیغ' id='name' type='text'
                                  className={validationMessages.name ? "error_input" : ""}
                                  value={formData.name || ''}
                                  name={'name'}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.name ? validationMessages.name : ""}</p>
                    </div>

                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.type ? "error_border" : ""}`}>
                        <select
                            onChange={(e) => handleChange(e)}
                            id={"type"}
                            name={"type"}
                            className={`form-select `}
                            aria-label="Default select example"
                            placeholder={"نوع تبلیغ"}
                            value={formData.type ? formData.type : ''}
                        >
                            <option value={"DEFAULT"} disabled="disabled">
                                نوع تبلیغ
                            </option>
                            <option value={"MULTI_SELECT"}>
                                public
                            </option>
                            <option value={"SINGLE_SELECT"}>
                                In Footer
                            </option>

                        </select>
                        <p className={"error_message"}>{validationMessages.type ? validationMessages.type : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.section ? "error_border" : ""}`}>
                        <select
                            onChange={(e) => handleChange(e)}
                            id={"section"}
                            name={"section"}
                            className={`form-select `}
                            aria-label="Default select example"
                            placeholder={"محل تبلیغ"}
                            value={formData.section ? formData.section : ''}
                        >
                            <option value={"DEFAULT"} disabled="disabled">
                                محل تبلیغ
                            </option>
                            <option value={"section1"}>
                                جایگاه شماره 1
                            </option>
                            <option value={"section2"}>
                                جایگاه شماره 2
                            </option>
                            <option value={"section3"}>
                                جایگاه شماره 3
                            </option>

                        </select>
                        <p className={"error_message"}>{validationMessages.section ? validationMessages.section : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.url ? "error_border" : ""}`}>
                        <MDBInput label='لینک تبلیغ' id='url' type='text'
                                  className={validationMessages.url ? "error_input" : ""}
                                  value={formData.url || ''}
                                  name={'url'}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.url ? validationMessages.url : ""}</p>
                    </div>
                    <div className={'col-md-12 col-sm-12 col-lg-12 col-xl-12 wrapper__switch-survay'}>
                        <MDBSwitch onChange={(e) => handleChange(e)} name={'status'} id='inactive'
                                   checked={formData.status ? 'checked' : ''}
                                   label='وضعیت'/>
                        <p className={"error_message"}>{validationMessages.status ? validationMessages.status : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-lg-12 col-sm-12 col-lx-12 ${validationMessages.description ? "error_border" : ""}`}>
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
                        statusLoaderinPage[0] === "Adver" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading"}></span>
                            :
                            "ذخیره"
                    }</MDBBtn>
                <MDBBtn id={'close'} color='secondary' onClick={() => toggleShow()}>انصراف</MDBBtn>
            </div>

        </div>);
}

export default FormAdver;