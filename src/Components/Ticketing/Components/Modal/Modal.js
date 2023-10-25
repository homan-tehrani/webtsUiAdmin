import React, {useState} from 'react';
import {
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody
} from 'mdb-react-ui-kit';
import FormUser from "../Form/FormUser"
import {useCountState} from '../../../../providers/CountProvider'

const Modal = () => {
    const {stateModalUser} = useCountState()
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const {stateOperation} = useCountState()
    const [idOperation, setIdOperation] = stateOperation
    return (
        <>
            <MDBModal staticBackdrop tabIndex='-1' show={toggleModalUser}>
                <MDBModalDialog size='lg' scrollable>

                    <MDBModalContent>
                        <MDBModalHeader>
                            <MDBModalTitle>
                                {
                                    idOperation === "user_edit" &&
                                    <span>ویرایش کاربران</span>
                                }
                            </MDBModalTitle>
                        </MDBModalHeader>
                        <MDBModalBody>
                            {
                                idOperation === "user_edit" &&
                                <FormUser/>
                            }
                        </MDBModalBody>
                    </MDBModalContent>

                </MDBModalDialog>
            </MDBModal>
        </>
    );
}
export default Modal