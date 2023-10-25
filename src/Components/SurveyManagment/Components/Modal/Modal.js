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
import FormSurvay from "../Form/Survay";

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
                                    idOperation === "survey_add" &&
                                    <span>افزودن نظرسنجی</span>
                                }
                                {
                                    idOperation === "survey_edit" &&
                                    <span>ویرایش نظرسنجی</span>
                                }
                            </MDBModalTitle>
                        </MDBModalHeader>
                        <MDBModalBody>
                            {
                                idOperation === "survey_add" &&
                                <FormSurvay/>
                            }
                            {
                                idOperation === "survey_edit" &&
                                <FormSurvay/>
                            }
                        </MDBModalBody>
                    </MDBModalContent>
                </MDBModalDialog>
            </MDBModal>
        </>
    );
}
export default Modal