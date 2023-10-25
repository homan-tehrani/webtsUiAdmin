import React, {useEffect, useState} from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBInput, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {ApiPortalnativ} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom"
import loader from "../../../../Assets/image/loader.gif";

const FormUser = () => {
    const token = localStorage.getItem('TOKEN')
    const {stateModalUser, stateDataEdit} = useCountState()
    const navigate = useNavigate()
    const [validationMessages, setValidationMessages] = useState([]);
    const [dataEdit, setDataEdit] = stateDataEdit
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [editInput, setEditInput] = useState('')
    const [listNode, setListNode] = useState([])
    const [listNodeUser, setListNodeUser] = useState([])
    const [idEditItem, setIdEditItem] = useState([])
    const [itemID, setItemID] = useState('')
    const [statusRemove, setStatusRemove] = useState(false)
    const [formData, setFormData] = useState({'node': 'DEFAULT', 'user': ''})
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    useEffect(() => {
        console.log("QQQQQQQQQQQQQ")
        console.log(dataEdit)
        if (dataEdit.length !== 0) {
            const token = localStorage.getItem('TOKEN')
            var config1 = {
                method: 'get',
                url: `${ApiPortalnativ}api/v1/step/admin/PortalSteps/?portal_id=${dataEdit.id}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setStatusLoaderinPage(['editCetegory', true])
            axios(config1)
                .then(function (res) {
                    setStatusLoaderinPage(['editCetegory', false])
                    setListNode(res.data.data)
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['editCetegory', false])
                    toast.error(error.response.data.message)
                });
            var config = {
                method: 'get',
                url: `${ApiPortalnativ}api/v1/portal/admin/portalUsers/?portal_id=${dataEdit.id}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setStatusLoaderinPage(['editCetegory', true])
            axios(config)
                .then(function (res) {
                    setStatusLoaderinPage(['editCetegory', false])
                    const content = []
                    for (var i = 0; i < res.data.data.length; i++) {
                        content.push({
                            "user": res.data.data[i].user_id.name,
                            'node': res.data.data[i].portalStep_id.name,
                            'id': res.data.data[i].id
                        })
                    }
                    setListNodeUser(content)
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['editCetegory', false])
                    toast.error(error.response.data.message)
                });
        }
    }, [dataEdit]);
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
                setDataEdit(res.data.data.data)
            })
            .catch(function (error) {
                console.log(error);
            });
    }
    const OperationRemove = (id) => {
        setIdEditItem('')
        setEditInput('')
        setItemID(id)
        setStatusRemove(!statusRemove)
    }
    const CloseAlarm = () => {
        setItemID('')
        setStatusRemove(!statusRemove)
    }
    const RemoveItem = () => {
        var config = {
            method: 'put',
            url: `${ApiPortalnativ}api/v1/portal/admin/disablePortalUser/?portalUser_id=${itemID}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        setStatusLoaderinPage(['editCetegory', true])
        axios(config)
            .then(function (res) {
                // RefreshData()
                setStatusLoaderinPage(['editCetegory', false])
                if (res.data.code === 200) {
                    for (var b = 0; b < listNodeUser.length; b++) {
                        if (listNodeUser[b].id === itemID) {
                            setListNodeUser(listNodeUser.filter((el, i) => i !== b));
                        }
                    }

                    toast.success(res.data.message)

                } else if (res.data.code === 402) {
                    toast.error(res.data.message)
                    navigate('/Login')
                } else {
                    toast.error(res.data.message)
                }
            })
            .catch(function (error) {
                toast.error(error.response.data.message)
                setStatusLoaderinPage(['editCetegory', false])
            });
        setStatusRemove(false)
    }
    const validateForm = () => {
        const {user, node} = formData;
        setValidationMessages([]);
        let messages = {
            'user': "", "node": ""
        };
        if (user !== '') {
            if (user.length !== 11) {
                messages["user"] = "شماره همراه را صحیح وارد";
            }
        }else {
            messages["user"] = "شماره همراه الزامی است";
        }
        if (node === 'DEFAULT') {
            messages["node"] = "گره الزامی است";
        }
        if (user !== '')
            if (user.length === 11 & node !== 'DEFAULT') {
                return true
            }
        setValidationMessages(messages);
    }
    const handleClick = () => {
        setIdEditItem('')
        setEditInput('')
        setValidationMessages([]);
        let messages = {
            'name': "",
        };
        if (validateForm()) {
            var dataForm = new FormData();
            // dataForm.append('portal_id', dataEdit.id);
            dataForm.append('portalStep_id', formData.node);
            dataForm.append('phoneNumber', formData.user);
            var config = {
                method: 'post',
                url: `${ApiPortalnativ}api/v1/portal/admin/userPortal/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataForm
            };
            setStatusLoaderinPage(['add_user', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        // RefreshData()
                        toast.success(res.data.message)
                        setStatusLoaderinPage(['add_user', false])
                        var content = {
                            "name": res.data.data[0].user_id?.name,
                            "node": res.data.data[0].portalStep_id?.name,
                            'id': res.data.data[0].id
                        }
                        setListNodeUser(listNodeUser => [...listNodeUser, content])
                        setFormData({'node': 'DEFAULT', 'user': ''})

                    } else if (res.data.code === 402) {
                        toast.error(res.data.message)
                        navigate('/Login')
                    } else {
                        setStatusLoaderinPage(['add_user', false])
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    toast.error(error.response.data.message)
                    messages["name"] = error.response.data.message;
                    setValidationMessages(messages);
                    setStatusLoaderinPage(['addCategory', false])
                });
        }

    }
    const Operation = () => {
        if (formData.name) {
            var content = {"name": formData.name, "roule": "مدیر", 'id': "2"}
            setListNode(listNode => [...listNode, content])
            setFormData([])
        }
    }
    const InsertInput = (e) => {
        setIdEditItem('')
        setEditInput('')
        setFormData({...formData, [e.target.name]: e.target.value})
    }
    const toggleShow = () => {
        setFormData({'node': 'DEFAULT', 'user': ''})
        setListNode([])
        setListNodeUser([])
        setIdEditItem('')
        setEditInput('')
        setDataEdit([])
        setValidationMessages([])
        setToggleModalUser(false)
    }
    const UpdateCategory = () => {
        if (editInput !== '') {

            // var config = {
            //     method: 'put',
            //     url: `${ApiPortalnativ}api/v1/category/admin/disablePortalCategory/?PortalCategory_id=${itemID}`,
            //     headers: {
            //         'Authorization': `Bearer ${token}`
            //     }
            // };
            // setStatusLoaderinPage(['editCetegory', true])
            // axios(config)
            //     .then(function (res) {
            //         setStatusLoaderinPage(['editCetegory', false])
            //         if (res.data.code === 200) {
            //             for (var b = 0; b < listNode.length; b++) {
            //                 if (listNode[b].id === itemID) {
            //                     setListNode(listNode.filter((el, i) => i !== b));
            //                 }
            //             }
            //             toast.success("دسته بندی حذف شد")
            //         } else if (res.data.code === 402) {
            //             toast.error(res.data.message)
            //             navigate('/Login')
            //         } else {
            //             toast.error(res.data.message)
            //         }
            //     })
            //     .catch(function (error) {
            //         toast.error(error.response.data.message)
            //         setStatusLoaderinPage(['editCetegory', false])
            //     });
            // setStatusRemove(false)
        } else {

        }
    }
    const EditCategory = (item) => {
        return <div className={'wrapper__edit-category'}>
            <div className={` d-flex`}>
                <div className={"w-100 ml-2"}>
                    <MDBInput label='نام گره' type='text'
                              value={editInput || ''}
                              name={'name'}
                              onChange={(e) => setEditInput(e.target.value)}/>
                </div>
                <MDBBtn
                    disabled={statusLoaderinPage[0] === "addCategory" && statusLoaderinPage[1] === true && "disabled"}
                    className={"me-1 open__item_Filter edit_category"}
                    onClick={() => {
                        UpdateCategory()
                    }}
                >
                    {
                        statusLoaderinPage[0] === "addCategory" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading-filter"}></span>
                            :
                            <div className={"d-flex align-items-center "}>
                                <span className={"text__btn-popconfirm"}>ذخیره</span>
                            </div>
                    }

                </MDBBtn>

            </div>
        </div>
    }
    const OperationEdit = (item) => {
        if (idEditItem !== item.id) {
            setIdEditItem(item.id)
            setEditInput(item.name)
        } else {
            setIdEditItem('')
            setEditInput('')
        }

    }
    return (
        <div className={'show__data-modal'}>
            <div className={'row'}>
                <div
                    className={`wrapper__add-user col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.node ? "error_border" : ""}`}>
                    <select
                        onChange={(e) => InsertInput(e)}
                        id={"node"}
                        name={"node"}
                        className={`form-select ml-2 ${validationMessages.node ? "error_input" : ""}`}
                        aria-label="Default select example"
                        placeholder={"نام گره"}
                        value={formData.node ? formData.node : ''}
                    >
                        <option value={"DEFAULT"} disabled="disabled">
                            نام گره
                        </option>
                        {console.log(listNode)}
                        {
                            listNode.length !== 0 &&
                            listNode.map((item, index) => (
                                <option value={item.id}>
                                    {item.name}
                                </option>
                            ))
                        }
                    </select>
                    <p className={"error_message mb-3"}>{validationMessages.node ? validationMessages.node : ""}</p>
                </div>

                <div
                    className={`col-md-12 col-sm-12 col-lg-6 col-xl-6 ${validationMessages.user ? "error_border" : ""}`}>
                    <MDBInput
                        label="شماره همراه"
                        id="user"
                        type="number"
                        name={"user"}
                        value={formData.user ? formData.user : ''}
                        onChange={(e) => InsertInput(e)}
                    />
                    <p className={"error_message"}>{validationMessages.user ? validationMessages.user : ""}</p>
                </div>
                <div className={'col-md-12 col-sm-12 col-lg-6 col-xl-6 mb-3'}>
                    <MDBBtn
                        disabled={statusLoaderinPage[0] === "add_user" && statusLoaderinPage[1] === true && "disabled"}
                        className={"me-1 open__item_Filter"}
                        outline
                        onClick={() => {
                            handleClick()
                        }}
                    >
                        {
                            statusLoaderinPage[0] === "add_user" &&
                            statusLoaderinPage[1] === true ?
                                <span className={"button--loading-filter"}>اضافه کردن کاربر</span>
                                :
                                <div className={"d-flex align-items-center "}>
                                    <MDBIcon fas icon="plus"/>
                                    <span className={"text__btn-popconfirm"}>اضافه کردن کاربر</span>
                                </div>
                        }

                    </MDBBtn>
                </div>
            </div>
            {
                statusLoaderinPage[0] === "editCetegory" &&
                statusLoaderinPage[1] === true ?
                    <div className={"loding_category"}><img src={loader} alt="Loading ..."/></div>
                    :
                    listNodeUser.length !== 0 ?
                        <MDBTable striped>
                            <MDBTableHead className={"wrapper__thead"}>
                                <tr>
                                    <th scope="col">نام</th>
                                    <th scope="col">نام گره</th>
                                    <th scope="col text-center">عملیات</th>
                                </tr>
                            </MDBTableHead>
                            <MDBTableBody>

                                {listNodeUser.map((item, index) => (
                                    <tr key={index}>
                                        <td>
                                            {item.user}
                                        </td>
                                        <td>
                                            {item.node}
                                        </td>
                                        <td>
                                            <MDBBtn className='mx-2'
                                                    color='tertiary'
                                                    rippleColor='light'
                                                    onClick={() => OperationRemove(item.id)}>
                                                <MDBIcon fas icon="trash"/>
                                            </MDBBtn>
                                        </td>
                                    </tr>
                                ))}
                            </MDBTableBody>
                        </MDBTable> :
                        <MDBTable striped>
                            <MDBTableHead className={"wrapper__thead"}>
                                <tr>
                                    <th scope="col">نام</th>
                                    <th scope="col text-center">عملیات</th>
                                </tr>
                            </MDBTableHead>
                            <MDBTableBody>

                            </MDBTableBody>
                        </MDBTable>
            }
            <div className={`wrapper__alarm_modal ${statusRemove === true ? 'show' : 'hide'}`}>
                <div className={"item__alarm_modal"}>
                    <div className={"part__title"}>
                        <h4>آیا از حذف مطمئن هستید ؟</h4>
                    </div>
                    <div className={"operation__alarm_modal d-flex justify-content-between mt-5"}>
                        <MDBBtn color={"danger"} onClick={() => RemoveItem()}>
                            بله حذف کن
                        </MDBBtn>
                        <MDBBtn color='secondary' onClick={() => CloseAlarm()}>انصراف</MDBBtn>
                    </div>
                </div>
            </div>
            <div className={"modal-footer d-flex "}>
                <MDBBtn id={'close'} color='secondary' onClick={(e) => toggleShow(e)}>انصراف</MDBBtn>
            </div>
        </div>
    )
        ;
};

export default FormUser;