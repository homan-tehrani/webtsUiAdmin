import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "./Components/Table/Table";
import Modal from "./Components/Modal/Modal"
import {useSearchParams} from "react-router-dom";
import {useCountState} from "../../providers/CountProvider";
import {ApiSurvey} from '../Api/Api'
import Sidebar from "../Sidebar/Sidebar";
import Loader from "../Temp/Loader/Loader";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump";
import {MDBBtn, MDBIcon} from "mdb-react-ui-kit";
import {useParams,useNavigate} from 'react-router-dom';
import {toast} from "react-toastify";
const ManageQuestions = () => {
    document.title = 'مدیریت سوالات';
    const navigate = useNavigate();
    let {id} = useParams();
    const [searchParams] = useSearchParams();
    const {
        statelDataListQuestions,
        statelLoaderStatus,
        stateModalUser,
        stateOperation,
        stateParamFilter,
        stateModalContent,
    } = useCountState()
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [paramFilter, setParamFilter] = stateParamFilter;
    const [statusActive, setStatusActive] = useState(false)
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [idOperation, setIdOperation] = stateOperation
    const [dataListQuestions, setDataListQuestions] = statelDataListQuestions
    const [showPage, setShowPage] = useState(searchParams.get("page"));
    const Operation = (id, data) => {
        setToggleModalUser(!toggleModalUser);
        setIdOperation(id);
    };
    useEffect(() => {
        const page = searchParams.get("page");
        setShowPage(page)
    }, [searchParams])

    useEffect(() => {
        setToggleModalContent(false)
        setToggleModalUser(false)
        setDataListQuestions([])
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiSurvey}v1/survey/question/questionsAdmin/?servey_id=${id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setDataListQuestions(res.data.data)
                setLoaderStatus(true)
                setStatusActive(true)
            })
            .catch(function (error) {
                setDataListQuestions([])
                setLoaderStatus(true)
                setStatusActive(true)
                toast.error(error.response?.data?.message)
                if (error.response?.status === 403)
                    navigate('/Login')
            });
    }, [showPage]);

    const [items, setItems] = useState([])
    const [hasMore, setHasMore] = useState(true)
    const [page, setPage] = useState(1)

    useEffect(() => {
        fetchData(page)
    }, [page])
    const fetchData = (page) => {
        const newItems = []

        for (let i = 0; i < 100; i++) {
            newItems.push(i)
        }

        if (page === 100) {
            setHasMore(false)
        }

        setItems([...items, ...newItems])
    }

    const onScroll = () => {
        const scrollTop = document.documentElement.scrollTop
        const scrollHeight = document.documentElement.scrollHeight
        const clientHeight = document.documentElement.clientHeight
        if (scrollTop + clientHeight >= scrollHeight) {
            setPage(page + 1)
        }
    }

    useEffect(() => {
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [items])
    return (
        <>
            {loaderStatus ?
                <div className={"row wrapper_page wrapper__page_portal"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['مدیریت سوالات', "/admin/portal/portal-management"]]}/>
                            <div className="tags-input-container d-flex justify-content-between ">
                                <div></div>
                                <MDBBtn outline onClick={() => Operation("question_add", '')}>
                                    <MDBIcon fas icon="plus"/> افزودن سوال
                                </MDBBtn>
                            </div>
                            {
                                statusActive &&
                                <Table
                                    data={dataListQuestions}
                                />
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

export default ManageQuestions;