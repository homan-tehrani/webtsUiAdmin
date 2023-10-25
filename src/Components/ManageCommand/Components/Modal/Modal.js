import React, {useState} from 'react';
import {
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody,
    MDBBtn,
    MDBIcon
} from 'mdb-react-ui-kit';
import {useCountState} from '../../../../providers/CountProvider'
import {ApiContentnative} from '../../../Api/Api'
import axios from "axios";
import {toast} from "react-toastify";
const Modal = () => {
    const {stateModalUser, stateItemLiset} = useCountState()
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [itemLiset, setItemLiset] = stateItemLiset
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([])
    const handleClick = () => {
        const token = localStorage.getItem('TOKEN')
        var data = {"comment_id": [itemLiset[0]], "status": itemLiset[1] === 'show__accept' ? 1 : 2}
        var config = {
            method: 'put', url: `${ApiContentnative}api/v1/comment/admin/commentStatus/`, headers: {
                'Authorization': `Bearer ${token}`
            },
            data: data
        }
        setStatusLoaderinPage(['updateStatus', true])
        axios(config)
            .then(function (res) {
                setToggleModalUser(false)
                toast.success('عملیات با موفقیت انجام شد.')
                setStatusLoaderinPage(['updateStatus', false])
            })
            .catch(function (error) {
                setStatusLoaderinPage(['updateStatus', false])
                toast.success('عملیات با موفقیت انجام شد.')
            });
    }
    return (
        <>
            <MDBModal staticBackdrop tabIndex='-1' show={toggleModalUser}>
                <MDBModalDialog size='lg' scrollable>
                    <MDBModalContent>
                        <MDBModalHeader>
                            <MDBModalTitle>
                                {
                                    itemLiset[1] === "show__accept" &&
                                    <span>تایید نظر</span>
                                }
                                {
                                    itemLiset[1] === "show__reject" &&
                                    <span>رد نظر</span>
                                }
                            </MDBModalTitle>
                        </MDBModalHeader>
                        <MDBModalBody>
                            <div className={'alert__show-message'}>
                                <div className={"wrapper__item-title"}>
                                    {
                                        itemLiset[1] === "show__accept" &&
                                        <p> <MDBIcon fas icon="exclamation-triangle" /> آیا میخواهید این نظر را تایید کنید</p>
                                    }
                                    {
                                        itemLiset[1] === "show__reject" &&
                                        <p> <MDBIcon fas icon="exclamation-triangle" /> آیا میخواهید این نظر را تایید نکنید</p>
                                    }
                                </div>
                                <div className={"modal-footer d-flex justify-content-center mt-3"}>
                                    <MDBBtn
                                        disabled={statusLoaderinPage[0] === "updateStatus" && statusLoaderinPage[1] === true && "disabled"}
                                        id={'save'} color='success'
                                        onClick={() => handleClick()}
                                    >
                                        {
                                            statusLoaderinPage[0] === "updateStatus" &&
                                            statusLoaderinPage[1] === true ?
                                                <span className={"button--loading"}></span>
                                                :
                                                "بله"
                                        }
                                    </MDBBtn>
                                    <MDBBtn id={'close'} color='white' onClick={() => setToggleModalUser(false)}>انصراف
                                        <MDBIcon fas icon="times"/>
                                    </MDBBtn>
                                </div>
                            </div>
                        </MDBModalBody>
                    </MDBModalContent>
                </MDBModalDialog>
            </MDBModal>
        </>
    );
}
export default Modal