import React from 'react';
import {
    MDBBtn,
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody,
    MDBIcon, MDBModalFooter,
} from 'mdb-react-ui-kit';
import {useCountState} from "../../../providers/CountProvider";
import {useNavigate} from "react-router-dom";

const Modal = () => {
    const navigate = useNavigate()
    const {stateModal} = useCountState()
    const [toggleModal, setToggleModal] = stateModal
    const {stateOperation} = useCountState()
    const [idOperation, setIdOperation] = stateOperation
    const Exit = () => {
        setToggleModal(false)
        localStorage.clear()
        navigate('/Login')
    }
    return (
        <div className={'modal__logout'}>
            <MDBModal staticBackdrop tabIndex='-1' show={toggleModal}>
                <MDBModalDialog size='sm'>
                    <MDBModalContent>
                        <MDBModalHeader className='bg-danger  text-white'>
                            <MDBModalTitle>
خروج
                            </MDBModalTitle>
                            <MDBBtn
                                className='btn-close'
                                color='none'
                                onClick={() => setToggleModal(!toggleModal)}
                            ></MDBBtn>
                        </MDBModalHeader>
                        <MDBModalBody>
                            {
                                idOperation === "exit" &&
                                <>
                                    <div className={"message__logout"}>
                                        <p> <MDBIcon fas icon="exclamation-triangle" /> آیا میخواهید خارج شوید؟</p>
                                    </div>
                                </>
                            }
                        </MDBModalBody>
                        <MDBModalFooter>
                            <MDBBtn
                                id={'save'} color='danger'
                                onClick={() => Exit()}
                            >خروج</MDBBtn>
                            <MDBBtn id={'close'} color='white' onClick={() => setToggleModal(false)}>انصراف
                            </MDBBtn>
                        </MDBModalFooter>
                    </MDBModalContent>
                </MDBModalDialog>
            </MDBModal>
        </div>
    );
}
export default Modal