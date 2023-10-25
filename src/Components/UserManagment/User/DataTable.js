import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "./Table/ShowTableUser";
import Modal from "./Modal/Modal"
import ItemFilter from "../../Temp/Filter/ItemFilter";
import {useSearchParams, useNavigate} from "react-router-dom";
import {useCountState} from "../../../providers/CountProvider";
import {ApiNativeauth} from '../../Api/Api'
import Sidebar from "../../Sidebar/Sidebar";
import Loader from "../../Temp/Loader/Loader";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import {toast} from "react-toastify";

const ShowTable = () => {
    document.title = 'مدیریت کاربران';
    const navigate = useNavigate();
    const token = localStorage.getItem('TOKEN')
    const [searchParams] = useSearchParams();
    const {
        stateKey,
        statelLoaderStatus,
        stateListRoles,
        stateParamFilter,
        stateModalUser,
        stateModalContent,
        statelDataListUser
    } = useCountState();
    const [paramFilter, setParamFilter] = stateParamFilter;
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [listRoles, setListRoles] = stateListRoles;
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [dataListUser, setDataListUser] = statelDataListUser
    const [statusActive, setStatusActive] = useState(false);
    const [key, setKey] = stateKey;
    const optionFilter = [['username', 'نام'], ['email', 'ایمیل'], ['status', 'وضعیت'], ['role', 'سطح دسترسی']];
    const [listRolesFilter, setListRolesFilter] = useState([]);
    const [showPage, setShowPage] = useState(searchParams.get("page"));
    const [page, setPage] = useState(1);
    const [lastId, setLastId] = useState(null);
    const [loadingPage, setLoadingPage] = useState(false);
    useEffect(() => {
        const page = searchParams.get("page");
        setShowPage(page)
    }, [searchParams])


    useEffect(() => {
        setParamFilter({})
        setToggleModalContent(false)
        setToggleModalUser(false)
        setDataListUser([])
        var config = {
            method: 'get',
            url: `${ApiNativeauth}api/v1/user/admin/users/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setDataListUser(res.data.data.data)
                setLoaderStatus(true)
                setStatusActive(true)
                if (res.data.data.data.length !== 0)
                    setLastId(res.data.data.data[res.data.data.data.length - 1].id)
            })
            .catch(function (error) {
                setDataListUser([])
                setLoaderStatus(true)
                setStatusActive(true)
                toast.error(error.response?.data?.message)
                if (error.response?.status === 403)
                    navigate('/Login')
            });
        var config = {
            method: 'get',
            url: `${ApiNativeauth}api/v1/role/admin/listRoles/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setListRoles(res.data.data)
                var list = []
                for (var i = 0; i < res.data.data.length; i++) {
                    list.push([res.data.data[i].id, res.data.data[i].name])
                }
                setListRolesFilter(list)

            })
            .catch(function (error) {
                toast.error(error.response?.data?.message)
                console.log(error)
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
    }, [dataListUser])
    const fetchData = (page) => {
        if (lastId !== null) {
            var config = {
                method: 'get',
                url: `${ApiNativeauth}api/v1/user/admin/users/?lastId=${lastId}`,
                params: paramFilter,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setLoadingPage(true)
            axios(config)
                .then(function (res) {
                    setDataListUser([...dataListUser, ...res.data.data.data])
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
                            <Breadcrumbs Breadcrumb={[['مدیریت کاربران', "/admin/user/user-management"]]}/>
                            <div className="tags-input-container d-flex justify-content-between ">
                                {
                                    listRolesFilter?.length !== 0 &&

                                    <ItemFilter
                                        type={"listUser"}
                                        listOption={{"role": listRolesFilter}}
                                        url={ApiNativeauth + "api/v1/user/admin/users/"}
                                        optionFilter={optionFilter}/>
                                }
                            </div>
                            {
                                statusActive &&
                                <Table
                                    data={dataListUser}
                                    listRoles={listRoles}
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
};

export default ShowTable;