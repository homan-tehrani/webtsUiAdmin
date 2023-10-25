import React, {useEffect} from 'react';
import {useState} from 'react';
import {useCountState} from "../../../../providers/CountProvider";
import {MDBBtn, MDBInput} from "mdb-react-ui-kit";
import {toast} from 'react-toastify';
import axios from "axios";
import {ApiNativeauth} from '../../../Api/Api'

const Form = () => {
    const token = localStorage.getItem('TOKEN')
    const {stateModalUser, stateSingleDataRole, stateDisabled, statelDataListRole} = useCountState()
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [singleDataRole, setSingleDataRole] = stateSingleDataRole;
    const [disabled, setDisabled] = stateDisabled;
    const [dataListRole, setDataListRole] = statelDataListRole;
    const [formData, setFormData] = useState({});
    const [messageError, setMessageError] = useState({"nameRole": "", "typePeer": ""})
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([])
    const handleChange = (target) => {
        if (target.target.type === 'checkbox') {
            setFormData({...formData, [target.target.name]: target.target.checked});
        } else {
            setFormData({...formData, [target.target.name]: target.target.value});
        }
    }
    const RefreshData = () => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiNativeauth}api/v1/role/admin/roles/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setStatusLoaderinPage(['editRole', false])
                setDataListRole(res.data.data.data)
                setFormData([]);
                setToggleModalUser(false)
                setMessageError({"nameRole": "", "typePeer": ""})
            })
            .catch(function (error) {
                setStatusLoaderinPage(['editRole', false])
                console.log(error);
            });
    }
    useEffect(() => {
        var listItems = []
        if (singleDataRole !== undefined)
            if (singleDataRole.length !== 0) {
                for (var i = 0; i < singleDataRole.items.length; i++) {
                    listItems = {...listItems, [singleDataRole.items[i].id]: singleDataRole.items[i].has};
                }
                listItems["roleName"] = singleDataRole.roleName
                listItems["id"] = singleDataRole.id
                setFormData(listItems);
            }
    }, [singleDataRole]);
    const Validation = () => {
        console.log(formData)
        var itemCheck = []
        Object.keys(formData).forEach(key => {
            if (formData[key] === true)
                itemCheck.push(key)
        });
        console.log(itemCheck)
        if (formData.roleName === "") {
            setMessageError(messageError => ({
                ...messageError,
                nameRole: "نام نقش الزامی است"
            }))
        } else {
            setMessageError(messageError => ({
                ...messageError,
                nameRole: ""
            }))
        }
        if (itemCheck.length === 0) {
            setMessageError(messageError => ({
                ...messageError,
                typePeer: "دسترسی الزامی است"
            }))
        } else {
            setMessageError(messageError => ({
                ...messageError,
                typePeer: ""
            }))
        }
        if (itemCheck.length !== 0 && formData.roleName !== "") {
            return true
        } else {
            return false
        }
    }
    const handleClick = (evt) => {
        evt.preventDefault();
        if (Validation()) {
            var listPermision = []
            console.log(formData)
            for (var i = 0; i < Object.keys(formData).length; i++) {
                if (formData[Object.keys(formData)[i]] === true) {
                    listPermision.push(Object.keys(formData)[i])
                }
            }
            var dataSend = {"id": formData.id, "name": formData.roleName, "permisionIds": listPermision}
            var config = {
                method: 'put',
                url: `${ApiNativeauth}api/v1/role/admin/roleEdit/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataSend
            }
            setStatusLoaderinPage(['editRole', true])
            axios(config)
                .then(function (res) {
                    setDisabled(true)
                    if (res.data.code === 200) {
                        RefreshData()
                        toast.success("با موفقیت نقش ویرایش شد")
                    } else {
                        setStatusLoaderinPage(['editRole', false])
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    setDisabled(true)
                    setStatusLoaderinPage(['editRole', false])
                });
        }
    }

    const exit = (evt) => {
        evt.preventDefault();
        setFormData([]);
        setDisabled(true)
        setToggleModalUser(false)
    }
    return (
        <div className={disabled === true ? "disabled" : ""} style={{display: 'flex', flexDirection: 'row'}}>
            {singleDataRole !== undefined &&
                <form className={"w-100"} style={{display: 'flex', flexDirection: 'column'}}>
                    <div className={`col-md-12 ${messageError.nameRole ? "error_border" : ""}`}>
                        <MDBInput label='نام نقش' id='title' type='text'
                                  disabled={disabled === true ? "disabled" : ""}
                                  name={"roleName"}
                                  value={formData.roleName}
                                  onChange={(e) => handleChange(e)}/>
                        <p className={"error_message"}>{messageError.nameRole ? messageError.nameRole : ""}</p>
                    </div>
                    <div className={`part__list_checkbox-permision ${messageError.typePeer ? "error_border" : ""}`}>
                        <div className={"title__permision"}>
                            <h5>دسترسی ها</h5>
                        </div>
                        <div className={"wrapper__list_check"}>
                            {
                                singleDataRole.length !== 0 &&
                                singleDataRole.items.length !== 0 &&
                                singleDataRole.items.map((item, index) => (
                                    <div key={index} className="form-check d-flex  justify-content-between  align-items-center">
                                        <label className="form-check-label" htmlFor={item.id}>
                                            {item.persianName}
                                        </label>
                                        <input disabled={disabled === true ? "disabled" : ""}
                                               onChange={(e) => handleChange(e)} name={item.id}
                                               value={formData[item.id] === true ? true : false}
                                               className="form-check-input" type="checkbox" value="" id={item.id}
                                               checked={formData[item.id] === true ? "checked" : ""}/>

                                    </div>
                                ))
                            }
                        </div>
                    </div>
                    <p className={"error_message"}>{messageError.typePeer ? messageError.typePeer : ""}</p>
                    <div className={"modal-footer d-flex justify-content-center"}>
                        <MDBBtn disabled={disabled === true ? "disabled" : ""} id={'save'} color='success'
                                onClick={(e) => handleClick(e)}>
                            {
                                statusLoaderinPage[0] === "editRole" &&
                                statusLoaderinPage[1] === true ?
                                    <span className={"button--loading"}></span>
                                    :
                                    "ذخیره"
                            }
                        </MDBBtn>
                        <MDBBtn id={'close'} color='light' onClick={(e) => exit(e)}>
                            انصراف
                        </MDBBtn>
                    </div>
                </form>
            }
        </div>);
}

export default Form;