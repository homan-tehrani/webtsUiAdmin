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
                                نام
                            </th>
                            <th scope="col">
                                شماره همراه
                            </th>
                            <th scope="col">
                                شهر
                            </th>
                            <th scope="col">
                                استان
                            </th>
                            <th scope="col">
                                تاریخ برگذاری
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {console.log(props)}
                        {props.data.length !== 0 ? (
                            props.data.map((item, index) => (
                                <tr className={"wrapper__tbody-body"} key={index}>
                                    <td>{item.name}</td>
                                    <td>{item.placeName}</td>
                                    <td>{item.mobile}</td>
                                    <td>{item.city_id}
                                    </td>
                                    <td>{item.exactDate !== 'None' ?
                                        <div
                                            className={"value__invitation"}>{item.exactDate}</div>
                                        :
                                        <>
                                            {item.fromDate &&
                                                <div
                                                    className={"dateExect value__invitation d-flex align-items-center  justify-content-center"}>
                                                    <div className={"FromExect"}>
                                                        <div className={'dateExect'}>
                                                            <MDBIcon far icon="calendar-alt"/>
                                                            {item.fromDate?.split(' ')[0]}
                                                        </div>
                                                        <div className={'timeExect'}>
                                                            <MDBIcon far icon="clock"/>
                                                            {item.fromDate?.split(' ')[1]}
                                                        </div>
                                                    </div>
                                                    <span className={'m-2'}>تا</span>
                                                    <div className={"FromExect"}>
                                                        <div className={'dateExect'}>
                                                            <MDBIcon far icon="calendar-alt"/>
                                                            {item.toDate?.split(' ')[0]}
                                                        </div>
                                                        <div className={'timeExect'}>
                                                            <MDBIcon far icon="clock"/>
                                                            {item.toDate?.split(' ')[1]}
                                                        </div>
                                                    </div>
                                                </div>
                                            }
                                        </>
                                    }</td>
                                    <td>
                                        <MDBBtn
                                            color='light'
                                            onClick={() => Operation('show_invitation', item)}
                                        >
                                            <MDBIcon fas icon="pencil-alt"/>
                                            <span className={'text__btn-popconfirm'}>
                                            جزئیات بیشتر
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