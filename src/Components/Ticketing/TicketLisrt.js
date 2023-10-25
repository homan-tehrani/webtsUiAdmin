import React, {useEffect, useState} from "react";
import axios from "axios";
import Table from "./Components/Table/ShowTableUser";
import Modal from "./Components/Modal/Modal"
import ItemFilter from "../Temp/Filter/ItemFilter";
import {useParams,useNavigate} from 'react-router-dom';
import {useCountState} from "../../providers/CountProvider";
import {ApiNativeTicket} from '../Api/Api'
import Sidebar from "../Sidebar/Sidebar";
import Loader from "../Temp/Loader/Loader";
import Breadcrumbs from "../Temp/Breadcrump/Breadcrump";
import {MDBBtn} from "mdb-react-ui-kit";
import {toast} from "react-toastify";

const TicketLisrt = () => {
    document.title = 'مدیریت تیکت';
    const navigate = useNavigate();
    let {id} = useParams();
    const {
        statelDataListTicket,
        stateKey,
        statelLoaderStatus,
        stateParamFilter,
        stateModalUser,
        stateModalContent
    } = useCountState()
    const [paramFilter, setParamFilter] = stateParamFilter;
    const [toggleModalUser, setToggleModalUser] = stateModalUser
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [dataListTicket, setDataListTicket] = statelDataListTicket
    const [statusActive, setStatusActive] = useState(false)
    const [key, setKey] = stateKey

    const optionFilter = [['status', 'وضعیت تیکت']]


    useEffect(() => {
        setParamFilter({})
        setToggleModalContent(false)
        setToggleModalUser(false)
        const token = localStorage.getItem('TOKEN')
        var config = {
            method: 'get',
            url: `${ApiNativeTicket}api/ticket/admin/adminTickets/?group_id=${id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        setLoaderStatus(false)
        axios(config)
            .then(function (res) {
                setDataListTicket(res.data.data)
                setStatusActive(true)
                setLoaderStatus(true)
            })
            .catch(function (error) {
                setDataListTicket([])
                setLoaderStatus(true)
                setStatusActive(true)
                toast.error(error.response?.data?.message)
                if (error.response?.status === 403)
                    navigate('/Login')
            });
    }, []);

    return (
        <>
            {loaderStatus ?
                <div className={"row wrapper_page"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['مدیریت تیکت', "/admin/ticket"]]}/>
                            <div className="tags-input-container d-flex justify-content-between ">
                                <ItemFilter
                                    type={"listTicket"}
                                    url={`${ApiNativeTicket}api/ticket/admin/adminTickets/?group_id=${id}`}
                                    listOption={{"status": [[1, 'تیکت های خوانده نشده'], [2, 'تیکت های خوانده شده'], [3, 'تیکت های بسته شده']]}}
                                    optionFilter={optionFilter}/>
                            </div>
                            {statusActive &&
                                <Table
                                    data={dataListTicket}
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

export default TicketLisrt;



