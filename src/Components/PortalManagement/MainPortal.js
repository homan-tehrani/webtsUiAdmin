import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "./Components/Table/ShowTableUser";
import Modal from "./Components/Modal/Modal"
import ButtomAddRole from "./Components/Buttom/ButtomAddPortal";
import ItemFilter from "../Temp/Filter/ItemFilter";
import {useSearchParams, useNavigate} from "react-router-dom";
import {useCountState} from "../../providers/CountProvider";
import {ApiPortalnativ} from '../Api/Api'
import Sidebar from "../Sidebar/Sidebar";
import Loader from "../Temp/Loader/Loader";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump";
import {toast} from "react-toastify";
const Portalmanagment = () => {
    document.title = 'مدیریت پورتال';
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const {
        statelDataListPortal,
        statelLoaderStatus,
        stateParamFilter,
        stateModalUser,
        stateModalContent
    } = useCountState()
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [paramFilter, setParamFilter] = stateParamFilter;
    const [statusActive, setStatusActive] = useState(false)
    const [dataListPortal, setDataListPortal] = statelDataListPortal;
    const optionFilter = [['name', 'نام']]
    const [showPage, setShowPage] = useState(searchParams.get("page"));
    useEffect(() => {
        const page = searchParams.get("page");
        setShowPage(page)
    }, [searchParams])


    useEffect(() => {
        setToggleModalContent(false)
        setToggleModalUser(false)
        setDataListPortal([])
        setParamFilter({})
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiPortalnativ}api/v1/portal/admin/portals/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setDataListPortal(res.data.data)
                setStatusActive(true)
                setLoaderStatus(true)
            })
            .catch(function (error) {
                setDataListPortal([])
                setStatusActive(true)
                setLoaderStatus(true)
                toast.error(error.response?.data?.message)
                // if (error.response?.status === 403)
                //     navigate('/Login')
            });
    }, [showPage]);

    return (
        <>
            {loaderStatus ?
                <div className={"row wrapper_page wrapper__page_portal"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['مدیریت پورتال', "/admin/portal/portal-management"]]}/>
                            <div className="tags-input-container d-flex justify-content-between ">
                                <ItemFilter
                                    type={"listPortal"}
                                    url={ApiPortalnativ + "api/v1/portal/admin/portals/"}
                                    optionFilter={optionFilter}/>
                                <ButtomAddRole/>
                            </div>
                            {
                                statusActive &&
                                <Table
                                    data={dataListPortal}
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

export default Portalmanagment;



