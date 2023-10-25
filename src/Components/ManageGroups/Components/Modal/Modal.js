import React from 'react';
import {
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody,
} from 'mdb-react-ui-kit';
import Remove from "../Form/Remove"
import {useCountState} from '../../../../providers/CountProvider'
import FormAdd from "../Form/FormAdd";

const Modal = () => {
    const {stateModalUser, stateOperation} = useCountState()
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [idOperation, setIdOperation] = stateOperation
    return (
        <>
            <MDBModal staticBackdrop tabIndex='-1' show={toggleModalUser}>
                <MDBModalDialog size='lg' scrollable>
                    <MDBModalContent>
                        <MDBModalHeader>
                            <MDBModalTitle>
                                {
                                    idOperation === "manage_user" &&
                                    <span>مدیریت کاربران</span>
                                }
                                {
                                    idOperation === "group_remove" &&
                                    <span>حذف نظرسنجی</span>
                                }
                            </MDBModalTitle>
                        </MDBModalHeader>
                        <MDBModalBody>
                            {
                                idOperation === "manage_user" &&
                                <FormAdd/>
                            }
                            {
                                idOperation === "group_remove" &&
                                <Remove/>
                            }
                        </MDBModalBody>
                    </MDBModalContent>
                </MDBModalDialog>
            </MDBModal>
        </>
    );
}
export default Modal