import React, {useState} from 'react';
import axios from "axios";
import {MDBBtn, MDBIcon, MDBInput, MDBSwitch} from "mdb-react-ui-kit";
import {useCountState} from '../../../providers/CountProvider'
import {toast} from "react-toastify";

const ItemFilter = (props) => {
    const {
        stateData,
        stateKey,
        stateParamFilter,
        statelDataListContent,
        statelDataListComment,
        statelDataListUser,
        statelDataListRole,
        statelDataListPortal,
        statelDataListTicket
    } = useCountState()
    const [dataListContent, setDataListContent] = statelDataListContent
    const [dataListComment, setDataListComment] = statelDataListComment;
    const [dataListTicket, setDataListTicket] = statelDataListTicket
    const [dataListRole, setDataListRole] = statelDataListRole;
    const [dataListPortal, setDataListPortal] = statelDataListPortal;
    const [dataListUser, setDataListUser] = statelDataListUser
    const [paramFilter, setParamFilter] = stateParamFilter
    const [data, setData] = stateData
    const [itemFilter, setItemFilter] = useState([]);
    const [tags, setTags] = useState([]);
    const [listKey, setListKey] = useState([]);
    const [key, setKey] = stateKey
    const [showPopconfirm, setShowPopconfirm] = useState(false);
    const [titleFilter, setTitleFilter] = useState("");
    const [selectFilter, setSelectFilter] = useState("DEFAULT");
    const [messageError, setMessageError] = useState({"titleFilter": "", "selectFilter": ""})
    const token = localStorage.getItem('TOKEN')
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([])

    function removeTag(index, tag) {
        let keys = Object.keys(listKey);
        var item = listKey
        for (var i = 0; i < keys.length; i++) {
            if (listKey[keys[i]]) {
                if (tags[index] === listKey[keys[i]][1]) {
                    item[keys[i]] = ''
                }
            }
        }
        setListKey(item)
        setTags(tags.filter((el, i) => i !== index));
        setItemFilter(itemFilter.filter((el, i) => i !== index));
        SendFilter(item, "remove")
    }

    const Validation = () => {
        if (selectFilter === "DEFAULT") {
            setMessageError(messageError => ({
                ...messageError,
                selectFilter: "عنوان تیتر الزامی است"
            }))
        } else {
            setMessageError(messageError => ({
                ...messageError,
                selectFilter: ""
            }))
        }
        if (titleFilter.length === 0) {
            setMessageError(messageError => ({
                ...messageError,
                titleFilter: " عنوان جستجو الزامی است"
            }))
        } else {
            setMessageError(messageError => ({
                ...messageError,
                titleFilter: ""
            }))
        }
        if (titleFilter.length !== 0 && selectFilter !== "DEFAULT") {
            return true
        } else {
            return false
        }
    }
    const EmptyFilter = () => {

        setShowPopconfirm(false);
        setSelectFilter("DEFAULT")
        setTitleFilter("")
        setMessageError({"titleFilter": "", "selectFilter": ""})
    }

    function StartFilter(e) {
        var statusValidation = Validation()
        if (statusValidation) {
            if (titleFilter) {
                var item = listKey
                item[selectFilter] = titleFilter
                setListKey(item);
                SendFilter(item, "add")
            } else {

            }
        }
    }

    const SendFilter = (item, status) => {
        let keys = Object.keys(item);
        var listParam = {}
        for (var i = 0; i < keys.length; i++) {
            if (item[keys[i]]) {
                listParam = {...listParam, [keys[i]]: item[keys[i]][0].trim()}
            }
        }
        setStatusLoaderinPage(['startFilter', true])
        var config = {
            method: 'get',
            url: `${props.url}`,
            params: listParam,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                if (res.data.code === 200) {
                    setStatusLoaderinPage(['startFilter', false])
                    if (status === "add")
                        for (var o = 0; o < keys.length; o++) {
                            if (item[keys[o]]) {
                                if (!tags.includes(item[keys[o]][1]))
                                    setTags([...tags, item[keys[o]][1]]);
                            }
                        }
                    EmptyFilter()
                    if (res.data.data.data) {
                        console.log(props.type)
                        if (props.type === 'listContent')
                            setDataListContent(res.data.data.data)
                        if (props.type === 'listUser')
                            setDataListUser(res.data.data.data)
                        if (props.type === 'listRole')
                            setDataListRole(res.data.data.data)
                        if (props.type === 'listCommed')
                            setDataListComment(res.data.data.comments)
                        setData(res.data.data.data)
                    } else {
                        if (props.type === 'listPortal')
                            setDataListPortal(res.data.data)
                        if (props.type === 'listTicket')
                            setDataListTicket(res.data.data)
                        setData(res.data.data)
                    }
                    setParamFilter(listParam)
                }
            })
            .catch(function (error) {
                toast.error("عملیات فیلتر انجام نشد.")
                setListKey({...listKey, [selectFilter]: ''});
                EmptyFilter()
                setStatusLoaderinPage(['startFilter', false])
            });
    }
    const Operation = () => {
        setShowPopconfirm(!showPopconfirm);
        var itemList = {}
        for (var i = 0; i < props.optionFilter.length; i++) {
            itemList[props.optionFilter[i][0]] = ''
            if (listKey[props.optionFilter[i][0]]) {
                return true
            }
        }
        setListKey(itemList)
    }
    const input = (type) => {
        if (type === "name" || type === "username" || type === "email" || type === "title") {
            return <>
                <MDBInput
                    onChange={(e) => setTitleFilter([e.target.value, e.target.value])}
                    value={titleFilter[0]}
                    label="عنوان جستجو"
                    id="form1"
                    type="text"
                />
                <small
                    className={"error_message"}>{messageError.titleFilter ? messageError.titleFilter : ''}</small>
            </>
        } else if (type === "status" & !props.url.includes('allComments') & !props.url.includes('adminTickets')) {
            return <>
                <MDBSwitch checked={titleFilter[0] === "1" ? true : false} name={"status"}
                           onChange={(e) => setTitleFilter([e.target.checked === true ? '1' : '0', e.target.checked === true ? 'وضعیت: فعال' : 'وضعیت: غیرفعال'])}
                           id='form1' label='وضعیت'/>
                <small
                    className={"error_message"}>{messageError.titleFilter ? messageError.titleFilter : ''}</small>
            </>
        } else if (type === "role" || type === "portalId" || type === "creator" || type === "status") {
            return <>

                <select
                    onChange={(e) => setTitleFilter([e.target.value, e.nativeEvent.target[e.nativeEvent.target.selectedIndex].text])}
                    className={`form-select`}
                    id="single-select-field"
                    defaultValue={"DEFAULT"}
                    name={"role"}>
                    <option value={"DEFAULT"} disabled="disabled" selected>انتخاب کنید</option>

                    {props.listOption[type].map((items, index) => {
                        return items[1] !== null &&
                            <option key={index} value={items[0]}>{items[1]}</option>
                    })
                    }
                </select>
                <small
                    className={"error_message"}>{messageError.titleFilter ? messageError.titleFilter : ''}</small>
            </>
        } else {
            return <div className={"input__empty"}></div>
        }
    }
    const SelectFil = (e) => {
        if (e.target.value === 'status') {
            setTitleFilter(['0', 'وضعیت: غیرفعال'])
        } else {
            setTitleFilter("")
        }
        setSelectFilter(e.target.value)
    }
    return (
        <div>
            <div className={"wrapper__part-button d-flex"}>
                <MDBBtn
                    disabled={statusLoaderinPage[0] === "startFilter" && statusLoaderinPage[1] === true && "disabled"}
                    className={"me-1 open__item_Filter"}
                    outline
                    onClick={() => {
                        Operation()
                    }}
                >
                    {
                        statusLoaderinPage[0] === "startFilter" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading-filter"}>اضافه کردن فیلتر</span>
                            :
                            <div className={"d-flex align-items-center "}>
                                <MDBIcon fas icon="plus"/>
                                <span className={"text__btn-popconfirm"}>اضافه کردن فیلتر</span>
                            </div>
                    }

                </MDBBtn>
                <div className={"part__tags d-flex"}>
                    {tags.map((tag, index) => (
                        <div className="tag-item" key={index}>
                                  <span className="close cursor-pointer" onClick={() => removeTag(index, tag)}>
                                    &times;
                                  </span>
                            <span className="text"> {tag} </span>
                        </div>
                    ))}
                </div>
            </div>
            <div className={`form__popconfirm ${showPopconfirm === true ? "show_popconfirm" : ""}`}>
                <div className={"wrapper__form-popconfirm"}>
                    <select
                        onChange={(e) => SelectFil(e)}
                        id={"select__filter"}
                        className="form-select"
                        aria-label="Default select example"
                        defaultValue={selectFilter}
                        value={selectFilter}
                    >
                        <option value={"DEFAULT"} disabled="disabled">
                            عنوان تیتر
                        </option>
                        {props.optionFilter.map((item, index) => (
                            <option disabled={listKey[item[0]] && "disabled"} key={index} value={item[0]}>
                                {item[1]}
                            </option>
                        ))}
                    </select>
                    <small
                        className={"error_message"}>{messageError.selectFilter ? messageError.selectFilter : ''}</small>
                    <div className={"title__popconfirm"}>
                        {
                            input(selectFilter)
                        }
                    </div>
                    <div className={"d-flex part__btn-popconfirm"}>
                        <MDBBtn
                            disabled={statusLoaderinPage[0] === "startFilter" && statusLoaderinPage[1] === true && "disabled"}
                            className="me-1 flex-fill btn__next" onClick={() => StartFilter()}>
                            {
                                statusLoaderinPage[0] === "startFilter" &&
                                statusLoaderinPage[1] === true ?
                                    <span className={"button--loading"}></span>
                                    :
                                    "فیلتر"
                            }

                        </MDBBtn>
                        <MDBBtn
                            className='text-dark' color='light'
                            onClick={() => {
                                EmptyFilter()
                            }}
                        >
                            انصراف
                        </MDBBtn>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemFilter;