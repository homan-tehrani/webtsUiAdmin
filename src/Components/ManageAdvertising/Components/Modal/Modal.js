import React from 'react';
import {
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody
} from 'mdb-react-ui-kit';
import FormUser from "../Form/FormUser"
import Remove from "../Form/Remove"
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
                                    idOperation === "advertising_add" &&
                                    <span>اطلاعات تبلیغ</span>
                                }
                                {
                                    idOperation === "advert_remove" &&
                                    <span>غیرفعال کردن تبلیغ</span>
                                }
                            </MDBModalTitle>
                        </MDBModalHeader>
                        <MDBModalBody>
                            {
                                idOperation === "advertising_add" &&
                                <FormUser/>
                            }
                            {
                                idOperation === "advert_remove" &&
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