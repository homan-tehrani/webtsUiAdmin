import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "./Components/Table/ShowTableUser";
import Modal from "./Components/Modal/Modal"
import ItemFilter from "../Temp/Filter/ItemFilter";
import {useCountState} from "../../providers/CountProvider";
import {ApiContentnative} from '../Api/Api'
import Sidebar from "../Sidebar/Sidebar";
import Loader from "../Temp/Loader/Loader";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump";
import {useNavigate, useParams} from 'react-router-dom';
import {toast} from "react-toastify";

const ManageComment = () => {
    document.title = 'مدیریت نظرات';
    const navigate = useNavigate();
    let {id} = useParams();
    const {
        statelLoaderStatus,
        statelDataListComment,
        stateParamFilter,
        stateModalUser,
        stateModalContent
    } = useCountState()
    const [loadingPage, setLoadingPage] = useState(false)
    const [statusActive, setStatusActive] = useState(false)
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [paramFilter, setParamFilter] = stateParamFilter;
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [dataListComment, setDataListComment] = statelDataListComment;
    const token = localStorage.getItem('TOKEN')
    const optionFilter = [['status', 'وضعیت نظرات']]
    const [page, setPage] = useState(1)
    const [lastId, setLastId] = useState(null)

    useEffect(() => {
        setParamFilter({})
        setToggleModalContent(false)
        setToggleModalUser(false)
        var config = {
            method: 'get', url: `${ApiContentnative}api/v1/comment/admin/allComments/?content_id=${id}`, headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setDataListComment(res.data.data.comments)
                if (res.data.code !== 200) {
                    toast.error(res.data.message)
                }
                if (res.data.data.comments.length !== 0)
                    setLastId(res.data.data.comments[res.data.data.comments - 1].id)
                setLoaderStatus(true)
                setStatusActive(true)
            })
            .catch(function (error) {
                setDataListComment([])
                setLoaderStatus(true)
                setStatusActive(true)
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
    }, [dataListComment])
    const fetchData = (page) => {
        if (lastId !== null) {
            var config = {
                method: 'get',
                url: `${ApiContentnative}api/v1/comment/admin/allComments/?content_id=${id}&lastId=${lastId}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
            setLoadingPage(true)
            axios(config)
                .then(function (res) {
                    setDataListComment([...dataListComment, ...res.data.data.comments])
                    if (res.data.data.comments.length !== 0) {
                        setLastId(res.data.data.comments[res.data.data.comments - 1].id)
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
    return (<>
        {loaderStatus ? <div className={"row wrapper_page"}>
            <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                <Sidebar/>
            </div>
            <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                <div className={"part__content p-3"}>
                    <Breadcrumbs Breadcrumb={[['مدیریت نظرات', `/admin/content/comment/${id}`]]}/>
                    <div className="tags-input-container d-flex justify-content-between ">
                        <ItemFilter
                            type={"listCommed"}
                            listOption={{"status": [[0, 'درحال بررسی'], [1, 'تایید شده'], [2, 'رد شده']]}}
                            url={ApiContentnative + `api/v1/comment/admin/allComments/?content_id=${id}&`}
                            optionFilter={optionFilter}/>
                    </div>
                    {
                        statusActive &&
                        <Table
                            data={dataListComment}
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
        </div> : <Loader/>}
    </>);
}

export default ManageComment;



