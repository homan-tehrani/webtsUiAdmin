import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBSwitch, MDBTextArea} from "mdb-react-ui-kit";
import React, {useEffect, useMemo, useRef, useState} from "react";
import proImg from '../../../../Assets/image/profile.png'
import {ApiPortalnativ} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";

const FormPortal = () => {
    const token = localStorage.getItem('TOKEN')
    const navigate = useNavigate()
    const {stateDataEdit, statelDataListPortal, stateModal, stateModalUser} = useCountState();
    const [dataListPortal, setDataListPortal] = statelDataListPortal;
    const [dataEdit, setDataEdit] = stateDataEdit
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [validationMessages, setValidationMessages] = useState([]);
    const [formData, setFormData] = useState({
        'image': proImg,
        'url': "",
        'name': "",
        'phoneNumber': "",
        'colorFont': "",
        'colorOne': "",
        'colorTwo': "",
        'colorThree': "",
        'description': "",
        'weight': "",
        'telegramId': '',
        'linkedinId': '',
        'instagramId': '',
        'twitterId': '',
        'status': false
    });

    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const handleChange = (e) => {
        console.log(e)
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
            url: `${ApiPortalnativ}api/v1/portal/admin/portals/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setStatusLoaderinPage(['portal', false])
                setDataListPortal(res.data.data)
                toggleShow()
            })
            .catch(function (error) {
                console.log("DDDDDDD")
            });
    }
    useEffect(() => {
        console.log(dataEdit)
        if (dataEdit.length !== 0) {
            var itemList = {
                'url': dataEdit.url !== null ? dataEdit.url : '',
                'name': dataEdit.name !== null ? dataEdit.name : '',
                'phoneNumber': dataEdit?.admin_id?.phone !== null ? dataEdit?.admin_id?.phone : '',
                'colorTwo': dataEdit.colorTwo !== null ? dataEdit.colorTwo : '',
                'weight': dataEdit.weight !== null ? dataEdit.weight : '',
                'colorThree': dataEdit.colorThree !== null ? dataEdit.colorThree : '',
                'colorFont': dataEdit.colorFont !== null ? dataEdit.colorFont : '',
                'colorOne': dataEdit.colorOne !== null ? dataEdit.colorOne : '',
                'description': dataEdit.description !== null ? dataEdit.description : '',
                'image': dataEdit.image === null ? proImg : dataEdit.image,
                'telegramId': dataEdit.telegramId !== null ? dataEdit.telegramId : '',
                'linkedinId': dataEdit.linkedinId !== null ? dataEdit.linkedinId : '',
                'instagramId': dataEdit.instagramId !== null ? dataEdit.instagramId : '',
                'twitterId': dataEdit.twitterId !== null ? dataEdit.twitterId : '',
                'status': dataEdit.status !== null ? dataEdit.status : false,
            }
            setFormData(itemList);
        }
    }, [dataEdit])
    const handleClick = () => {
        console.log(dataEdit)
        if (validateForm()) {
            var dataForm = new FormData();
            dataForm.append('id', dataEdit.id);
            dataForm.append('url', formData.url);
            dataForm.append('name', formData.name);
            dataForm.append('phoneNumber', formData.phoneNumber);
            dataForm.append('colorTwo', formData.colorTwo);
            dataForm.append('weight', formData.weight);
            dataForm.append('colorThree', formData.colorThree);
            dataForm.append('colorFont', formData.colorFont);
            dataForm.append('colorOne', formData.colorOne);
            dataForm.append('description', formData.description);
            dataForm.append('status', formData.status ? 1 : 0);
            dataForm.append('image', formData.image);
            if (formData.telegramId !== '' || formData.telegramId !== null)
                dataForm.append('telegramId', formData.telegramId);
            if (formData.linkedinId !== '' || formData.linkedinId !== null)
                dataForm.append('linkedinId', formData.linkedinId);
            if (formData.instagramId !== '' || formData.instagramId !== null)
                dataForm.append('instagramId', formData.instagramId);
            if (formData.twitterId !== '' || formData.twitterId !== null)
                dataForm.append('twitterId', formData.twitterId);
            var config = {
                method: 'put',
                url: `${ApiPortalnativ}api/v1/portal/admin/editPortal/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataForm
            };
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
                        setStatusLoaderinPage(['portal', false])
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    toast.error(error.response.data.message)
                    setStatusLoaderinPage(['portal', false])
                });
        }

    }
    const toggleShow = () => {
        setDataEdit([])
        setToggleModalUser(false)
        setValidationMessages([]);
        setFormData({
            'image': proImg,
            'url': "",
            'name': "",
            'phoneNumber': "",
            'colorFont': "",
            'colorOne': "",
            'colorTwo': "",
            'colorThree': "",
            'weight': "",
            'status': true
        })
    }
    const validateForm = () => {
        console.log("DDDDDDDDD")
        const {
            url,
            name,
            phoneNumber,
            colorTwo,
            weight,
            colorFont,
            colorThree,
            colorOne,
            description,
            image,
            instagramId,
            linkedinId,
            telegramId,
            twitterId
        } = formData;
        setValidationMessages([]);
        let messages = {
            'url': "",
            'name': "",
            'phoneNumber': "",
            'colorFont': "",
            'colorOne': "",
            'colorTwo': "",
            'colorThree': "",
            'weight': "",
            'image': ""
        };
        if (!url) {
            messages["url"] = "آدرس دامنه الزامی است.";
        }
        if (!instagramId) {
            messages["instagramId"] = "ایدی اینستاگرام الزامی است.";
        }
        if (!linkedinId) {
            messages["linkedinId"] = "ایدی لینکدین الزامی است.";
        }
        if (!twitterId) {
            messages["twitterId"] = "ایدی توییتر الزامی است.";
        }
        if (!telegramId) {
            messages["telegramId"] = "ایدی تلگرام الزامی است.";
        }
        if (!name) {
            messages["name"] = "نام پرتال الزامی است";
        }
        if (!phoneNumber) {
            messages["phoneNumber"] = "شماره تلفن الزامی است";
        }
        if (!colorOne) {
            messages["colorOne"] = "رنگ یک الزامی است";
        }
        if (!colorFont) {
            messages["colorFont"] = "رنگ فونت الزامی است";
        }
        if (!colorTwo) {
            messages["colorTwo"] = "رنگ دو الزامی است";
        }
        if (!colorThree) {
            messages["colorThree"] = "رنگ سه الزامی است";
        }
        console.log(weight)
        if (!weight) {
            messages["weight"] = "وزن الزامی است";
        }
        if (!description) {
            messages["description"] = "توضیحات الزامی است";
        }
        if (telegramId !== '' && twitterId !== '' && linkedinId !== '' && instagramId !== '' && url !== '' && name !== '' && phoneNumber !== '' && colorFont !== ''&& colorTwo !== '' && weight !== '' && colorThree !== '' && colorOne !== '' && description !== '') {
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
        console.log(currentValue);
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
                {
                    console.log(formData)
                }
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
                        <MDBInput label='نام پورتال' id='name' type='text'
                                  className={validationMessages.name ? "error_input" : ""}
                                  value={formData.name || ''}
                                  name={'name'}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.name ? validationMessages.name : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.url ? "error_border" : ""}`}>
                        <MDBInput label='آدرس دامنه' id='url' type='text' name={'url'}
                                  className={validationMessages.url ? "error_input" : ""}
                                  value={formData.url || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.url ? validationMessages.url : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.phoneNumber ? "error_border" : ""}`}>
                        <MDBInput label='شماره تلفن' id='phoneNumber' type='text'
                                  className={validationMessages.phoneNumber ? "error_input" : ""}
                                  value={formData.phoneNumber || ''}
                                  name={'phoneNumber'}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.phoneNumber ? validationMessages.phoneNumber : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.weight ? "error_border" : ""}`}>
                        <MDBInput label='وزن' id='weight' type='number'
                                  className={validationMessages.weight ? "error_input" : ""}
                                  value={formData.weight || ''}
                                  name={'weight'}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.weight ? validationMessages.weight : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6  ${validationMessages.colorFont ? "error_border" : ""}`}>
                        <MDBInput label='رنگ فونت' id='colorFont' type='text' name={'colorFont'}
                                  className={validationMessages.colorFont ? "error_input" : ""}
                                  value={formData.colorFont || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.colorFont ? validationMessages.colorFont : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6  ${validationMessages.colorOne ? "error_border" : ""}`}>
                        <MDBInput label='رنگ یک' id='colorOne' type='text' name={'colorOne'}
                                  className={validationMessages.colorOne ? "error_input" : ""}
                                  value={formData.colorOne || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.colorOne ? validationMessages.colorOne : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.colorTwo ? "error_border" : ""}`}>
                        <MDBInput label='رنگ دو' id='colorTwo' type='text' name={'colorTwo'}
                                  className={validationMessages.colorTwo ? "error_input" : ""}
                                  value={formData.colorTwo || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.colorTwo ? validationMessages.colorTwo : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.colorThree ? "error_border" : ""}`}>
                        <MDBInput label='رنگ سه' id='colorThree' type='text' name={'colorThree'}
                                  className={validationMessages.colorThree ? "error_input" : ""}
                                  value={formData.colorThree || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.colorThree ? validationMessages.colorThree : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.twitterId ? "error_border" : ""}`}>
                        <MDBInput label='توییتر' id='twitterId' type='text' name={'twitterId'}
                                  className={validationMessages.twitterId ? "error_input" : ""}
                                  value={formData.twitterId || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.twitterId ? validationMessages.twitterId : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.telegramId ? "error_border" : ""}`}>
                        <MDBInput label='تلگرام' id='telegramId' type='text' name={'telegramId'}
                                  className={validationMessages.telegramId ? "error_input" : ""}
                                  value={formData.telegramId || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.telegramId ? validationMessages.telegramId : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.linkedinId ? "error_border" : ""}`}>
                        <MDBInput label='لینکدین' id='linkedinId' type='text' name={'linkedinId'}
                                  className={validationMessages.linkedinId ? "error_input" : ""}
                                  value={formData.linkedinId || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.linkedinId ? validationMessages.linkedinId : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.instagramId ? "error_border" : ""}`}>
                        <MDBInput label='اینستاگرام' id='instagramId' type='text' name={'instagramId'}
                                  className={validationMessages.instagramId ? "error_input" : ""}
                                  value={formData.instagramId || ''}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{validationMessages.instagramId ? validationMessages.instagramId : ""}</p>
                    </div>
                    <div className={'col-md-12 col-sm-12 col-lg-6 col-xl-6 wrapper__switch-part'}>
                        <MDBSwitch onChange={(e) => handleChange(e)} name={'status'} defaultChecked id='inactive'
                                   label='وضعیت'/>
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

export default FormPortal;