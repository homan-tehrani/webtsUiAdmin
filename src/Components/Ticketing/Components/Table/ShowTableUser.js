import React from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"

const ShowTableUser = (props) => {
    const {stateOperation, stateModal, stateModalUser} = useCountState();
    const [idOperation, setIdOperation] = stateOperation;
    const navigate = useNavigate()
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const Operation = (id, data) => {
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
                                شماره
                            </th>
                            <th scope="col">
                                عنوان تیکت
                            </th>
                            <th scope="col">
                                ارسال کننده
                            </th>
                            <th scope="col">پاسخ دهنده</th>
                            <th scope="col">تاریخ</th>
                            <th scope="col">اولویت</th>
                            <th scope="col">خوانده نشده</th>
                            <th scope="col">اخرین پیام</th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data.length !== 0 ? (
                            props.data.map((item, index) => (
                                <tr className={"wrapper__tbody-body"} key={index}>
                                    <td>{item?.id}</td>
                                    <td>{item?.title}</td>
                                    <td>{item?.expert_id !== null && item?.expert_id?.username}</td>
                                    <td>{item?.sender_id !== null && item?.sender_id?.username}</td>
                                    <td>{item?.createdAt !== null && item?.createdAt?.date}</td>
                                    <td>{item?.priority}</td>
                                    <td>{item?.notSeenMessages}</td>
                                    <td>{item?.lastMessage !== null && item?.lastMessage?.message}</td>
                                    <td>
                                        <MDBBtn
                                            color='light'
                                            className={"ripple ripple-surface btn btn-light text-dark"}
                                            onClick={() => navigate(`/admin/group/ticket/chat/${item?.id}`)}
                                        >
                                            <MDBIcon far icon="eye"/>
                                            <span className={'text__btn-popconfirm'}>
                                            مشاهده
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