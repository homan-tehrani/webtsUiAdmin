import React, {useEffect, useState} from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBInput, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {ApiSurvey} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom"
import loader from "../../../../Assets/image/loader.gif";
import {useParams} from 'react-router-dom';

const FormNode = () => {
    const {id} = useParams()
    const token = localStorage.getItem('TOKEN')
    const {stateModalUser, stateDataEdit, statelDataListQuestions} = useCountState()
    const navigate = useNavigate()
    const [dataListQuestions, setDataListQuestions] = statelDataListQuestions
    const [validationMessages, setValidationMessages] = useState([]);
    const [dataEdit, setDataEdit] = stateDataEdit
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [editInput, setEditInput] = useState('')
    const [listNode, setListNode] = useState([])
    const [idEditItem, setIdEditItem] = useState([])
    const [itemID, setItemID] = useState('')
    const [statusRemove, setStatusRemove] = useState(false)
    const [formData, setFormData] = useState({'title': '', 'weight': ''})
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    useEffect(() => {
        setStatusLoaderinPage([])
        if (dataEdit.length !== 0) {
            setListNode(dataEdit.choices)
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
    const RefreshData = (type = '') => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiSurvey}v1/survey/question/questionsAdmin/?servey_id=${id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setDataListQuestions(res.data.data)
                setStatusLoaderinPage(['editCetegory', false])
                let dataUpdate = res.data.data.find(o => o.id === dataEdit.id);
                setListNode(dataUpdate.choices)
                setFormData({'name': '', 'weight': ''})
            })
            .catch(function (error) {
                setStatusLoaderinPage(['editCetegory', false])
                console.log(error);
            });
    }
    const RemoveItem = () => {
        var config = {
            method: 'delete',
            url: `${ApiSurvey}v1/multiselect/multiselect/deleteMultiselect/?multiselect_id=${itemID}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        setStatusLoaderinPage(['editCetegory', true])
        axios(config)
            .then(function (res) {
                if (res.data.code === 200) {
                    for (var b = 0; b < listNode.length; b++) {
                        if (listNode[b].id === itemID) {
                            setListNode(listNode.filter((el, i) => i !== b));
                        }
                    }
                    RefreshData()
                    toast.success(res.data.message)
                } else if (res.data.code === 402) {
                    toast.error(res.data.message)
                    navigate('/Login')
                } else {
                    toast.error(res.data.message)
                }
            })
            .catch(function (error) {
                setStatusLoaderinPage(['editCetegory', false])
                toast.error(error.response.data.message)
            });
        setStatusRemove(false)
    }
    const validateForm = () => {
        const {weight, title} = formData;
        setValidationMessages([]);
        let messages = {
            'title': "",
            'weight': "",
        };
        if (title === '') {
            messages["title"] = "عنوان گزینه الزامی است";
        }
        if (weight === '') {
            messages["weight"] = "وزن الزامی است";
        }

        if (title !== '' && weight !== '') {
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
            var obj = {
                question_id: dataEdit.id,
                title: formData.title,
                weight: formData.weight,
            };
            const formJson = JSON.stringify(obj);
            var config = {
                method: 'post',
                url: `${ApiSurvey}v1/multiselect/multiselect/addMultiselect/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: formJson
            };

            setStatusLoaderinPage(['editCetegory', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        RefreshData('add')
                        toast.success(res.data.message)
                    } else if (res.data.code === 402) {
                        toast.error(res.data.message)
                        navigate('/Login')
                    } else {
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['editCetegory', false])
                    toast.error('عملیات انجام نشد.')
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
        setFormData({'name': '', 'weight': ''})
        setListNode([])
        setIdEditItem('')
        setEditInput('')
        setDataEdit([])
        setValidationMessages([]);
        // setDataEdit
    }
    const ReloadData = () => {
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiSurvey}v1/survey/question/questionsAdmin/?servey_id=${id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setStatusLoaderinPage(['editCetegory', true])
        axios(config)
            .then(function (res) {
                setDataListQuestions(res.data.data)
                setIdEditItem('')
                setEditInput('')
                setStatusLoaderinPage(['editCetegory', false])
            })
            .catch(function (error) {
                setStatusLoaderinPage(['editCetegory', false])
                toast.error(error.response.data.message)
            });
    }
    const UpdateCategory = (item) => {
        if (editInput !== '') {
            var dataItem = {
                "portalStep_id": idEditItem,
                "name": editInput
            }

            var config = {
                method: 'put',
                url: `${ApiSurvey}api/v1/step/admin/editePortalStep/`,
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
                    disabled={statusLoaderinPage[0] === "editCetegory" && statusLoaderinPage[1] === true && "disabled"}
                    className={"me-1 open__item_Filter edit_category"}
                    onClick={() => {
                        UpdateCategory(item)
                    }}
                >
                    {
                        statusLoaderinPage[0] === "editCetegory" &&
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
        <div className={`wrapper__data_show  ${statusRemove === true ? 'hide__data-modal' : 'show__data-modal'}`}>
            <h5>{dataEdit.title}</h5>
            <div className={`wrapper__add-user row mt-3 mb-3  `}>
                <div
                    className={`col-md-12 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.title ? "error_border" : ""}`}>
                    <MDBInput label='عنوان گزینه ها' id='title' type='text'
                              className={validationMessages.title ? "error_input" : ""}
                              value={formData.title || ''}
                              name={'title'}
                              onChange={(e) => InsertInput(e)}/>
                    <p className={"error_message"}>{validationMessages.title ? validationMessages.title : ""}</p>
                </div>
                <div
                    className={`col-md-12 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.weight ? "error_border" : ""}`}>
                    <MDBInput label='وزن' id='weight' type='number'
                              className={validationMessages.weight ? "error_input" : ""}
                              value={formData.weight || ''}
                              name={'weight'}
                              onChange={(e) => InsertInput(e)}/>
                    <p className={"error_message"}>{validationMessages.weight ? validationMessages.weight : ""}</p>
                </div>
            </div>
            <MDBBtn
                disabled={statusLoaderinPage[0] === "editCetegory" && statusLoaderinPage[1] === true && "disabled"}
                className={"me-1 open__item_Filter"}
                outline
                onClick={() => {
                    handleClick()
                }}
            >
                {
                    statusLoaderinPage[0] === "editCetegory" &&
                    statusLoaderinPage[1] === true ?
                        <span className={"button--loading-filter"}>ایجاد</span>
                        :
                        <div className={"align-items-center "}>
                            <MDBIcon fas icon="plus"/>
                            <span className={"text__btn-popconfirm"}>ایجاد</span>
                        </div>
                }

            </MDBBtn>
            <p className={"error_message"}>{validationMessages.name ? validationMessages.name : ""}</p>
            {statusLoaderinPage[0] === "editCetegory" && statusLoaderinPage[1] === true ?
                <div className={"loding_category"}><img src={loader} alt="Loading ..."/></div>
                :
                listNode.length !== 0 ?
                    <MDBTable striped>
                        <MDBTableHead className={"wrapper__thead"}>
                            <tr>
                                <th scope="col">گزینه</th>
                                <th scope="col">وزن</th>
                                <th scope="col text-center">عملیات</th>
                            </tr>
                        </MDBTableHead>
                        <MDBTableBody>

                            {listNode.map((item, index) => (
                                <tr key={index}>
                                    <td>{item?.title}</td>
                                    <td>{item?.weight}</td>
                                    <td>
                                        <MDBBtn className='mx-2'
                                                color='tertiary'
                                                rippleColor='light'
                                                onClick={() => OperationRemove(item?.id)}>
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
                                <th scope="col">گزینه</th>
                                <th scope="col text-center">وزن</th>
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