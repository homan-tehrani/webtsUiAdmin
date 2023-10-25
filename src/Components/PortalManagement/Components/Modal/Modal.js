import React from 'react';
import {
    MDBModal,
    MDBModalDialog,
    MDBModalContent,
    MDBModalHeader,
    MDBModalTitle,
    MDBModalBody,
} from 'mdb-react-ui-kit';
import FormPortal from "../Form/FormPortal"
import FormUser from "../Form/FormUser"
import {useCountState} from '../../../../providers/CountProvider'
import FormNode from "../Form/FormNode";
import FormCategory from "../Form/FormCategory";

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
                                {
                                    idOperation === "portal_edit" &&
                                    <span>ویرایش پورتال</span>
                                }
                                {
                                    idOperation === "node_edit" &&
                                    <span>مدیریت گره</span>
                                }
                                {
                                    idOperation === "category_edit" &&
                                    <span>مدیریت دسته بندی</span>
                                }
                            </MDBModalTitle>
                        </MDBModalHeader>
                        <MDBModalBody>
                            {
                                idOperation === "user_edit" &&
                                <FormUser/>
                            }
                            {
                                idOperation === "portal_edit" &&
                                <FormPortal/>
                            }
                            {
                                idOperation === "node_edit" &&
                                <FormNode/>
                            }
                            {
                                idOperation === "category_edit" &&
                                <FormCategory/>
                            }
                        </MDBModalBody>
                    </MDBModalContent>

                </MDBModalDialog>
            </MDBModal>
        </>
    );
}
export default Modal