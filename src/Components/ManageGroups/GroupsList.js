import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "./Components/Table/ShowTableUser";
import Modal from "./Components/Modal/Modal"
import {useCountState} from "../../providers/CountProvider";
import {ApiNativeTicket} from '../Api/Api'
import Sidebar from "../Sidebar/Sidebar";
import Loader from "../Temp/Loader/Loader";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump";
import {MDBBtn, MDBIcon} from "mdb-react-ui-kit";
import AddGroup from './Components/Form/AddGroup'
import {useNavigate} from 'react-router-dom';
import {toast} from "react-toastify";
const GroupsList = () => {
    document.title = 'مدیریت تیکتینگ';
    const navigate = useNavigate();
    const token = localStorage.getItem('TOKEN')
    const {
        statelDataListGroup,
        statelLoaderStatus,
        stateModalUser,
        stateOperation,
        stateParamFilter,
        stateModalContent
    } = useCountState()
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [paramFilter, setParamFilter] = stateParamFilter;
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [idOperation, setIdOperation] = stateOperation
    const [statusActive, setStatusActive] = useState(false)
    const [dataListGroup, setDataListGroup] = statelDataListGroup
    const Operation = (id, data) => {
        setToggleModalUser(!toggleModalUser);
        setIdOperation(id);
    };

    useEffect(() => {
        setToggleModalContent(false)
        setToggleModalUser(false)
        setParamFilter({})
        var config = {
            method: 'get',
            url: `${ApiNativeTicket}api/group/admin/groups/`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setDataListGroup(res.data.data)
                setStatusActive(true)
                setLoaderStatus(true)
            })
            .catch(function (error) {
                setDataListGroup([])
                setStatusActive(true)
                setLoaderStatus(true)
                toast.error(error.response?.data?.message)
                if (error.response?.status === 403)
                    navigate('/Login')
            });
    }, []);

    return (
        <>
            {loaderStatus ?
                <div className={"row wrapper_page wrapper__page_portal"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['مدیریت تیکتینگ', "/admin/portal/portal-management"]]}/>
                            <div className="tags-input-container d-flex justify-content-between ">
                                <div></div>
                                <AddGroup/>
                            </div>
                            {statusActive &&
                                <Table
                                    data={dataListGroup}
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

export default GroupsList;



