import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBSwitch, MDBTextArea} from "mdb-react-ui-kit";
import React, {useEffect, useMemo, useRef, useState} from "react";
import proImg from '../../../../Assets/image/profile.png'
import {ApiNativeTeacher} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";

const FormPortal = () => {
    const token = localStorage.getItem('TOKEN')
    const navigate = useNavigate()
    const {stateDataEdit, statelDataListTeacher, stateModal, stateModalUser} = useCountState();
    const [dataListTeacher, setDataListTeacher] = statelDataListTeacher
    const [dataEdit, setDataEdit] = stateDataEdit
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [validationMessages, setValidationMessages] = useState([]);
    const [keyFile, setKeyFile] = useState(Math.random().toString(36));
    const [formData, setFormData] = useState({
        'image': proImg,
        'name': "",
        'description': "",
        'status': false,
        'degreeEducation': "",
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
                'degreeEducation': dataEdit.degreeEducation === null ? "" : dataEdit.degreeEducation,
                'name': dataEdit.name === null ? "" : dataEdit.name,
                'description': dataEdit.description === null ? "" : dataEdit.description,
                'image': dataEdit.avatarUrl !== null ? dataEdit.avatarUrl : proImg,
                'status': dataEdit.status,
            }
            setFormData(itemList);
        }
    }, [dataEdit])
    const RefreshData = () => {
        var config = {
            method: 'get',
            url: `${ApiNativeTeacher}api/v1/teacher/admin/teachers/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setStatusLoaderinPage(['remove', false])
                setDataListTeacher(res.data.data)
                toggleShow()
            })
            .catch(function (error) {
                setStatusLoaderinPage(['remove', false])
                console.log(error);
            });
    }
    const handleClick = () => {
        if (validateForm()) {
            var dataForm = new FormData();
            if (dataEdit.id)
                dataForm.append('id', dataEdit.id);
            dataForm.append('degreeEducation', formData.degreeEducation);
            dataForm.append('name', formData.name);
            dataForm.append('description', formData.description);
            dataForm.append('avatarUrl', formData.image);
            dataForm.append('status', formData.status ? 1 : 0);
            var config = {
                method: 'put',
                url: `${ApiNativeTeacher}api/v1/teacher/admin/editTeacher/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataForm
            };
            setStatusLoaderinPage(['form', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        RefreshData()
                        toast.success(res.data.message)
                    } else if (res.data.code === 402) {
                        toast.error(res.data.message)
                        navigate('/Login')
                    } else {
                        setStatusLoaderinPage(['form', false])
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    toast.error(error.response.data.message)
                    setStatusLoaderinPage(['form', false])
                });
        }

    }
    const toggleShow = () => {
        setDataEdit([])
        setToggleModalUser(false)
        setValidationMessages([]);
        setFormData({
            'image': proImg,
            'degreeEducation': "",
            'name': "",
            'description': "",
            'status': false

        })
    }
    const validateForm = () => {
        const {
            degreeEducation,
            name,
            description,
            image
        } = formData;
        setValidationMessages([]);
        let messages = {
            'degreeEducation': "",
            'name': "",
            'description': "",
        };
        if (!degreeEducation) {
            messages["degreeEducation"] = "مدرک تحصیلی الزامی است.";
        }
        if (!name) {
            messages["name"] = "نام الزامی است";
        }
        if (!description) {
            messages["description"] = "توضیحات الزامی است";
        }
        if (image === '') {
            messages["image"] = "تصویر الزامی است";
        }
        if (degreeEducation !== '' && name !== '' && description !== '' && image !== '') {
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
        <div className={'show__data-modal'}>
            <form className={"w-100"} style={{display: 'flex', flexDirection: 'column'}}>
                <div className={'row'}>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-12 col-xl-12 ${validationMessages.image ? "error_border" : ""}`}>
                        <div className={"part__img-profilr"}>
                            <div className={"input__upload-img cursor-pointer"}>
                                <input accept="image/*" id="icon-button-file"
                                       type="file" style={{display: 'none'}} name={'image'}
                                       key={keyFile}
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
                        <MDBInput label='نام استاد' id='name' type='text'
                                  className={validationMessages.name ? "error_input" : ""}
                                  value={formData.name || ''}
                                  name={'name'}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.name ? validationMessages.name : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.degreeEducation ? "error_border" : ""}`}>
                        <MDBInput label='مدرک تحصیلی' id='degreeEducation' type='text' name={'degreeEducation'}
                                  className={validationMessages.degreeEducation ? "error_input" : ""}
                                  value={formData.degreeEducation || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.degreeEducation ? validationMessages.degreeEducation : ""}</p>
                    </div>
                    <div className={'col-md-12 col-sm-12 col-lg-12 col-xl-12 wrapper__switch-survay'}>
                        <MDBSwitch onChange={(e) => handleChange(e)} name={'status'} id='inactive'
                                   checked={formData.status ? 'checked' : ''}
                                   label='وضعیت'/>
                        <p className={"error_message"}>{validationMessages.status ? validationMessages.status : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-lg-12 col-sm-12 col-lx-12  mt-4 ${validationMessages.description ? "error_border" : ""}`}>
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
                        statusLoaderinPage[0] === "form" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading"}>ذخیره</span>
                            :
                            "ذخیره"
                    }</MDBBtn>
                <MDBBtn id={'close'} color='secondary' onClick={() => toggleShow()}>انصراف</MDBBtn>
            </div>

        </div>);
}

export default FormPortal;