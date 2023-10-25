import React from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";

const ShowTableUser = (props) => {
    const {stateModalUser, stateItemLiset} = useCountState();
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [itemLiset, setItemLiset] = stateItemLiset
    const Operation = (id, status) => {
        setItemLiset([id, status])
        setToggleModalUser(!toggleModalUser);
    };
    return (
        <div className={"wrapper__table-operation"}>
            <div className={"d-flex justify-content-center  flex-column"}>
                <MDBTable striped>
                    <MDBTableHead className={"wrapper__thead"}>
                        <tr>
                            <th scope="col">
                                وضعیت
                            </th>
                            <th scope="col">
                                نظرات
                            </th>
                            <th scope="col">
                                نام کاربر
                            </th>
                            <th scope="col">
                                زمان ارسال
                            </th>

                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data &&
                        props.data !== "" &&
                        props.data.length !== 0 ?
                            props.data.map((item, index) => (
                                <tr className={"wrapper__tbody-body"} key={index}>
                                    <td className={`status__command status_${item.status === 0 ? 'pending' : ''}${item.status === 1 ? 'accept' : ''}${item.status === 2 ? 'reject' : ''}`}>
                                        <span>{item.status === 0 ? 'درحال بررسی' : item.status === 1 ? 'تایید شده' : 'رد شده'}</span>
                                    </td>
                                    <td>{item.comment}</td>
                                    <td>{item.name}</td>
                                    <td>{item.createdAt.date}</td>
                                    <td>
                                        <MDBBtn
                                            id={'accept'}
                                            color='light'
                                            onClick={() => Operation(item.id, 'show__accept')}
                                        >
                                            <MDBIcon far icon="check-circle"/> تایید کردن
                                        </MDBBtn>
                                        <MDBBtn
                                            id={'reject'}
                                            color='light'
                                            onClick={() => Operation(item.id, 'show__reject')}
                                        >
                                            <MDBIcon far icon="times-circle"/> رد کردن
                                        </MDBBtn>
                                    </td>
                                </tr>
                            ))
                            : (
                                <tr>
                                    <td>ایتیمی یافت نشد</td>
                                    <td>ایتیمی یافت نشد</td>
                                    <td>ایتیمی یافت نشد</td>
                                    <td>ایتیمی یافت نشد</td>
                                    <td>ایتیمی یافت نشد</td>
                                </tr>
                            )}
                    </MDBTableBody>
                </MDBTable>
            </div>
        </div>
    );
};

export default ShowTableUser;