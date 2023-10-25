import React, {useEffect} from 'react';
import {useState} from 'react';
import {useCountState} from "../../../../providers/CountProvider";
import {MDBBtn, MDBSwitch, MDBInput} from "mdb-react-ui-kit";
import {toast} from 'react-toastify';
import axios from "axios";
import {ApiNativeauth} from '../../../Api/Api'

const Form = () => {
    const token = localStorage.getItem('TOKEN')
    const [validationMessages, setValidationMessages] = useState([]);
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [listRolesItem, setListRolesItem] = useState(['testRole']);
    const {stateModalUser, stateSingleDataUser, stateModal, stateDisabled, stateListRoles, statelDataListUser} = useCountState()
    const [dataListUser, setDataListUser] = statelDataListUser
    const [listRoles, setListRoles] = stateListRoles
    const [checkItem, setCheckItem] = useState({})
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [singleDataUser, setSingleDataUser] = stateSingleDataUser;
    const [disabled, setDisabled] = stateDisabled;
    const [formData, setFormData] = useState({
        "name": "",
        "email": "",
        "id": "",
        "admin": false,
        "user": false,
        "expert": false,
        "status": true,
        "username": "",
        "roles": []

    });
    const [toggleModal, setToggleModal] = stateModal
    const handleChange = ({target}) => {
        if (target?.type === "checkbox") {
            var list = listRolesItem
            if (list?.length !== 0) {
                if (!list?.includes(target?.name)) {
                    list?.push(target?.name)
                }
            } else {
                list.push(target.name)
            }
            setListRolesItem(list)
            setCheckItem({...checkItem, [target?.name]: target?.checked});
            setFormData({...formData, [target?.name]: target?.checked});
        } else {
            setFormData({...formData, [target?.name]: target?.value});
        }
    }
    useEffect(() => {
        if (singleDataUser !== undefined && singleDataUser?.length !== 0) {
            const listRole = {}
            if (singleDataUser?.role !== null)
                for (var i = 0; i < singleDataUser?.role?.length; i++) {
                    const item = {[singleDataUser?.role[i]]: true}
                    Object.assign(listRole, item);
                }
            setCheckItem(listRole)
            setFormData({
                ...formData,
                "name": singleDataUser?.name,
                "id": singleDataUser?.id,
                "email": singleDataUser?.email,
                "status": singleDataUser?.status === 0 ? false : true,
                "username": singleDataUser?.username,
            });
        }
    }, [singleDataUser]);
    const handleClick = (evt) => {
        evt.preventDefault();
        const itemRole = []
        Object.keys(checkItem).forEach(function (key) {
            for (var i = 0; i < listRoles?.length; i++) {
                if (checkItem[key] === true && listRoles[i]?.name === key) {
                    itemRole.push(listRoles[i]?.id)
                }
            }
        });
        if (validateForm()) {
            var dataJson = new FormData();
            dataJson?.append('name', formData?.name);
            dataJson?.append('email', formData?.email);
            if (formData?.id)
                dataJson?.append('user_id', formData?.id);
            dataJson?.append('roles', itemRole);
            dataJson?.append('status', formData?.status === true ? '1' : '0');
            dataJson?.append('username', formData?.username);
            var config = {
                method: 'put',
                url: `${ApiNativeauth}api/v1/user/admin/user/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataJson
            }
            setStatusLoaderinPage(['editUser', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        ReloadData()
                        toast.success("با موفقیت نقش ویرایش شد")

                    } else {
                        setStatusLoaderinPage(['editUser', false])
                        toast.error(res.data.message)
                    }

                })
                .catch(function (error) {
                   toast.error(error.response?.data?.message)
                    setStatusLoaderinPage(['editUser', false])
                });
        }
    }
    const validateForm = () => {
        const {name, email, username} = formData;
        var checkCheckbox = []
        Object.keys(checkItem).forEach(key => {
            if (checkItem[key])
                checkCheckbox.push(key)
        });

        const isCeck = (currentValue) => currentValue === true;
        setValidationMessages([]);
        let messages = {'name': "", 'email': "", 'role': "", 'username': ""};
        if (!name) {
            messages["name"] = "نام الزامی است";
        }
        if (!email) {
            messages["email"] = "ایمیل الزامی است";
        }
        if (checkCheckbox.length === 0) {
            messages["role"] = "نقش الزامی است";
        }
        if (!username) {
            messages["username"] = "نام کاربری الزامی است";
        }
        setValidationMessages(messages);
        if (name && email && username && checkCheckbox?.length !== 0) {
            return true
        } else {
            toast.error("فیلد های الزامی را پر کنید.")
            return false
        }
    }
    const ReloadData = () => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiNativeauth}api/v1/user/admin/users/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setStatusLoaderinPage(['editUser', true])
        axios(config)
            .then(function (res) {
                setDataListUser(res.data.data.data)
                setStatusLoaderinPage(['editUser', false])
                setValidationMessages([])
                setToggleModalUser(false)
                setFormData({
                    "name": "",
                    "email": "",
                    "id": "",
                    "admin": false,
                    "user": false,
                    "expert": false,
                    "status": true,
                    "username": "",
                })

            })
            .catch(function (error) {
                setStatusLoaderinPage(['editUser', false])
                toast.error(error.response?.data?.message)
            });
    }
    const exit = (e) => {
        e.preventDefault()
        setDisabled(true)
        setToggleModalUser(!toggleModalUser)
        setValidationMessages([])
        setSingleDataUser([])
        setFormData({
            "name": "",
            "email": "",
            "id": "",
            "admin": false,
            "user": false,
            "expert": false,
            "status": true,
            "username": ""
        })
    }
    return (
        <div style={{display: 'flex', flexDirection: 'row'}}>
            <form className={"w-100"} style={{display: 'flex', flexDirection: 'column'}}>
                <div className={`row ${disabled === true ? "disabled" : ""}`}>
                    <div
                        className={`col-md-12 col-lg-6 col-sm-12 col-lx-6 ${validationMessages?.name ? "error_border" : ""}`}>
                        <div className={"required"}>
                            <MDBInput label='نام' id='name' type='text'
                                      name={"name"}
                                      disabled={disabled ? "disabled" : ''}
                                      value={formData?.name ? formData?.name : ''}
                                      onChange={(e) => handleChange(e)}/>
                        </div>
                        <p className={"error_message"}>{validationMessages?.name ? validationMessages?.name : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-lg-6 col-sm-12 col-lx-6 ${validationMessages?.username ? "error_border" : ""}`}>
                        <div className={"required"}>
                            <MDBInput label='نام کاربری' id='username' type='text'
                                      name={"username"}
                                      disabled={disabled ? "disabled" : ''}
                                      value={formData?.username || ''}
                                      className={validationMessages?.username ? "error_input" : ""}
                                      onChange={(e) => handleChange(e)}/>
                        </div>
                        <p className={"error_message"}>{validationMessages?.username ? validationMessages?.username : ""}</p>
                    </div>
                    <div
                        className={`col-md-12 col-lg-6 col-sm-12 col-lx-6 ${validationMessages?.email ? "error_border" : ""}`}>
                        <div className={"required"}>
                            <MDBInput label='ایمیل' id='email' type='email'
                                      disabled={disabled ? "disabled" : ''}
                                      name={"email"}
                                      value={formData?.email || ''}
                                      onChange={(e) => handleChange(e)}/>
                        </div>
                        <p className={"error_message"}>{validationMessages?.email ? validationMessages?.email : ""}</p>
                    </div>
                    <div className={"col-md-12 col-lg-6 col-sm-12 col-lx-6 wrapper__switch-status"}>
                        <MDBSwitch name={"status"} onChange={(e) => handleChange(e)}
                                   checked={formData?.status === true ? "checked" : ''}
                                   disabled={disabled ? "disabled" : ''} id='flexSwitchCheckDefault' label='وضعیت'/>
                    </div>
                    <div
                        className={`col-md-12 col-lg-12 col-sm-12 col-lx-12 ${validationMessages?.role ? "error_border" : ""}`}>
                        <div className={"wrapper__list_check-role"}>
                            <div className={'row'}>
                                {listRoles?.length !== 0 && listRoles?.map((item, index) => (
                                    <div key={index} className={'col-md-12 col-lg-6 col-sm-12 col-lx-6'}>
                                        <div className="form-check d-flex  justify-content-between  align-items-center">
                                            <label className="form-check-label" htmlFor={"admin"}>
                                                {item?.name}
                                            </label>
                                            <input disabled={disabled === true ? "disabled" : ""}
                                                   onChange={(e) => handleChange(e)} name={item?.name}
                                                   value={checkItem[item?.name] === true ? true : false}
                                                   className="form-check-input" type="checkbox" value="" id={item?.name}
                                                   checked={checkItem[item?.name] === true ? "checked" : ""}/>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <p className={"error_message"}>{validationMessages?.role ? validationMessages?.role : ""}</p>
                    </div>
                </div>
                <div className={"modal-footer d-flex justify-content-center"}>
                    <MDBBtn disabled={statusLoaderinPage[1] === true ? "disabled" : disabled === true ? "disabled" : ""}
                            id={'save'} color='success'
                            onClick={(e) => handleClick(e)}>
                        {statusLoaderinPage[0] === "editUser" && statusLoaderinPage[1] === true ?
                            <span className={"button--loading"}></span>
                            :
                            "ذخیره"
                        }</MDBBtn>
                    <MDBBtn id={'close'} color='white' onClick={(e) => exit(e)}>
                        انصراف
                    </MDBBtn>
                </div>
            </form>
        </div>);
}

export default Form;
