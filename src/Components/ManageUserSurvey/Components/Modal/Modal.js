import React from 'react';
import {
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody,
} from 'mdb-react-ui-kit';
import Remove from "../Form/UserSurvey"
import {useCountState} from '../../../../providers/CountProvider'

const Modal = () => {
    const {stateModalUser, stateOperation} = useCountState()
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [idOperation, setIdOperation] = stateOperation
    return (
        <>
            <MDBModal className={"wrpper__modal-survay"} staticBackdrop tabIndex='-1' show={toggleModalUser}>
                <MDBModalDialog scrollable>
                    <MDBModalContent>
                        <MDBModalHeader>
                            <MDBModalTitle>
                                {idOperation === "survey_user" &&
                                    <span>لیست پاسخ ها</span>
                                }
                            </MDBModalTitle>
                        </MDBModalHeader>
                        <MDBModalBody>
                            {idOperation === "survey_user" &&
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