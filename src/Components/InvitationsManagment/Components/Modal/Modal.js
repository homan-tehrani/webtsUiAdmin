import React from 'react';
import {
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody,
} from 'mdb-react-ui-kit';
import {useCountState} from '../../../../providers/CountProvider'
import ListInvitation from "../Form/Invitation";

const Modal = () => {
    const {stateModalUser, stateOperation} = useCountState()
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [idOperation, setIdOperation] = stateOperation
    return (
        <>
            <MDBModal staticBackdrop tabIndex='-1' show={toggleModalUser}>
                <MDBModalDialog size='xl' scrollable>
                    <MDBModalContent>
                        <MDBModalHeader>
                            <MDBModalTitle>
                                {
                                    idOperation === "show_invitation" &&
                                    <span>دعوت از اساتید</span>
                                }
                            </MDBModalTitle>
                        </MDBModalHeader>
                        <MDBModalBody>
                            {
                                idOperation === "show_invitation" &&
                                <ListInvitation/>
                            }
                        </MDBModalBody>
                    </MDBModalContent>
                </MDBModalDialog>
            </MDBModal>
        </>
    );
}
export default Modal