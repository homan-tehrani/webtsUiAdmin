import React, {useEffect, useState} from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBInput, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {ApiPortalnativ} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";
import {useNavigate} from "react-router-dom"
import loader from "../../../../Assets/image/loader.gif";

const TransferUnits = () => {
    const {stateModalContent, stateDataEdit, stateItemLiset} = useCountState()
    const navigate = useNavigate()
    const [itemLiset, setItemLiset] = stateItemLiset
    const [validationMessages, setValidationMessages] = useState([]);
    const [portalSteps, setPortalSteps] = useState([]);
    const [statusPortalSteps, setStatusPortalSteps] = useState(false);
    const [portalStepsGet, setPortalStepsGet] = useState('DEFAULT');
    const [portal, setPortal] = useState('DEFAULT');
    const [dataEdit, setDataEdit] = stateDataEdit
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [dataUnit, setDataUnit] = useState({'portal': 'DEFAULT', 'portalSteps': 'DEFAULT'})
    const [listNode, setListNode] = useState([])
    const [idEditItem, setIdEditItem] = useState([])
    const [itemID, setItemID] = useState('')
    const [statusRemove, setStatusRemove] = useState(false)
    const [formData, setFormData] = useState({'name': ''})
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [statusLoaderinPortal, setStatusLoaderinPortal] = useState([]);
    const token = localStorage.getItem('TOKEN')
    const updateItem = () => {
        var config = {
            method: 'get',
            url: `${ApiPortalnativ}api/v1/portal/admin/userPortalContents/?content_id=${dataEdit.id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {

                const content = []
                for (var i = 0; i < res.data.data.length; i++) {
                    content.push({
                        "createAt": res.data.data[i].createAt.date,
                        'portalStep_id': res.data.data[i].portalStep_id.name,
                        'refrenceProtal_id': res.data.data[i].portalStep_id.portal_id.name,
                        'id': res.data.data[i].id,
                        'status': res.data.data[i].status
                    })
                }
                setListNode(content)
            })
            .catch(function (error) {
                setStatusLoaderinPage(['addCategory', false])
                toast.error(error.response.data.message)
            });
    }
    useEffect(() => {
        if (dataEdit.length !== 0) {
            var config = {
                method: 'get',
                url: `${ApiPortalnativ}api/v1/portal/admin/userPortalContents/?content_id=${dataEdit.id}`,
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
                            "createAt": res.data.data[i].createAt.date,
                            'portalStep_id': res.data.data[i].portalStep_id.name,
                            'refrenceProtal_id': res.data.data[i].portalStep_id.portal_id.name,
                            'id': res.data.data[i].id,
                            'status': res.data.data[i].status
                        })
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
        setPortalStepsGet('DEFAULT')
        setPortal('DEFAULT')
        setItemID(id)
        setStatusRemove(!statusRemove)
        console.log(id)
    }
    const CloseAlarm = () => {
        setItemID('')
        setStatusRemove(!statusRemove)
    }
    const RemoveItem = () => {
        var dataForm = new FormData();
        dataForm.append('userPortalContent_id', itemID);
        var config = {
            method: 'put',
            url: `${ApiPortalnativ}api/v1/portal/admin/removeUserPortalContent/`,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            data: dataForm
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
                    toast.success("دسته بندی حذف شد")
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
        setValidationMessages([]);
        let messages = {
            'portalStepsGet': "", 'portal': ''
        };
        if (portal === 'DEFAULT') {
            messages["portal"] = "واحد مقصد الزامی است";
        }
        if (portalStepsGet === 'DEFAULT') {
            messages["portalStepsGet"] = "گره مقصد الزامی است";
        }

        if (portal !== 'DEFAULT' && portalStepsGet !== 'DEFAULT') {
            return true
        }
        setValidationMessages(messages);
    }
    const handleClick = () => {
        setIdEditItem('')
        setDataUnit({'portal': 'DEFAULT', 'portalSteps': 'DEFAULT'})
        setValidationMessages([]);
        let messages = {
            'name': "",
        };
        if (validateForm()) {
            var dataForm = new FormData();

            dataForm.append('portal_id', portal);
            dataForm.append('portalStep_id', portalStepsGet);
            dataForm.append('content_id', itemLiset[1][0]);
            var config = {
                method: 'post',
                url: `${ApiPortalnativ}api/v1/portal/admin/userPortalContent/`,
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
                        var content = {
                            "createAt": res.data.data.createAt.date,
                            'portalStep_id': res.data.data.portalStep_id.name,
                            'refrenceProtal_id': res.data.data.portalStep_id.portal_id.name,
                            'id': res.data.data.id,
                            'status': res.data.data.status
                        }
                        setListNode(listNode => [...listNode, content])
                        setFormData({'name': ''})
                        setStatusLoaderinPage(['addCategory', false])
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
        setPortalStepsGet('DEFAULT')
        setPortal('DEFAULT')
        setFormData({...formData, [e.target.name]: e.target.value})
    }
    const toggleShow = () => {
        setToggleModalContent(false)
        setFormData({'name': ''})
        setListNode([])
        setIdEditItem('')
        setPortalStepsGet('DEFAULT')
        setPortal('DEFAULT')
        setDataEdit([])
        setValidationMessages([]);
    }
    const ReloadData = () => {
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
                setPortalStepsGet('DEFAULT')
                setPortal('DEFAULT')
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
        // if (dataUnit !== '') {
        //     console.log(editInput)
        //     console.log(idEditItem)
        //     var dataItem = {
        //         "portalStep_id": idEditItem,
        //         "name": editInput
        //     }
        //
        //     var config = {
        //         method: 'put',
        //         url: `${ApiPortalnativ}api/v1/step/admin/editePortalStep/`,
        //         headers: {
        //             'Authorization': `Bearer ${token}`
        //         },
        //         data: dataItem
        //     };
        //     setStatusLoaderinPage(['editCetegory', true])
        //     axios(config)
        //         .then(function (res) {
        //
        //             if (res.data.code === 200) {
        //                 ReloadData()
        //             } else if (res.data.code === 402) {
        //                 toast.error(res.data.message)
        //                 navigate('/Login')
        //             } else {
        //                 toast.error(res.data.message)
        //             }
        //         })
        //         .catch(function (error) {
        //             toast.error(error.response.data.message)
        //             setStatusLoaderinPage(['editCetegory', false])
        //         });
        //     setStatusRemove(false)
        // } else {
        //
        // }
    }
    const getSeptPortal = (id) => {
        setPortal(id)
        var config = {
            method: 'get',
            url: `${ApiPortalnativ}api/v1/step/admin/PortalSteps/?portal_id=${id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        setStatusPortalSteps(false)
        setStatusLoaderinPortal(['getPortal', true])
        axios(config)
            .then(function (res) {
                setStatusPortalSteps(true)
                setStatusLoaderinPortal(['getPortal', false])
                if (res.data.code === 200) {
                    setPortalSteps(res.data.data)
                } else if (res.data.code === 402) {
                    toast.error(res.data.message)
                    navigate('/Login')
                } else {
                    toast.error(res.data.message)
                }
            })
            .catch(function (error) {
                toast.error(error.response.data.message)
                setStatusPortalSteps(true)
                setStatusLoaderinPortal(['getPortal', false])
            });
    }
    return (
        <div className={`wrapper__data_show  ${statusRemove === true ? 'hide__data-modal' : 'show__data-modal'}`}>
            <div className={'row'}>
                <div className={`col-md-12 col-sm-12 col-lg-6 col-xl-6`}>
                    <div
                        className={`wrapper__add-user d-flex mt-3 ${validationMessages.portal ? "error_border" : ""}`}>
                        <select
                            onChange={(e) => getSeptPortal(e.target.value)}
                            id={"portal"}
                            name={"portal"}
                            className={`form-select ${validationMessages.portal ? "error_input" : ""}`}
                            value={portal}
                        >
                            <option value={"DEFAULT"} disabled="disabled">
                                واحد مقصد
                            </option>
                            {itemLiset[1][1].length !== 0 &&
                                itemLiset[1][1].map((item, index) => (
                                    <option key={index} value={item[0]}>
                                        {item[1]}
                                    </option>
                                ))}

                        </select>
                    </div>
                    <p className={"error_message"}>{validationMessages.portal ? validationMessages.portal : ""}</p>
                </div>
                <div className={"col-md-12 col-sm-12 col-lg-6 col-xl-6"}>
                    {
                        statusPortalSteps ?
                            portalSteps.length !== 0 ?
                                <div
                                    className={`wrapper__add-user d-flex mt-3 ${validationMessages.portalStepsGet ? "error_border" : ""}`}>
                                    <select
                                        onChange={(e) => setPortalStepsGet(e.target.value)}
                                        id={"portalSteps"}
                                        name={"portalSteps"}
                                        className={`form-select ${validationMessages.portalStepsGet ? "error_input" : ""}`}
                                        value={portalStepsGet}
                                    >
                                        <option value={"DEFAULT"} disabled="disabled">
                                            گروه مقصد
                                        </option>
                                        {portalSteps.length !== 0 &&
                                            portalSteps.map((item, index) => (
                                                <option key={index} value={item.id}>
                                                    {item.name}
                                                </option>
                                            ))}
                                    </select>
                                </div>
                                :
                                <div className={'empty__poratl'}>
                                    <div></div>
                                </div>
                            :
                            <div className={'empty__poratl'}>
                                {
                                    statusLoaderinPortal[0] === "getPortal" &&
                                    statusLoaderinPortal[1] === true ?
                                        <span className={"button--loading-filter"}></span>
                                        :
                                        <div></div>
                                }
                            </div>
                    }
                    <p className={"error_message"}>{validationMessages.portalStepsGet ? validationMessages.portalStepsGet : ""}</p>
                </div>
                <div className={"col-md-12 col-sm-12 col-lg-6 col-xl-6"}>

                </div>
                <div className={"col-md-12 col-sm-12 col-lg-6 col-xl-6"}>
                    <div className={"dir_left mb-3"}>
                        <MDBBtn
                            disabled={statusLoaderinPage[0] === "addCategory" && statusLoaderinPage[1] === true && "disabled"}
                            className={"me-1 open__item_Filter"}
                            outline
                            onClick={() => {
                                handleClick()
                            }}
                        >
                            {statusLoaderinPage[0] === "addCategory" &&
                            statusLoaderinPage[1] === true ?
                                <div className={"wrapper__btn-loading"}>
                                    <span className={"button--loading-filter"}>انتقال</span>
                                </div>
                                :
                                <div className={"d-flex align-items-center "}>
                                    <MDBIcon fas icon="plus"/>
                                    <span className={"text__btn-popconfirm"}>انتقال</span>
                                </div>
                            }
                        </MDBBtn>
                    </div>
                </div>
            </div>

            {statusLoaderinPage[0] === "editCetegory" &&
            statusLoaderinPage[1] === true ?
                <div className={"loding_category"}><img src={loader} alt="Loading ..."/></div>
                :
                listNode.length !== 0 ?
                    <MDBTable striped>
                        <MDBTableHead className={"wrapper__thead"}>
                            <tr>

                                <th scope="col">واحد مقصد</th>
                                <th scope="col">گروه مقصد</th>
                                <th scope="col">تاریخ</th>
                                <th scope="col">وضعیت</th>
                                <th scope="col text-center">عملیات</th>
                            </tr>
                        </MDBTableHead>
                        <MDBTableBody>
                            {listNode.map((item, index) => (
                                <tr key={index}>
                                    <td>
                                        {item.refrenceProtal_id}
                                    </td>
                                    <td>
                                        {item.portalStep_id}
                                    </td>
                                    <td>
                                        {item.createAt}
                                    </td>
                                    <td>
                                        {item.status === 0 ?
                                            <div className={'Inactive__text'}>غیر فعال</div>
                                            :
                                            <div className={'active__text'}> فعال</div>
                                        }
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
    );

};

export default TransferUnits;