import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "./Components/Table/ShowTableUser";
import Modal from "./Components/Modal/Modal"
import {useCountState} from "../../providers/CountProvider";
import {ApiNativeTeacher} from '../Api/Api'
import Sidebar from "../Sidebar/Sidebar";
import Loader from "../Temp/Loader/Loader";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump";
import {MDBBtn, MDBIcon} from "mdb-react-ui-kit";
import {useParams, useNavigate} from 'react-router-dom';
import {toast} from "react-toastify";

const ListInvitations = () => {
    document.title = 'مدیریت جلسات';
    const navigate = useNavigate();
    const token = localStorage.getItem('TOKEN')
    let {id} = useParams();
    const {
        statelDataListInvitations,
        statelLoaderStatus,
        stateModalUser,
        stateOperation,
        stateParamFilter,
        stateModalContent
    } = useCountState()
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [paramFilter, setParamFilter] = stateParamFilter;
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [idOperation, setIdOperation] = stateOperation
    const [statusActive, setStatusActive] = useState(false)
    const [dataListInvitations, setDataListInvitations] = statelDataListInvitations
    const [page, setPage] = useState(1)
    const [lastId, setLastId] = useState(null)
    const [loadingPage, setLoadingPage] = useState(false)
    const Operation = (id, data) => {
        setToggleModalUser(!toggleModalUser);
        setIdOperation(id);
    };

    useEffect(() => {
        setParamFilter({})
        setToggleModalContent(false)
        setToggleModalUser(false)
        var config = {
            method: 'get',
            url: `${ApiNativeTeacher}api/v1/invitation/admin/invitations/?teacher_id=${id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setDataListInvitations(res.data.data)
                setStatusActive(true)
                setLoaderStatus(true)
                if (res.data.data.length !== 0)
                    setLastId(res.data.data[res.data.data.length - 1].id)
            })
            .catch(function (error) {
                setDataListInvitations([])
                setStatusActive(true)
                setLoaderStatus(true)
                toast.error(error.response?.data?.message)
                if (error.response?.status === 403)
                    navigate('/Login')
            });
    }, []);

    useEffect(() => {
        fetchData(page)
    }, [page])
    useEffect(() => {
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [dataListInvitations])
    const fetchData = (page) => {
        if (lastId !== null) {
            var config = {
                method: 'get',
                url: `${ApiNativeTeacher}api/v1/invitation/admin/invitations/?teacher_id=${id}&lastId=${lastId}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setLoadingPage(true)
            axios(config)
                .then(function (res) {
                    setDataListInvitations([...dataListInvitations, ...res.data.data])
                    if (res.data.data.length !== 0) {
                        setLastId(res.data.data[res.data.data.length - 1].id)
                    } else {
                        setLastId(null)
                    }
                    setLoadingPage(false)
                })
                .catch(function (error) {
                    setLoadingPage(false)
                    toast.error(error.response?.data?.message)
                    if (error.response?.status === 403)
                        navigate('/Login')
                });
        }
    }

    const onScroll = () => {
        const scrollTop = document.documentElement.scrollTop
        const scrollHeight = document.documentElement.scrollHeight
        const clientHeight = document.documentElement.clientHeight
        if (scrollTop + clientHeight >= scrollHeight) {
            setPage(page + 1)
        }
    }
    return (
        <>{loaderStatus ?
            <div className={"row wrapper_page wrapper__page_portal"}>
                <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                    <Sidebar/>
                </div>
                <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                    <div className={"part__content p-3"}>
                        <Breadcrumbs Breadcrumb={[['مدیریت جلسات', "#"]]}/>
                        <div className="tags-input-container d-flex justify-content-between ">
                            {/*<MDBBtn outline onClick={() => Operation("survey_add", '')}><MDBIcon fas*/}
                            {/*                                                                     icon="plus"/> افزودن*/}
                            {/*    نظرسنجی</MDBBtn>*/}
                        </div>
                        {
                            statusActive &&
                            <Table
                                data={dataListInvitations}
                            />
                        }
                        {
                            loadingPage &&
                            <div className={"loadingData"}>
                                <div className={"item__loading"}>درحال بارگذاری !...</div>
                            </div>
                        }
                        <Modal/>
                    </div>
                </div>
            </div>
            :
            <Loader/>
        }
        </>
    );
}

export default ListInvitations;



