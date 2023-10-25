import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "./Components/Table/ShowTableUser";
import Modal from "./Components/Modal/Modal"
import {useSearchParams, useNavigate} from "react-router-dom";
import {useCountState} from "../../providers/CountProvider";
import {ApiSurvey} from '../Api/Api'
import Sidebar from "../Sidebar/Sidebar";
import Loader from "../Temp/Loader/Loader";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump";
import {MDBBtn, MDBIcon} from "mdb-react-ui-kit";
import {toast} from "react-toastify";

const SurveyList = () => {
    document.title = 'افزودن نظرسنجی';
    const navigate = useNavigate();
    const token = localStorage.getItem('TOKEN')
    const [searchParams] = useSearchParams();
    const {
        statelDataListSurvey,
        statelLoaderStatus,
        stateModalUser,
        stateOperation,
        stateModalContent
    } = useCountState()
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [idOperation, setIdOperation] = stateOperation
    const [statusActive, setStatusActive] = useState(false)
    const [dataListSurvey, setDataListSurvey] = statelDataListSurvey
    const [showPage, setShowPage] = useState(searchParams.get("page"));
    const [page, setPage] = useState(1)
    const [lastId, setLastId] = useState(null)
    const [loadingPage, setLoadingPage] = useState(false)
    const Operation = (id, data) => {
        setToggleModalUser(!toggleModalUser);
        setIdOperation(id);
    };
    useEffect(() => {
        const pages = searchParams.get("page");
        setShowPage(pages)
    }, [searchParams])

    useEffect(() => {
        setToggleModalContent(false)
        setToggleModalUser(false)
        setDataListSurvey([])
        var config = {
            method: 'get',
            url: `${ApiSurvey}v1/survey/survey/surveies/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setDataListSurvey(res.data.data)
                setStatusActive(true)
                setLoaderStatus(true)
                if (res.data.data.length !== 0)
                    setLastId(res.data.data[res.data.data.length - 1].id)
            })
            .catch(function (error) {
                setDataListSurvey([])
                setStatusActive(true)
                setLoaderStatus(true)
                toast.error(error.response?.data?.message)
                if (error.response?.status === 403)
                    navigate('/Login')
            });
    }, [showPage]);

    useEffect(() => {
        fetchData(page)
    }, [page])
    useEffect(() => {
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [dataListSurvey])
    const fetchData = (page) => {
        if (lastId !== null) {
            var config = {
                method: 'get',
                url: `${ApiSurvey}v1/survey/survey/surveies/?lastId=${lastId}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setLoadingPage(true)
            axios(config)
                .then(function (res) {
                    setDataListSurvey([...dataListSurvey, ...res.data.data.comments])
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
        <>
            {loaderStatus ?
                <div className={"row wrapper_page wrapper__page_portal"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['مدیریت نظرسنجی', "/admin/portal/portal-management"]]}/>
                            <div className="tags-input-container d-flex justify-content-between ">
                                <div></div>
                                <MDBBtn outline onClick={() => Operation("survey_add", '')}>
                                    <MDBIcon fas icon="plus"/> افزودن نظرسنجی
                                </MDBBtn>
                            </div>
                            {
                                statusActive &&
                                <Table
                                    data={dataListSurvey}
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

export default SurveyList;



