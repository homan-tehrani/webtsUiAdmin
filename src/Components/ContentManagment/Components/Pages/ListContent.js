import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "../Table/Table";
import Modal from "../Modal/Modal"
import ItemFilter from "../../../Temp/Filter/ItemFilter";
import {useSearchParams, useNavigate} from "react-router-dom";
import {useCountState} from "../../../../providers/CountProvider";
import {ApiContentnative} from '../../../Api/Api'
import Sidebar from "../../../Sidebar/Sidebar";
import Loader from "../../../Temp/Loader/Loader";
import {MDBIcon, MDBRow, MDBBtn} from "mdb-react-ui-kit";
import Breadcrumbs from "../../../Temp/Breadcrump/Breadcrump";
import {toast} from "react-toastify";

const ListContent = () => {
    document.title = 'لیست محتوا';
    const navigate = useNavigate();
    const token = localStorage.getItem('TOKEN')
    const [searchParams] = useSearchParams();
    const {
        stateData,
        statelLoaderStatus,
        stateDataEdit,
        stateStatusPage,
        stateParamFilter,
        stateModalUser,
        statelDataListContent,
        stateModalContent
    } = useCountState()
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [paramFilter, setParamFilter] = stateParamFilter;
    const [dataListContent, setDataListContent] = statelDataListContent
    const [listContent, setListContent] = useState([])
    const [statusActive, setStatusActive] = useState(false)
    const optionFilter = [['title', 'عنوان'], ['creator', 'ایجاد کننده'], ['status', 'وضعیت'], ['portalId', 'پورتال']]
    const [showPage, setShowPage] = useState(searchParams.get("page"));
    const [portals, setPortals] = useState([])
    const [usersAuthor, setUsersAuthor] = useState([])
    const [dataEdit, setDataEdit] = stateDataEdit
    const [statusPage, setStatusPage] = stateStatusPage;
    const [page, setPage] = useState(1)
    const [lastId, setLastId] = useState(null)
    const [loadingPage, setLoadingPage] = useState(false)
    const GotoCerateContent = () => {
        setDataEdit([])
        setStatusPage(["content_category", 'add'])
        navigate("/admin/content/content-category");
    }
    useEffect(() => {
        const page = searchParams.get("page");
        setShowPage(page)
    }, [searchParams])

    useEffect(() => {
        var config = {
            method: 'get',
            url: `${ApiContentnative}api/v1/portal/admin/portals/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        axios(config)
            .then(function (res) {
                var lists = []
                for (var i = 0; i < res.data.data?.length; i++) {
                    lists.push([res.data?.data[i]?.id, res.data?.data[i]?.name])
                }
                setPortals(lists);
            })
            .catch(function (error) {
                if (error.response?.status === 403)
                    navigate('/Login')
            });
        var config2 = {
            method: 'get',
            url: `${ApiContentnative}api/v1/content/contentCreator/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        };
        axios(config2)
            .then(function (res) {
                var lists = []
                for (var i = 0; i < res.data.data?.length; i++) {
                    lists.push([res.data?.data[i]?.id, res.data?.data[i]?.username])
                }
                setUsersAuthor(lists);
            })
            .catch(function (error) {
                if (error.response?.status === 403)
                    navigate('/Login')
            });
    }, [])


    useEffect(() => {
        setToggleModalContent(false)
        setToggleModalUser(false)
        setParamFilter({})
        var config = {
            method: 'get',
            url: `${ApiContentnative}api/v1/content/admin/contents/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setStatusActive(false)
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setLoaderStatus(true)
                setDataListContent(res.data.data?.data)
                setStatusActive(true)
                if (res.data.data.data.length !== 0)
                    setLastId(res.data.data.data[res.data.data.data.length - 1].id)
            })
            .catch(function (error) {
                setDataListContent([])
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
    }, [dataListContent])
    const fetchData = (page) => {
        if (lastId !== null) {
            var config = {
                method: 'get',
                url: `${ApiContentnative}api/v1/content/admin/contents/?lastId=${lastId}`,
                params: paramFilter,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setLoadingPage(true)
            axios(config)
                .then(function (res) {
                    setDataListContent([...dataListContent, ...res.data.data?.data])

                    if (res.data.data?.data?.length !== 0) {
                        if (res.data.data.data.length !== 0)
                            setLastId(res.data.data.data[res.data.data.data.length - 1].id)
                    } else {
                        setLastId(null)
                    }
                    setLoadingPage(false)
                })
                .catch(function (error) {
                    setLoadingPage(false)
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
                <MDBRow className={"wrapper_page"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['لیست محتوا', "/admin/content/list-content"]]}/>
                            <div className="tags-input-container d-flex justify-content-between ">
                                <ItemFilter
                                    type={"listContent"}
                                    listOption={{"portalId": portals, "creator": usersAuthor}}
                                    url={ApiContentnative + "api/v1/content/admin/contents/"}
                                    link={'/admin/content/list-content'}
                                    optionFilter={optionFilter}/>
                                <MDBBtn onClick={() => GotoCerateContent()}
                                        className="ripple ripple-surface btn btn-success me-1">
                                    <MDBIcon fas icon="plus"/><span> </span>
                                    ایجاد محتوا
                                </MDBBtn>
                            </div>
                            {
                                statusActive &&
                                <Table
                                    url={"/admin/content/list-content"}
                                    data={dataListContent}
                                    portals={portals}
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
                </MDBRow>
                :
                <Loader/>
            }

        </>
    );
};

export default ListContent;