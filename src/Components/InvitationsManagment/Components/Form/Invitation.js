import React, {useEffect, useMemo, useRef, useState} from "react";
import {DatePicker} from "zaman";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {MDBBtn, MDBIcon, MDBInput, MDBTextArea} from "mdb-react-ui-kit";
import {ApiNativeTeacher} from "../../../Api/Api";
import axios from "axios";
import {toast} from "react-toastify";
import LoadingItem from '../../../../Assets/image/loader.gif'

const Invitation = () => {
    const token = localStorage.getItem('TOKEN')
    const navigate = useNavigate()
    const {stateModalUser, stateDataEdit} = useCountState();
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [dataEdit, setDataEdit] = stateDataEdit
    const [showInvitation, setShowInvitation] = useState([]);
    const [loaderStatus, setLoaderStatus] = useState(false);
    const toggleShow = () => {
        setShowInvitation([])
        setLoaderStatus(false)
        setToggleModalUser(false)
    }
    useEffect(() => {
        if (toggleModalUser) {
            var config = {
                method: 'get',
                url: `${ApiNativeTeacher}api/v1/invitation/admin/invitation/?invitation_id=${dataEdit.id}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setLoaderStatus(false)
            axios(config)
                .then(function (res) {
                    setShowInvitation(res.data.data)
                    setLoaderStatus(true)
                })
                .catch(function (error) {
                    setLoaderStatus(true)
                    console.log(error);
                });
        }
    }, [toggleModalUser]);
    return (
        <div className={'show__data-modal show__form_survay-remove'}>
            <div className={"wrapper__body-modal"}>
                {
                    loaderStatus ?
                        <div className={"wrapper__list_invitation"}>
                            <div className={"part__item-invitation"}>
                                <h5>دریافت اطلاعات درخواست کننده</h5>
                                <div className={'row'}>
                                    {showInvitation.city_id !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>استان:</div>
                                            <div className={"value__invitation"}>{showInvitation.city_id}</div>
                                        </div>
                                    }
                                    {showInvitation.placeName !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>شهر:</div>
                                            <div className={"value__invitation"}>{showInvitation.placeName}</div>
                                        </div>
                                    }
                                    {showInvitation.email !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>ایمیل مجموعه:</div>
                                            <div className={"value__invitation"}>{showInvitation.email}</div>
                                        </div>
                                    }
                                    {showInvitation.site !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>سایت مجموعه:</div>
                                            <div className={"value__invitation"}>{showInvitation.site}</div>
                                        </div>
                                    }
                                    {
                                        showInvitation.requesterColleciton !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>مجموعه درخواست کننده:</div>
                                            <div
                                                className={"value__invitation"}>{showInvitation.requesterColleciton}</div>
                                        </div>
                                    }
                                    {showInvitation.phone !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>شماره تماس مجموعه:</div>
                                            <div className={"value__invitation"}>{showInvitation.userPhone}</div>
                                        </div>
                                    }
                                    {showInvitation.account !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>ادرس صفحه مجازی:</div>
                                            <div className={"value__invitation"}>{showInvitation.account}</div>
                                        </div>
                                    }
                                </div>
                            </div>
                            <div className={"part__item-invitation"}>
                                <h5>مشخصات محل برگزاری</h5>
                                <div className={'row'}>
                                    {showInvitation.placeName !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>نام محل برگزاری همایش:</div>
                                            <div className={"value__invitation"}>{showInvitation.placeName}</div>
                                        </div>
                                    }
                                    {showInvitation.Capacity !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>ظرفیت دقیق محل پیشنهادی:</div>
                                            <div className={"value__invitation"}>{showInvitation.Capacity}</div>
                                        </div>
                                    }
                                    {showInvitation.address !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>نشانی محل برگزاری:</div>
                                            <div className={"value__invitation"}>{showInvitation.address}</div>
                                        </div>
                                    }
                                </div>
                            </div>
                            <div className={"part__item-invitation"}>
                                <h5>مشخصات نماینده</h5>
                                <div className={'row'}>
                                    {showInvitation.name !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>نام و نام خانوادگی:</div>
                                            <div className={"value__invitation"}>{showInvitation.name}</div>
                                        </div>
                                    }
                                    {showInvitation.mobile !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>شماره تلفن همراه:</div>
                                            <div className={"value__invitation"}>{showInvitation.mobile}</div>
                                        </div>
                                    }
                                    {showInvitation.userPhone !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>شماره تلفن ثابت:</div>
                                            <div className={"value__invitation"}>{showInvitation.Phone}</div>
                                        </div>
                                    }
                                </div>
                            </div>
                            <div className={"part__item-invitation"}>
                                <h5>مشخصات برنامه درخواستی</h5>
                                <div className={'row'}>
                                    {showInvitation.title1 !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>موضوع اول:</div>
                                            <div className={"value__invitation"}>{showInvitation.title1}</div>
                                        </div>
                                    }
                                    {showInvitation.title2 !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>موضوع دوم:</div>
                                            <div className={"value__invitation"}>{showInvitation.title2}</div>
                                        </div>
                                    }
                                    <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                        <div className={"lable__invitation"}>تاریخ پیشنهادی:</div>
                                        {showInvitation.exactDate !== 'None' ?
                                            <div
                                                className={"value__invitation"}>{showInvitation.exactDate}</div>
                                            :
                                            <>
                                                {showInvitation.fromDate &&
                                                    <div
                                                        className={"dateExect value__invitation d-flex align-items-center"}>
                                                        <div className={"FromExect"}>
                                                            <div className={'dateExect'}>
                                                                <MDBIcon far icon="calendar-alt"/>
                                                                {showInvitation.fromDate?.split(' ')[0]}
                                                            </div>
                                                            <div className={'timeExect'}>
                                                                <MDBIcon far icon="clock"/>
                                                                {showInvitation.fromDate?.split(' ')[1]}
                                                            </div>
                                                        </div>
                                                        <span className={'m-2'}>تا</span>
                                                        <div className={"FromExect"}>
                                                            <div className={'dateExect'}>
                                                                <MDBIcon far icon="calendar-alt"/>
                                                                {showInvitation.toDate?.split(' ')[0]}
                                                            </div>
                                                            <div className={'timeExect'}>
                                                                <MDBIcon far icon="clock"/>
                                                                {showInvitation.toDate?.split(' ')[1]}
                                                            </div>
                                                        </div>
                                                    </div>
                                                }
                                            </>
                                        }

                                    </div>
                                    <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                        <div className={"lable__invitation"}>طیف شرکت کننده:</div>
                                        <div className={"value__invitation"}>QQQQQQQQ</div>
                                    </div>
                                    {showInvitation.userCount !== null &&
                                        <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                            <div className={"lable__invitation"}>تعداد تقریبی شرکت کنندگان:</div>
                                            <div className={"value__invitation"}>{showInvitation.userCount}</div>
                                        </div>
                                    }
                                    <div className={"col-md-12 col-sm-12 col-lg-4 col-xl-4"}>
                                        <div className={"lable__invitation"}>آیا قبلا استاد در مجموعه شما سخنرانی
                                            داشته؟
                                        </div>
                                        <div
                                            className={"value__invitation"}>{showInvitation.isBeforeUse ? 'بله' : 'خیر'}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        :
                        <div className={"wrapper__loading_item"}>
                            <img src={LoadingItem} alt="Loading..."/>
                        </div>
                }
            </div>
            <div className={"modal-footer d-flex "}>
                <MDBBtn id={'close'} color='secondary' onClick={() => toggleShow()}>خروج</MDBBtn>
            </div>

        </div>);
}

export default Invitation;