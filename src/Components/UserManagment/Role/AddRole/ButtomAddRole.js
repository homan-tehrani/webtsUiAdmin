import React, {useState} from 'react';
import {MDBBtn, MDBInput, MDBIcon} from "mdb-react-ui-kit";
import axios from 'axios'
import {ApiNativeauth} from '../../../Api/Api'
import {toast} from 'react-toastify';
import {useCountState} from "../../../../providers/CountProvider";
const ButtomAddUser = (props) => {
    const [showPopconfirm, setShowPopconfirm] = useState(false);
    const {statelDataListRole} = useCountState()
    const [titleInput, setTitleInput] = useState("");
    const [typeRole, setTypeRole] = useState("DEFAULT");
    const [dataListRole, setDataListRole] = statelDataListRole;
    const token = localStorage.getItem('TOKEN')
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([])
    const [messageError, setMessageError] = useState({"nameRole": "", "typeRole": ""})
    const Validation = () => {
        if (!titleInput) {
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
        if (typeRole === "DEFAULT") {
            setMessageError(messageError => ({
                ...messageError,
                typeRole: " نقش الزامی است"
            }))
        } else {
            setMessageError(messageError => ({
                ...messageError,
                typeRole: ""
            }))
        }
        if (titleInput && (typeRole !== "DEFAULT")) {
            return true
        } else {
            return false
        }
    }
    const ReloadData = () => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiNativeauth}api/v1/role/admin/roles/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setStatusLoaderinPage(['editUser', true])
        axios(config)
            .then(function (res) {
                setDataListRole(res.data.data.data)
                setStatusLoaderinPage(['addRole', false])
                setShowPopconfirm(false)
                setTitleInput('')
                setTypeRole("DEFAULT")
                setStatusLoaderinPage(['addRole', false])
            })
            .catch(function (error) {
                setStatusLoaderinPage(['addRole', false])
                toast.error(error?.response?.data?.message)
            });
    }
    const AddRole = () => {
        var statusValidation = Validation()
        if (statusValidation) {
            setStatusLoaderinPage(['addRole', true])
            var dataJson = {"name": titleInput, "moduleId": typeRole}
            var config = {
                method: 'post',
                url: `${ApiNativeauth}api/v1/role/admin/role/`,
                data: dataJson,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
            }
            axios(config)
                .then(function (res) {
                    setStatusLoaderinPage(['addRole', false])
                    if (res.data.code === 200) {
                        ReloadData()
                        toast.success("نقش با موفقیت انجام شد")
                    } else {
                        toast.success(res?.data?.message)

                    }
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['addRole', false])
                    toast.error(error?.response?.data?.message)
                });
        }
    }
    const Exit = () => {
        setShowPopconfirm(false);
        setTitleInput('')
        setTypeRole("DEFAULT")
    }
    return (
        <div className={"wrapper__button_add-role"}>
            <div className={"wrapper__part-button"}>
                <MDBBtn
                    className={"me-1"}
                    color={"success"}
                    onClick={() => {
                        setShowPopconfirm(!showPopconfirm);
                    }}
                >
                    {
                        statusLoaderinPage[0] === "addRole" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading"}></span>
                            :
                            <div className={"d-flex align-items-center "}>
                                <MDBIcon fas icon="plus"/>
                                <span className={"text__btn-popconfirm"}>افزودن نقش</span>
                            </div>
                    }
                </MDBBtn>
            </div>
            <div className={`form__popconfirm ${showPopconfirm === true ? "show_popconfirm" : ""}`}>
                <div className={"wrapper__form-popconfirm"}>
                    <div className={"title__popconfirm"}>

                        <MDBInput
                            onChange={(e) => setTitleInput(e.target.value)}
                            label="نام نقش"
                            id="role"
                            value={titleInput}
                            type="text"
                        />
                        <small className={"error_message"}>{messageError.nameRole ? messageError.nameRole : ''}</small>
                    </div>
                    <div className={"type__role"}>
                        <select
                            onChange={(e) => setTypeRole(e.target.value)}
                            id={"select__filter"}
                            className="form-select"
                            value={typeRole}
                            aria-label="Default select example"
                            defaultValue={typeRole}
                        >
                            <option value={"DEFAULT"} disabled="disabled" selected>
                                عنوان نقش
                            </option>
                            {
                                props?.modules?.length !== 0 &&
                                props?.modules?.map((item, index) => (
                                    <option key={index} value={item?.id}>
                                        {item?.name}
                                    </option>
                                ))
                            }

                        </select>
                        <small className={"error_message"}>{messageError.typeRole ? messageError.typeRole : ''}</small>
                    </div>


                    <div className={"d-flex part__btn-popconfirm"}>
                        <MDBBtn
                            id={"send__add"}
                            disabled={statusLoaderinPage[0] === "addRole" && statusLoaderinPage[1] === true && "disabled"}
                            onClick={() => {
                                AddRole()
                            }} className="me-1 flex-fill">
                            {
                                statusLoaderinPage[0] === "addRole" &&
                                statusLoaderinPage[1] === true ?
                                    <span className={"button--loading"}></span>
                                    :
                                    "ذخیره"
                            }
                        </MDBBtn>
                        <MDBBtn
                            className="me-1 flex-fill"
                            color="secondary"
                            onClick={() => {
                                Exit()
                            }}
                        >
                            انصراف
                        </MDBBtn>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ButtomAddUser;