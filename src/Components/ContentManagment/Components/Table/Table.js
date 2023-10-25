import React from 'react';
import {MDBBtn, MDBTable, MDBTableBody, MDBTableHead, MDBIcon} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {Link, useNavigate} from "react-router-dom"
import {ApiContentnative} from "../../../Api/Api";
import axios from "axios";
import jwt from 'jwt-decode'
import {toast} from 'react-toastify';

const Table = (props) => {
    const token = localStorage.getItem('TOKEN')
    const userInfo = jwt(token);
    const native = useNavigate()
    const {
        stateModalContent,
        stateDataEdit,
        stateStatusPage,
        stateItemLiset,
        statelDataListContent,
        stateIdData
    } = useCountState();
    const [idData, setIdData] = stateIdData
    const [dataListContent, setDataListContent] = statelDataListContent
    const [statusPage, setStatusPage] = stateStatusPage;
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [itemLiset, setItemLiset] = stateItemLiset
    const [dataEdit, setDataEdit] = stateDataEdit

    const Operation = (type, data) => {
            setDataEdit({'id': data})
            var id = [data, props.portals]
            setItemLiset([type, id, "add"])
            setToggleModalContent(!toggleModalContent)
        }
    ;
    const Edit = (id) => {
        var config = {
            method: 'get',
            url: `${ApiContentnative}api/v1/content/admin/blocks/?contentId=${id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setIdData(id)
                setDataEdit(res.data.data.content)
                setStatusPage(['additional_content', 'edit'])
                if (res.data.data.content?.items.length === 0) {
                    native('/admin/content/content-management')
                } else {
                    native('/admin/content/content-management')
                }
            })
            .catch(function (error) {
                toast.error(error.response?.data?.message)
                console.log(error);
            });
    }

    return (
        <div className={"wrapper__table-operation"}>
            <div className={"d-flex justify-content-center  flex-column"}>
                <MDBTable striped>
                    <MDBTableHead className={"wrapper__thead"}>
                        <tr>
                            <th scope="col">
                                شناسه محتوا
                            </th>
                            <th scope="col">
                                عنوان محتوا
                            </th>
                            <th scope="col">
                                وضعیت
                            </th>
                            <th scope="col">
                                پورتال
                            </th>
                            <th scope="col">
                                ایجاد کننده
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {dataListContent.length !== 0 ? (
                            dataListContent.map((item, index) => (
                                <tr className={"wrapper__tbody-body"} key={index}>
                                    <td>{item.id}</td>
                                    <td>{item.title}</td>
                                    <td>
                                        <span
                                            className={`${item.status === "0" ? "Inactive__content" : "active__content"} status__content`}>
                                        </span>
                                        {item.status === "0" ? "غیرفعال" : "فعال"}
                                    </td>
                                    <td>
                                        <span>{item.portal.name}</span>

                                    </td>
                                    <td>
                                        <span>{item.creator?.username}</span>
                                    </td>

                                    <td>
                                        <Link onClick={() => props.cancelUpload()}
                                              className={"ripple ripple-surface btn btn-light text-dark"}
                                              to={`/admin/content/comment/${item.id}`}
                                        >
                                            <MDBIcon far icon="comments"/> مدیریت نظرات
                                        </Link>
                                        <MDBBtn disabled={userInfo.user_id !== item.creator.id ? 'disabled' : ''}
                                                color={'light'}
                                                onClick={() => Operation("TransferUnits", item.id)}>
                                            <MDBIcon fas
                                                     icon="exchange-alt"/>
                                            <span> </span>
                                            انتقال به واحد ها
                                        </MDBBtn>
                                        {
                                            item.UserPortalContent_id !== null &&
                                            item.isDone === true && item.isUsers === true &&
                                            <MDBBtn color={'light'}>
                                                <MDBIcon fas icon="check"/>
                                                <span> </span>
                                                انجام شده
                                            </MDBBtn>
                                        }
                                        {
                                            item.UserPortalContent_id !== null &&
                                            item.isDone === false && item.isUsers === true &&
                                            <MDBBtn color={'light'}
                                                    onClick={() => Operation("ContentApproval", item.UserPortalContent_id)}>
                                                <MDBIcon far icon="play-circle"/>
                                                <span> </span>
                                                تایید نمایش
                                            </MDBBtn>
                                        }
                                        {
                                            item.UserPortalContent_id !== null &&
                                            item.isDone === false && item.isUsers === false &&
                                            <MDBBtn color={'light'}
                                                    onClick={() => Operation("AcceopContent", item.UserPortalContent_id)}>
                                                <MDBIcon fas icon="folder-plus"/>
                                                <span> </span>
                                                دریافت
                                            </MDBBtn>
                                        }
                                        <Link className={"ripple ripple-surface btn btn-light text-dark"}
                                              to={`https://masafiranian.ir/content/${item.id}`}
                                              target="_blank"
                                        >
                                            <MDBIcon far icon="eye"/> مشاهده
                                        </Link>
                                        <MDBBtn
                                            color={"light"}
                                            onClick={() => Edit(item.id)}
                                        >
                                            <MDBIcon far icon="edit"/> ویرایش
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

export default Table;