import React from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"

const ShowTableUser = (props) => {
    const navigate = useNavigate()
    const {stateOperation, stateDataEdit, stateModalUser} = useCountState();
    const [idOperation, setIdOperation] = stateOperation;
    const [dataEdit, setDataEdit] = stateDataEdit
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const Operation = (id, data) => {
        setDataEdit(data)
        setToggleModalUser(!toggleModalUser);
        setIdOperation(id);
    };
    return (
        <div className={"wrapper__table-operation"}>
            <div className={"d-flex justify-content-center  flex-column"}>
                <MDBTable striped>
                    <MDBTableHead className={"wrapper__thead"}>
                        <tr>
                            <th scope="col">
                                عنوان
                            </th>
                            <th scope="col">
                                تعداد سوالات
                            </th>
                            <th scope="col">
                                تعداد شرکت کنندگان
                            </th>
                            <th scope="col">
                               زمان
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data.length !== 0 ? (
                            props.data.map((item, index) => (
                                <tr className={`wrapper__tbody-body ${item?.status ? '' : 'disabled'}`} key={index}>
                                    <td>{item?.title}</td>
                                    <td>{item?.questions}</td>
                                    <td>{item?.participants}</td>
                                    <td>{item?.timeDuration}</td>
                                    <td>
                                        <MDBBtn
                                            color='light'
                                            onClick={() => navigate(`/admin/survey/manage-questions/${item?.id}`)}
                                        >
                                            <MDBIcon fas icon="pencil-alt"/>
                                            <span className={'text__btn-popconfirm'}>
                                            مدیریت سوالات
                                            </span>
                                        </MDBBtn>
                                        <MDBBtn
                                            color='light'
                                            onClick={() => navigate(`/admin/survey/manage-User/${item?.id}`)}
                                        >
                                            <MDBIcon fas icon="pencil-alt"/>
                                            <span className={'text__btn-popconfirm'}>
                                            لیست کاربران
                                            </span>
                                        </MDBBtn>
                                        <MDBBtn
                                            color='light'
                                            onClick={() => Operation('survey_edit', item)}
                                        >
                                            <MDBIcon fas icon="pencil-alt"/>
                                            <span className={'text__btn-popconfirm'}>
                                            ویرایش
                                            </span>
                                        </MDBBtn>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                                <td></td>
                            </tr>
                        )}
                    </MDBTableBody>
                </MDBTable>
            </div>
        </div>
    );
};

export default ShowTableUser;