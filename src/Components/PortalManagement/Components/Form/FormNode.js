import React, {useEffect, useState} from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBInput, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {ApiPortalnativ} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom"
import loader from "../../../../Assets/image/loader.gif";

const FormNode = () => {
    const token = localStorage.getItem('TOKEN')
    const {stateModalUser, stateDataEdit} = useCountState()
    const navigate = useNavigate()
    const [validationMessages, setValidationMessages] = useState([]);
    const [dataEdit, setDataEdit] = stateDataEdit
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [editInput, setEditInput] = useState('')
    const [listNode, setListNode] = useState([])
    const [idEditItem, setIdEditItem] = useState([])
    const [itemID, setItemID] = useState('')
    const [statusRemove, setStatusRemove] = useState(false)
    const [formData, setFormData] = useState({'name': ''})
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    useEffect(() => {
        if (dataEdit.length !== 0) {
            const token = localStorage.getItem('TOKEN')
            var config = {
                method: 'get',
                url: `${ApiPortalnativ}api/v1/step/admin/PortalSteps/?portal_id=${dataEdit.id}`,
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
                        content.push({"name": res.data.data[i].name, 'id': res.data.data[i].id})
                    }
                    setListNode(content)
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['editCetegory', false])
                    toast.error(error.response.data.message)
                });
        }
    }, [dataEdit]);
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
            url: `${ApiPortalnativ}api/v1/step/admin/disablePortalStep/?portalStep_id=${itemID}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        setStatusLoaderinPage(['editCetegory', true])
        axios(config)
            .then(function (res) {
                setStatusLoaderinPage(['editCetegory', false])
                if (res.data.code === 200) {
                    for (var b = 0; b < listNode.length; b++) {
                        if (listNode[b].id === itemID) {
                            setListNode(listNode.filter((el, i) => i !== b));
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
        const {name} = formData;
        setValidationMessages([]);
        let messages = {
            'name': "",
        };
        if (name === '') {
            messages["name"] = "نام گره الزامی است";
        }

        if (name !== '') {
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
            dataForm.append('portal_id', dataEdit.id);
            dataForm.append('name', formData.name);
            var config = {
                method: 'post',
                url: `${ApiPortalnativ}api/v1/step/admin/PortalStep/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataForm
            };
            setStatusLoaderinPage(['addCategory', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        toast.success(res.data.message)
                        setStatusLoaderinPage(['addCategory', false])
                        var content = {"name": formData.name, 'id': res.data.data.id}
                        setListNode(listNode => [...listNode, content])
                        setFormData({'name': ''})
                    } else if (res.data.code === 402) {
                        toast.error(res.data.message)
                        navigate('/Login')
                    } else {
                        setStatusLoaderinPage(['addCategory', false])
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
    const InsertInput = (e) => {
        setIdEditItem('')
        setEditInput('')
        setFormData({...formData, [e.target.name]: e.target.value})
    }
    const toggleShow = () => {
        setToggleModalUser(false)
        setFormData({'name': ''})
        setListNode([])
        setIdEditItem('')
        setEditInput('')
        setDataEdit([])
        setValidationMessages([]);
    }
    const ReloadData = () => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiPortalnativ}api/v1/step/admin/PortalSteps/?portal_id=${dataEdit.id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setStatusLoaderinPage(['editCetegory', true])
        axios(config)
            .then(function (res) {
                setIdEditItem('')
                setEditInput('')
                setStatusLoaderinPage(['editCetegory', false])
                const content = []
                for (var i = 0; i < res.data.data.length; i++) {
                    content.push({"name": res.data.data[i].name, 'id': res.data.data[i].id})
                }
                setListNode(content)

            })
            .catch(function (error) {
                setStatusLoaderinPage(['editCetegory', false])
                toast.error(error.response.data.message)
            });
    }
    const UpdateCategory = (item) => {
        if (editInput !== '') {
            console.log(editInput)
            console.log(idEditItem)
            var dataItem = {
                "portalStep_id": idEditItem,
                "name": editInput
            }

            var config = {
                method: 'put',
                url: `${ApiPortalnativ}api/v1/step/admin/editePortalStep/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataItem
            };
            setStatusLoaderinPage(['editCetegory', true])
            axios(config)
                .then(function (res) {

                    if (res.data.code === 200) {
                        ReloadData()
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
                        UpdateCategory(item)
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
        <div className={`wrapper__data_show  ${statusRemove === true ? 'hide__data-modal' : 'show__data-modal'}`} >
            <div className={`wrapper__add-user d-flex mt-3 mb-3  ${validationMessages.name ? "error_border" : ""}`}>

                <MDBInput label='نام گره' id='name' type='text'
                          className={validationMessages.name ? "error_input" : ""}
                          value={formData.name || ''}
                          name={'name'}
                          onChange={(e) => InsertInput(e)}/>
                <MDBBtn
                    disabled={statusLoaderinPage[0] === "addCategory" && statusLoaderinPage[1] === true && "disabled"}
                    className={"me-1 open__item_Filter"}
                    outline
                    onClick={() => {
                        handleClick()
                    }}
                >
                    {
                        statusLoaderinPage[0] === "addCategory" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading-filter"}>افزودن گره</span>
                            :
                            <div className={"d-flex align-items-center "}>
                                <MDBIcon fas icon="plus"/>
                                <span className={"text__btn-popconfirm"}>افزودن گره</span>
                            </div>
                    }

                </MDBBtn>

            </div>
            <p className={"error_message"}>{validationMessages.name ? validationMessages.name : ""}</p>
            {
                statusLoaderinPage[0] === "editCetegory" &&
                statusLoaderinPage[1] === true ?
                    <div className={"loding_category"}><img src={loader} alt="Loading ..."/></div>
                    :
                    listNode.length !== 0 ?
                        <MDBTable striped>
                            <MDBTableHead className={"wrapper__thead"}>
                                <tr>
                                    <th scope="col">نام</th>
                                    <th scope="col text-center">عملیات</th>
                                </tr>
                            </MDBTableHead>
                            <MDBTableBody>

                                {listNode.map((item, index) => (
                                    <tr key={index}>
                                        <td className={"w-75"}>
                                            {
                                                idEditItem === item.id ?
                                                    EditCategory(item) :
                                                    item.name
                                            }
                                        </td>
                                        <td>
                                            <MDBBtn className='mx-2'
                                                    color='tertiary'
                                                    rippleColor='light'
                                                    onClick={() => OperationEdit(item)}>
                                                <MDBIcon fas icon="pencil-alt"/>
                                            </MDBBtn>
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
                <MDBBtn id={'close'} color='secondary' onClick={(e) => toggleShow(e)}>خروج</MDBBtn>
            </div>
        </div>
    );
};

export default FormNode;