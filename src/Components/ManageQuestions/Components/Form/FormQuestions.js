import React, {useEffect, useState} from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBInput, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {ApiSurvey} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom"
import loader from "../../../../Assets/image/loader.gif";
import {useParams} from 'react-router-dom';

const FormQuestions = () => {
    let {id} = useParams();
    const token = localStorage.getItem('TOKEN')
    const {stateModalUser, stateDataEdit, statelDataListQuestions, stateOperation,statelLoaderStatus} = useCountState()
    const navigate = useNavigate()
    const [validationMessages, setValidationMessages] = useState([]);
    const [dataEdit, setDataEdit] = stateDataEdit
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [idOperation, setIdOperation] = stateOperation
    const [dataListQuestions, setDataListQuestions] = statelDataListQuestions
    const [editInput, setEditInput] = useState('')
    const [listNode, setListNode] = useState([])
    const [idEditItem, setIdEditItem] = useState([])
    const [itemID, setItemID] = useState('')
    const [statusRemove, setStatusRemove] = useState(false)
    const [formData, setFormData] = useState({'title': '', 'weight': ''})
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    useEffect(() => {
        if (idOperation === "edit_question") {
            setFormData({'title': dataEdit.title, 'weight': dataEdit.weight})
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
            url: `${ApiSurvey}api/v1/step/admin/disablePortalStep/?portalStep_id=${itemID}`,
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
                        if (listNode[b]?.id === itemID) {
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
                toast.error(error.response?.data?.message)
                setStatusLoaderinPage(['editCetegory', false])
            });
        setStatusRemove(false)
    }

    const validateForm = () => {
        const {title, weight} = formData;
        setValidationMessages([]);
        let messages = {
            'title': "",
            'weight': "",
        };
        if (title === '') {
            messages["title"] = "عنوان سوال الزامی است";
        }
        if (weight === '') {
            messages["weight"] = "وزن الزامی است";
        }

        if (title !== '' && weight !== '') {
            return true
        }
        setValidationMessages(messages);
    }
    const RefreshData = () => {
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
                setStatusLoaderinPage(['op_qu', false])
                setDataListQuestions(res.data.data)
                toggleShow()
            })
            .catch(function (error) {
                setStatusLoaderinPage(['op_qu', false])
                console.log(error);
            });
    }
    const handleClick = () => {
        setIdEditItem('')
        setEditInput('')
        setValidationMessages([]);
        let messages = {
            'survey': "",
        };
        if (validateForm()) {
            var obj = {
                survey_id: id,
                type: 1,
                weight: formData.weight,
                title: formData.title
            };
            if (idOperation === "edit_question")
                obj = {...obj, ['question_id']: dataEdit.id};
            const formJson = JSON.stringify(obj);
            var config = {}
            if (idOperation === "edit_question") {
                config = {
                    method: 'put',
                    url: `${ApiSurvey}v1/survey/question/editQuestion/`,
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    data: formJson
                };
            } else {
                config = {
                    method: 'post',
                    url: `${ApiSurvey}v1/survey/question/addQuestion/`,
                    headers: {
                        'Authorization': `Bearer ${token}`
                    },
                    data: formJson
                };
            }

            setStatusLoaderinPage(['op_qu', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        toast.success(res.data.message)
                        var content = {"survey": formData?.survey, 'id': res.data.data?.id}
                        setListNode(listNode => [...listNode, content])
                        RefreshData()
                    } else if (res.data.code === 402) {
                        toast.error(res.data.message)
                        navigate('/Login')
                    } else {
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    toast.error(error?.response?.data?.message)
                    messages["survey"] = error?.response?.data?.message;
                    setValidationMessages(messages);
                    setStatusLoaderinPage(['op_qu', false])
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
        setFormData({'title': '', 'weight': ''})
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
            url: `${ApiSurvey}api/v1/step/admin/PortalSteps/?portal_id=${dataEdit.id}`,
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
                    content.push({"survey": res.data?.data[i]?.name, 'id': res.data?.data[i]?.id})
                }
                setListNode(content)

            })
            .catch(function (error) {
                setStatusLoaderinPage(['editCetegory', false])
                toast.error(error.response.data?.message)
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
                    <MDBInput label='آیتم' type='text'
                              value={editInput || ''}
                              name={'survey'}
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
        <div className={`wrapper__data_show  ${statusRemove === true ? 'hide__data-modal' : 'show__data-modal'}`}>
            <div className={`wrapper__add-user row mt-3 mb-3  `}>
                <div
                    className={`col-md-12 col-lg-6 col-sm-12 col-lx-6 ${validationMessages.title ? "error_border" : ""}`}>
                    <MDBInput label='عنوان سوالات' id='title' type='text'
                              className={validationMessages.title ? "error_input" : ""}
                              value={formData.title || ''}
                              name={'title'}
                              onChange={(e) => InsertInput(e)}/>
                    <p className={"error_message"}>{validationMessages.title ? validationMessages.title : ""}</p>
                </div>
                <div
                    className={`col-md-12 col-lg-6 col-sm-12 col-lx-6${validationMessages.weight ? "error_border" : ""}`}>
                    <MDBInput label='وزن' id='weight' type='number'
                              className={validationMessages.weight ? "error_input" : ""}
                              value={formData.weight || ''}
                              name={'weight'}
                              onChange={(e) => InsertInput(e)}/>
                    <p className={"error_message"}>{validationMessages.weight ? validationMessages.weight : ""}</p>
                </div>
            </div>

            <div className={"modal-footer d-flex "}>
                <MDBBtn
                    disabled={statusLoaderinPage[0] === "op_qu" && statusLoaderinPage[1] === true && "disabled"}
                    color={"primary"} className={'btn__next'} onClick={() => handleClick()}
                >
                    {
                        statusLoaderinPage[0] === "op_qu" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading"}></span>
                            :
                            idOperation === "question_add" ? "ایجاد" : "ویرایش"
                    }
                </MDBBtn>
                <MDBBtn id={'close'} color='secondary' onClick={(e) => toggleShow(e)}>انصراف</MDBBtn>
            </div>
        </div>
    );
};

export default FormQuestions;