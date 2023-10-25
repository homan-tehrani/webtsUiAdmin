import React from 'react';
import {useState} from 'react';
import {useCountState} from "../../../../providers/CountProvider";
import {MDBBtn, MDBIcon, MDBInput, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";

const FormUser = () => {
    const {stateModalUser} = useCountState()
    const [validationMessages, setValidationMessages] = useState([]);
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [listNode, setListNode] = useState([])
    const [formData, setFormData] = useState([])
    const [itemID, setItemID] = useState('')
    const [statusRemove, setStatusRemove] = useState(false)
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    }
    const Operation = () => {
        if (formData.name) {
            var content = {"name": formData.name, "roule": "مدیر", 'id': "2"}
            setListNode(listNode => [...listNode, content])
            setFormData([])
        }
    }
    const OperationRemove = (id) => {
        setItemID(id)
        setStatusRemove(!statusRemove)
    }
    const CloseAlarm = () => {
        setItemID('')
        setStatusRemove(!statusRemove)
    }
    const RemoveItem = () => {
        for (var b = 0; b < listNode.length; b++) {
            if (listNode[b].id === itemID) {
                setListNode(listNode.filter((el, i) => i !== b));
            }
        }
        setStatusRemove(false)
    }
    const InsertInput = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value})
    }
    const toggleShow = () => {
        setToggleModalUser(false)
        setFormData([])
    }
    return (
        <>
            <div className={"wrapper__add-user d-flex mt-3 mb-3 "}>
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
                    <option value={"1"}>
                        مدیر
                    </option>
                    <option value={"2"}>
                        کاربر
                    </option>
                    <option value={"3"}>
                        کارشناس
                    </option>
                </select>
                <MDBBtn
                    // disabled={statusLoaderinPage[0] === "startFilter" && statusLoaderinPage[1] === true && "disabled"}
                    className={"me-1 open__item_Filter"}
                    outline
                    onClick={() => {
                        Operation()
                    }}
                >
                    {/*{*/}
                    {/*    statusLoaderinPage[0] === "startFilter" &&*/}
                    {/*    statusLoaderinPage[1] === true ?*/}
                    {/*        <span className={"button--loading-filter"}></span>*/}
                    {/*:*/}
                    <div className={"d-flex align-items-center "}>
                        <MDBIcon fas icon="plus"/>
                        <span className={"text__btn-popconfirm"}>اضافه کردن کاربر</span>
                    </div>
                    {/*}*/}

                </MDBBtn>

            </div>
            <p className={"error_message"}>{validationMessages.node ? validationMessages.node : ""}</p>
            <MDBInput
                // onChange={(e) => setTitleInput(e.target.value)}
                label="نام کاربر"
                id="name"
                type="text"
                name={"name"}
                value={formData.name ? formData.name : ''}
                onChange={(e) => InsertInput(e)}
            />

            <p className={"error_message"}>{validationMessages.name ? validationMessages.name : ""}</p>
            {listNode.length !== 0 &&
                <MDBTable striped>
                    <MDBTableHead className={"wrapper__thead"}>
                        <tr>
                            <th scope="col">نام</th>
                            <th scope="col">نام گره</th>
                            <th scope="col text-center">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {listNode.map((item, index) => (
                            <tr key={index}>
                                <td>{item.name}</td>
                                <td>{item.roule}</td>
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
                <MDBBtn id={'save'}
                    // onClick={() => handleClick()}
                > ذخیره</MDBBtn>
                <MDBBtn id={'close'} color='secondary' onClick={(e) => toggleShow(e)}>انصراف</MDBBtn>
            </div>
        </>
    );
}

export default FormUser;