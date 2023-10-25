import React from 'react';
import {
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody
} from 'mdb-react-ui-kit';
import Remove from "../Form/Remove"
import {useCountState} from '../../../../providers/CountProvider'
import FormOptions from "../Form/FormOptions";
import EditQuestion from "../Form/FormQuestions";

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
                                    idOperation === "manage_options" &&
                                    <span>مدیریت گزینه ها</span>
                                }
                                {
                                    idOperation === "edit_question" &&
                                    <span>ویرایش سوال</span>
                                }
                                {
                                    idOperation === "question_add" &&
                                    <span>ایجاد سوال</span>
                                }
                                {
                                    idOperation === "remove_question" &&
                                    <span>حذف سوال</span>
                                }
                            </MDBModalTitle>
                        </MDBModalHeader>
                        <MDBModalBody>
                            {
                                idOperation === "manage_options" &&
                                <FormOptions/>
                            }
                            {
                                idOperation === "edit_question" &&
                                <EditQuestion/>
                            }
                            {
                                idOperation === "question_add" &&
                                <EditQuestion/>
                            }
                            {
                                idOperation === "remove_question" &&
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