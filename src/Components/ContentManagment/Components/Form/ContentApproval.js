import React, {useState} from 'react';
import {MDBBtn} from "mdb-react-ui-kit";
import {ApiPortalnativ} from "../../../Api/Api";
import {useCountState} from "../../../../providers/CountProvider";
import {toast} from "react-toastify";
import axios from "axios";

const ContentApproval = ({idContent}) => {
    const token = localStorage.getItem('TOKEN')
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([])
    const {stateItemLiset, stateModalContent} = useCountState();
    const [itemLiset, setItemLiset] = stateItemLiset
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const toggleShow = () => {
        setToggleModalContent(false)
    }
    const handleClick = () => {

        var dataJson = new FormData();
        dataJson.append('status', true);
        dataJson.append('userPortalContent_id', itemLiset[1][0]);
        var config = {
            method: 'put',
            url: `${ApiPortalnativ}api/v1/portal/admin/statusUserPortalContent/`,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            data: dataJson
        }
        setStatusLoaderinPage([true])
        axios(config)
            .then(function (res) {

                setStatusLoaderinPage([false])
                if (res.data.code === 200) {
                    toast.success("انجام شد")
                    setToggleModalContent(false)
                }
            })
            .catch(function (error) {
                setStatusLoaderinPage([false])
                toast.error(error.response.data.message)
            });
    }
    return (
        <div className={"wrapper__list-success"}>
            <div className={"wrapper__item-massage"}>
                <h4>ایا محتوا را برای نمایش تایید می کنید؟</h4>
            </div>
            <div className={"modal-footer d-flex justify-content-center"}>
                <MDBBtn disabled={statusLoaderinPage[0] === true ? "disabled" : ""} id={'save'} color='success'
                        onClick={(e) => handleClick(e)}>
                    {
                        statusLoaderinPage[0] === true ?
                            <span className={"button--loading"}></span>
                            :
                            "بله"
                    }</MDBBtn>
                <MDBBtn id={'close'} color='white' onClick={() => toggleShow()}>
                    انصراف
                    <MDBBtn className='btn-close' color='none'></MDBBtn>
                </MDBBtn>
            </div>
        </div>
    );
};

export default ContentApproval;