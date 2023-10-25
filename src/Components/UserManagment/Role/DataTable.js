import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "./Table/ShowTableUser";
import ButtomAddRole from "./AddRole/ButtomAddRole";
import {useSearchParams, useNavigate} from "react-router-dom";
import ItemFilter from "../../Temp/Filter/ItemFilter";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import Modal from "./Modal/Modal";
import {ApiNativeauth} from '../../Api/Api'
import {useCountState} from "../../../providers/CountProvider";
import Sidebar from "../../Sidebar/Sidebar";
import Loader from "../../Temp/Loader/Loader";
import {toast} from 'react-toastify';

const ShowTable = () => {
    document.title = 'مدیریت نقش ها';
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const {
        statelDataListRole,
        statelLoaderStatus,
        stateParamFilter,
        stateModalUser,
        stateModalContent
    } = useCountState()
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [paramFilter, setParamFilter] = stateParamFilter;
    const [dataListRole, setDataListRole] = statelDataListRole;
    const [modules, setModules] = useState([])
    const [showPage, setShowPage] = useState(searchParams.get("page"));
    const optionFilter = [['name', 'نام']]
    const [statusActive, setStatusActive] = useState(false)
    const token = localStorage.getItem('TOKEN')
    const [page, setPage] = useState(1)
    const [lastId, setLastId] = useState(null)
    const [loadingPage, setLoadingPage] = useState(false)

    useEffect(() => {
        const page = searchParams.get("page");
        setShowPage(page)
    }, [searchParams])

    useEffect(() => {
        setParamFilter({})
        setToggleModalContent(false)
        setToggleModalUser(false)
        setDataListRole([])
        var config = {
            method: 'get',
            url: `${ApiNativeauth}api/v1/role/admin/roles/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setLoaderStatus(true)
                setDataListRole(res.data.data.data)
                setStatusActive(true)
                if (res.data.data.data.length !== 0)
                    setLastId(res.data.data.data[res.data.data.data.length - 1].id)
            })
            .catch(function (error) {
                setDataListRole([])
                setLoaderStatus(true)
                setStatusActive(true)
                toast.error(error.response?.data?.message)
                if (error.response?.status === 403)
                    navigate('/Login')
            });
        var config2 = {
            method: 'get',
            url: `${ApiNativeauth}api/v1/module/admin/modules/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config2)
            .then(function (res) {
                setModules(res.data.data)
            })
            .catch(function (error) {
                toast.error(error.response?.data?.message)
                if (error.response?.status === 403)
                    navigate('/Login')
            });
        setLoaderStatus(false)
    }, [showPage]);

    useEffect(() => {
        fetchData(page)
    }, [page])
    useEffect(() => {
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [dataListRole])
    const fetchData = (page) => {
        if (lastId !== null) {
            var config = {
                method: 'get',
                url: `${ApiNativeauth}api/v1/role/admin/roles/?lastId=${lastId}`,
                params: paramFilter,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setLoadingPage(true)
            axios(config)
                .then(function (res) {
                    setDataListRole([...dataListRole, ...res.data?.data?.comments])
                    if (res.data.data.data.length !== 0) {
                        setLastId(res.data.data.data[res.data.data.data.length - 1].id)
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
                <div className={"row wrapper_page"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['مدیریت نقش ها', "/admin/user/role/?page=1"]]}/>
                            <div className="tags-input-container d-flex justify-content-between ">
                                <ItemFilter type={"listRole"}
                                            url={ApiNativeauth + "api/v1/role/admin/roles/"}
                                            optionFilter={optionFilter}/>
                                <ButtomAddRole modules={modules}/>
                            </div>
                            {statusActive &&
                                <Table
                                    data={dataListRole}/>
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
};
export default ShowTable;