import React from 'react';
import {
    MDBBtn,
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody, MDBIcon
} from 'mdb-react-ui-kit';
import AddUser from "../AddRole/Form"
import {useCountState} from '../../../../providers/CountProvider'

const Modal = () => {
    const {stateModalUser, stateOperation, stateDisabled} = useCountState()
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [idOperation, setIdOperation] = stateOperation
    const [disabled, setDisabled] = stateDisabled
    return (
        <>
            <MDBModal staticBackdrop tabIndex='-1' show={toggleModalUser}>
                <MDBModalDialog size='lg' scrollable>
                    <MDBModalContent>
                        <MDBModalHeader>
                            <MDBModalTitle>
                                {
                                    idOperation === "user_edit" &&
                                    <span className='text-white'>نقش</span>
                                }
                            </MDBModalTitle>
                            {
                                disabled === true &&
                                <MDBBtn onClick={() => setDisabled(!disabled)} id={'close'} color='warning'>
                                    ویرایش
                                    <MDBIcon fas icon="pen"/>
                                </MDBBtn>
                            }
                        </MDBModalHeader>
                        <MDBModalBody>
                            {
                                idOperation === "user_edit" &&
                                <AddUser/>

                            }
                        </MDBModalBody>
                    </MDBModalContent>
                </MDBModalDialog>
            </MDBModal>
        </>
    );
}
export default Modal