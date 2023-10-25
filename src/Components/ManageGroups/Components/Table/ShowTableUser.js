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
                                نام گروه
                            </th>
                            <th scope="col">
                                نام مدیر
                            </th>
                            <th scope="col">
                                تاریخ ایجاد
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data !== null && props.data?.length !== 0 ? (
                            props.data.map((item, index) => (
                                <tr className={"wrapper__tbody-body"} key={index}>
                                    <td>{item?.name}</td>
                                    <td>{item?.groupUser?.user_id?.name}</td>
                                    <td>{item?.createdAt?.date}</td>
                                    <td>
                                        <MDBBtn
                                            color='light'
                                            className={"ripple ripple-surface btn btn-light text-dark"}
                                            onClick={() => navigate(`/admin/group/ticket/${item?.id}`)}
                                        >
                                            <MDBIcon fas icon="users-cog"/>
                                            <span className={'text__btn-popconfirm'}>
                                            مدیریت تیکت
                                            </span>
                                        </MDBBtn>
                                        <MDBBtn
                                            color='light'
                                            onClick={() => Operation('manage_user', item)}
                                        >
                                            <MDBIcon fas icon="users-cog"/>
                                            <span className={'text__btn-popconfirm'}>
                                            مدیریت کاربران
                                            </span>
                                        </MDBBtn>
                                        <MDBBtn color='light'
                                                onClick={() => Operation('group_remove', item)}
                                        >
                                            <MDBIcon fas icon="trash"/>
                                            <span className={'text__btn-popconfirm'}>
                                            حذف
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