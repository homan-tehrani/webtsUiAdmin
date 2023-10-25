import React, {useEffect} from 'react';
import {MDBBtn, MDBTable, MDBTableBody, MDBTableHead,MDBIcon} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {useLocation} from "react-router-dom";

const ShowTableUser = (props) => {
    const location = useLocation()
    const {stateOperation, stateModalUser, stateSingleDataUser} = useCountState();
    const [idOperation, setIdOperation] = stateOperation;
    const [singleDataUser, setSingleDataUser] = stateSingleDataUser;
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    useEffect(() => {
        setSingleDataUser([])
    }, [location])
    const Operation = (id, data) => {
        setSingleDataUser(data)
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
                                نام
                            </th>
                            <th scope="col">
                                نام کاربری
                            </th>
                            <th scope="col">
                                ایمیل
                            </th>
                            <th scope="col">
                                شماره تماس
                            </th>
                            <th scope="col">
                                وضعیت
                            </th>
                            <th scope="col">
                                سطح دسترسی
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props?.data?.length !== 0 ? (
                            props?.data?.map((item, index) => (
                                <tr className={"wrapper__tbody-body"} key={index}>
                                    <td>{item?.name}</td>
                                    <td>{item?.username}</td>
                                    <td>{item?.email}</td>
                                    <td>{item?.phoneNumber}</td>
                                    <td>
                                        <span
                                            className={`${item?.status === 0 ? "Inactive__content" : "active__content"} status__content`}>
                                        </span>
                                        {item?.status === 0 ? "غیرفعال" : "فعال"}
                                    </td>
                                    <td className={"list__role"}>
                                        {
                                            item?.role !== null &&
                                            item?.role?.map((port, index) =>
                                                <span key={index}>{port}</span>
                                            )}
                                    </td>
                                    <td>
                                        <MDBBtn
                                            className='text-dark' color='light'
                                            onClick={() => Operation("user_edit", item)}
                                        >
                                            <MDBIcon fas icon="eye"/> مشاهده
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