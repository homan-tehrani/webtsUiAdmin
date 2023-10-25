import React, {useState, useEffect} from "react";
import ReactPlayer from 'react-player'
import {MDBBtn, MDBIcon} from 'mdb-react-ui-kit';
import Sortable from "sortablejs";
import {useCountState} from "../../../../providers/CountProvider";
import Breadcrumbs from '../../../Temp/Breadcrump/Breadcrump'
import Modal from '../Modal/Modal'
import ReactAudioPlayer from 'react-audio-player';
import {ApiContentnative} from "../../../Api/Api";
import axios from "axios";
import Loader from "../../../Temp/Loader/Loader";
import Sidebar from "../../../Sidebar/Sidebar";
import {toast} from 'react-toastify';
import {useNavigate} from 'react-router-dom';

const ManagerContent = () => {
    document.title = 'مدیریت محتوا';
    const navigate = useNavigate();
    const token = localStorage.getItem('TOKEN')
    const {
        stateModalContent,
        stateItemLiset,
        stateDataForm,
        stateStatusPage,
        statelLoaderStatus,
        stateDataEdit,
        stateIdData
    } = useCountState();
    const [dataEdit, setDataEdit] = stateDataEdit
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([])
    const [statusPage, setStatusPage] = stateStatusPage;
    const [loaderStatus, setLoaderStatus] = statelLoaderStatus;
    const [dataForm, setDataForm] = stateDataForm
    const [idData, setIdData] = stateIdData
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [itemLiset, setItemLiset] = stateItemLiset
    const [listContentType, setListContentType] = useState([]);
    const [dataAlarm, setDataAlarm] = useState([]);
    const [contentType, setContentType] = useState();
    const idType = {"image": 1, "audio": 3, "title": 4, "text": 5, "images": 1, "audios": 3, "videos": 2}
    let updateid = '';

    useEffect(() => {
        if (statusPage[0] !== "additional_content")
            navigate('/admin/content/list-content')
    }, [])

    useEffect(() => {
        var itemContent = {}
        if (dataEdit.length !== 0)
            if (dataEdit.items.length !== 0) {
                setStatusPage(['additional_content', 'add'])
                var contnetType = []
                for (var i = 0; i < dataEdit.items.length; i++) {
                    if (dataEdit.items[i].type === "title" && dataEdit.items[i].items.length !== 0 && dataEdit.items[i].items.title !== "")
                        itemContent[dataEdit.items[i].type + "_" + dataEdit.items[i].id.toString()] = {
                            idItem: dataEdit.items[i].items.id,
                            key: [dataEdit.items[i].type + "_" + dataEdit.items[i].id.toString()],
                            tag: dataEdit.items[i].items.size,
                            value: dataEdit.items[i].items.title,
                            title: null
                        }
                    if (dataEdit.items[i].type === "text" && dataEdit.items[i].items.length !== 0 && dataEdit.items[i].items.description !== "")
                        itemContent[dataEdit.items[i].type + "_" + dataEdit.items[i].id.toString()] = {
                            idItem: dataEdit.items[i].items.id,
                            key: [dataEdit.items[i].type + "_" + dataEdit.items[i].id.toString()],
                            title: null,
                            value: dataEdit.items[i].items.description
                        }
                    if (dataEdit.items[i].type === "images" && dataEdit.items[i].items.length !== 0) {
                        var itemEdit = {
                            id: [],
                            title: dataEdit.items[i].title,
                            key: ["images_" + dataEdit.items[i].id.toString()],
                        }
                        for (var d = 0; d < dataEdit.items[i].items.length; d++) {
                            itemEdit['id'].push(dataEdit.items[i].items[d].id)
                            itemEdit['name'] = {
                                ...itemEdit['name'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].name
                            }
                            itemEdit['path'] = {
                                ...itemEdit['path'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].path
                            }
                        }
                        itemContent["images_" + dataEdit.items[i].id.toString()] = itemEdit
                    }
                    if (dataEdit.items[i].type === "image" && dataEdit.items[i].items.length !== 0) {
                        itemContent[dataEdit.items[i].type + "_" + dataEdit.items[i].id.toString()] = {
                            idItem: dataEdit.items[i].items[0].id,
                            id: dataEdit.items[i].items[0].id,
                            name: dataEdit.items[i].items[0].name,
                            key: [dataEdit.items[i].type + "_" + dataEdit.items[i].id.toString()],
                            tag: "",
                            path: dataEdit.items[i].items[0].path,
                            title: dataEdit.items[i].title
                        }
                    }
                    if (dataEdit.items[i].type === "video" && dataEdit.items[i].items.length !== 0) {

                        var itemEdit = {
                            id: [],
                            title: dataEdit.items[i].title,
                            key: ["videos_" + dataEdit.items[i].id.toString()],
                        }
                        for (var d = 0; d < dataEdit.items[i].items.length; d++) {
                            itemEdit['id'].push(dataEdit.items[i].items[d].id)

                            itemEdit['name'] = {
                                ...itemEdit['name'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].name
                            }
                            itemEdit['path'] = {
                                ...itemEdit['path'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].path
                            }
                            itemEdit['link'] = {
                                ...itemEdit['link'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].link
                            }
                            itemEdit['quality'] = {
                                ...itemEdit['quality'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].quality
                            }
                        }
                        itemContent["videos_" + dataEdit.items[i].id.toString()] = itemEdit
                    }
                    if (dataEdit.items[i].type === "audio" && dataEdit.items[i].items.length !== 0) {
                        itemContent[dataEdit.items[i].type + "_" + dataEdit.items[i].id.toString()] = {
                            idItem: dataEdit.items[i].items[0].id,
                            id: dataEdit.items[i].items[0].id,
                            key: [dataEdit.items[i].type + "_" + dataEdit.items[i].id.toString()],
                            tag: dataEdit.items[i].items[0].name,
                            path: dataEdit.items[i].items[0].path,
                            title: dataEdit.items[i].title
                        }
                    }
                    if (dataEdit.items[i].type === "audios" && dataEdit.items[i].items.length !== 0) {

                        var itemEdit = {
                            id: [],
                            title: dataEdit.items[i].title,
                            key: ["audios_" + dataEdit.items[i].id.toString()],
                        }
                        for (var d = 0; d < dataEdit.items[i].items.length; d++) {
                            itemEdit['id'].push(dataEdit.items[i].items[d].id)
                            itemEdit['name'] = {
                                ...itemEdit['name'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].name
                            }
                            itemEdit['path'] = {
                                ...itemEdit['path'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].path
                            }
                        }
                        itemContent["audios_" + dataEdit.items[i].id.toString()] = itemEdit
                    }
                    if (dataEdit.items[i].type === "videos" && dataEdit.items[i].items.length !== 0) {

                        var itemEdit = {
                            id: [],
                            title: dataEdit.items[i].title,
                            key: ["videos_" + dataEdit.items[i].id.toString()],
                        }
                        for (var d = 0; d < dataEdit.items[i].items.length; d++) {
                            itemEdit['id'].push(dataEdit.items[i].items[d].id)
                            itemEdit['name'] = {
                                ...itemEdit['name'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].name
                            }
                            itemEdit['link'] = {
                                ...itemEdit['link'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].link
                            }
                            itemEdit['path'] = {
                                ...itemEdit['path'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].path
                            }
                            itemEdit['quality'] = {
                                ...itemEdit['quality'],
                                [dataEdit.items[i].items[d].id]: dataEdit.items[i].items[d].quality
                            }
                        }
                        itemContent["videos_" + dataEdit.items[i].id.toString()] = itemEdit
                    }
                    contnetType.push(dataEdit.items[i].type === 'video' ? "videos_" + dataEdit.items[i].id.toString() : dataEdit.items[i].type + "_" + dataEdit.items[i].id.toString())
                }
                setDataForm(itemContent)
                setListContentType(contnetType)
            }

    }, [dataEdit])
    useEffect(() => {
        const columns = document.querySelectorAll('.column')
        columns.forEach((column) => {
            new Sortable(column, {
                group: "shared",
                animation: 150,
                ghostClass: "blue-background-class", // Element is dropped into the list from another list
                onAdd: function (e) {
                    updateid = e.target.id
                },
                onEnd: function (evt) {
                    var items = evt.to.childNodes
                    var itemsid = []
                    for (var d = 0; d < items.length; d++) {
                        itemsid.push(items[d].id)
                    }
                    setListContentType(itemsid)
                },
            });
        });
    }, [listContentType]);

    //Part Edit Content in to Modal
    const editItem = (type, id, idContent) => {
        id = [id, idContent]
        setItemLiset([type, id, "edit"])
        setToggleModalContent(!toggleModalContent)
    }

    //Part Add Content in to Modal
    const Additem = (type, id) => {
        id = [id]
        setItemLiset([type, id, "add"])
        setToggleModalContent(!toggleModalContent)
    }

    //Part Remove Content in to Modal
    const removeItem = () => {
        setStatusLoaderinPage(['removeContent', true])
        if (dataAlarm[1] === "images" && dataAlarm[1] === "audios") {
            var config = {
                method: 'delete',
                url: `${ApiContentnative}api/v1/content/admin/contentItemDelete/delete/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: {"itemId": dataAlarm[0][1].split("_")[1], "blockId": dataAlarm[0][0].split("_")[1]}
            };
            axios(config)
                .then(function (res) {
                    setStatusLoaderinPage(['removeContent', false])
                    if (res.data.code === 200) {
                        toast.success("محتوا با موفقیت حذف شد.")
                        setListContentType((listContentType) =>
                            listContentType.filter(
                                (listContentType) => listContentType !== dataAlarm[0]
                            )
                        )
                        setDataAlarm([])
                    } else {
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['removeContent', false])
                });
        } else {

            var config = {
                method: 'delete',
                url: `${ApiContentnative}api/v1/content/admin/deleteContentBlock/?blockId=${dataAlarm[0].split("_")[1]}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            };
            axios(config)
                .then(function (res) {
                    setStatusLoaderinPage(['removeContent', false])
                    if (res.data.code === 200) {
                        toast.success("بلاک با موفقیت حذف شد.")
                        setListContentType((listContentType) =>
                            listContentType.filter(
                                (listContentType) => listContentType !== dataAlarm[0]
                            )
                        )
                        delete dataForm[dataAlarm[0]];
                        setDataAlarm([])
                    } else {
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['removeContent', false])
                });
        }
    }

    const AddContentType = () => {
        if (contentType) {
            var dataForm = new FormData();
            dataForm.append('contentId', idData);
            dataForm.append('type', idType[contentType]);
            dataForm.append('weight', "1");
            var config = {
                method: 'post',
                url: `${ApiContentnative}api/v1/content/admin/contentBlock/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataForm
            };
            setStatusLoaderinPage(['addBlack', true])
            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        toast.success("بلاک با موفقیت ایجاد شد.")
                        setStatusLoaderinPage(['addBlack', false])
                        var statusType = res.data.data.id
                        if (statusType) {
                            if (listContentType.length !== 0) {
                                var listItems = []
                                for (var l = 0; l < listContentType.length; l++) {
                                    var item = listContentType[l][0].split('_')
                                    if (contentType === item) {
                                        listItems.push(listContentType[l])
                                    }
                                }
                                if (listItems.length !== 0) {
                                    var itemSum = contentType + '_' + statusType
                                    setListContentType(current => [...current, itemSum])
                                } else {
                                    setListContentType(current => [...current, contentType + `_${statusType}`])
                                }
                            } else {
                                setListContentType(current => [...current, contentType + `_${statusType}`])
                            }
                        }
                    } else {
                        toast.error(res.data.message)
                        setStatusLoaderinPage(['addBlack', false])
                    }
                })
                .catch(function (error) {
                    setStatusLoaderinPage(['addBlack', false])
                });
        }
    }
    const Previous = () => {
        setStatusPage(["primary_content", 'edit']);
        navigate('/admin/content/first-content')
    }
    const Next = () => {
        const myElement = document.getElementById("items");
        var listItem = []
        var d = 1
        for (const child of myElement.children) {
            listItem.push({
                "blockId": child.id.split("_")[1],
                "weight": d,
                "title": dataForm[child.id]?.title !== null ? dataForm[child.id]?.title !== '' ? dataForm[child.id]?.title !== undefined ? dataForm[child.id]?.title : '' : '' : ''
            })
            d += 1
        }
        if (listItem.length !== 0) {
            setLoaderStatus(false)
            var config = {
                method: 'put',
                url: `${ApiContentnative}api/v1/content/admin/weightContentBlock/?contentId=${idData}`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: listItem
            };

            axios(config)
                .then(function (res) {
                    if (res.data.code === 200) {
                        toast.success("محتواها با موفقیت ذخیره شدند.")
                        navigate('/admin/content/list-content')
                        setLoaderStatus(true)
                    } else {
                        setLoaderStatus(true)
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    setLoaderStatus(true)
                });
        }
    }
    const getItemKey = (id) => {
        var keyId = ''
        for (var i = 0; i < listContentType.length; i++) {
            if (listContentType[i] === id) {
                keyId = i
                break
            }
        }
        return keyId
    }
    const NextItem = (id) => {
        const myElement = document.getElementById("items");
        var div = document.getElementById(id);
        var nextSibling = div.nextSibling;
        if (nextSibling !== null) {
            var listItem = []
            for (const child of myElement.children) {
                listItem.push(child.id)
            }
            var keyItem = getItemKey(id)
            var copyListContentType = listItem;
            if (listItem.length >= keyItem + 1) {
                var itemOne = listItem[keyItem]
                var itemTow = listItem[keyItem + 1]
                copyListContentType[keyItem + 1] = itemOne
                copyListContentType[keyItem] = itemTow
            }
            setListContentType(copyListContentType)
        }
    }
    const priveItem = (id) => {
        const myElement = document.getElementById("items");
        var div = document.getElementById(id);
        var previousSibling = div.previousSibling;
        if (previousSibling !== null) {
            var listItem = []
            for (const child of myElement.children) {
                listItem.push(child.id)
            }
            var keyItem = getItemKey(id)

            var copyListContentType = listItem;
            if (listItem.length >= keyItem + 1) {
                var itemOne = listItem[keyItem]
                var itemTow = listItem[keyItem - 1]
                copyListContentType[keyItem - 1] = itemOne
                copyListContentType[keyItem] = itemTow
            }
            setListContentType(copyListContentType)
        }
    }

    //Part Show HTML Operation Content
    const Operation = (props) => {
        return <div className={"wrapper__operation_items"}>
            <div className={"operations"}>
                <span>
                    <MDBIcon onClick={() => NextItem(props.id)} fas icon="arrow-down"/>
                </span>
                <span>
                    <MDBIcon onClick={() => priveItem(props.id)} fas icon="arrow-up"/>
                </span>
                <button onClick={() => setDataAlarm([props.id, props.type])}>
                    <MDBIcon fas icon="trash"/>
                </button>
                <button className={`${props.idContent ? "" : "not-allowed"}`}
                        disabled={props.idContent ? '' : 'disabled'}
                        onClick={() => editItem(props.type, props.id, props.idContent)}>
                    <MDBIcon fas icon="cog"/>
                </button>
            </div>
        </div>
    }

    return (
        <>
            {loaderStatus ?
                <div className={" row wrapper_page"}>
                    <div className={"col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"}>
                        <Sidebar/>
                    </div>
                    <div className={"col-xl-10 col-lg-9 col-md-12 col-sm-12 pt-3 pb-3"}>
                        <div className={"part__content p-3"}>
                            <Breadcrumbs Breadcrumb={[['مدیریت محتوا', "/admin/content/content-management"]]}/>
                            <div className='mt-4 mb-3 wrapper__header-page'>
                                <div className={"part__Breadcrumbs-content"}>
                                    <ul className={"d-flex justify-content-between Breadcrumbs__items"}>
                                        <li className={`Breadcrumbs__item flex-fill ${statusPage[0] === "content_category" ? "active" : ""} ${statusPage[0] !== "content_category" ? "success" : ""}`}>
                                            <div className={"Breadcrumbs__item-text"}>1-دسته بندی محتوا</div>
                                            <div className={"border__bottom"}></div>
                                        </li>
                                        <li className={`Breadcrumbs__item flex-fill ${statusPage[0] === "primary_content" ? "active" : ""} ${statusPage[0] === "additional_content" ? "success" : ""}`}>
                                            <div className={"Breadcrumbs__item-text"}>2-محتوا اولیه</div>
                                            <div className={"border__bottom"}></div>
                                        </li>
                                        <li className={`Breadcrumbs__item flex-fill ${statusPage[0] === "additional_content" ? "active" : ""}`}>
                                            <div className={"Breadcrumbs__item-text"}>3-محتوا تکمیلی</div>
                                            <div className={"border__bottom"}></div>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className={"part__Manage-content"}>
                                <div className={"header__content d-flex"}>
                                    <select
                                        onChange={(e) => setContentType(e.target.value)}
                                        name={"content__type"} id={"content__type"} className={"content__type"}
                                        aria-label={"Default select example"}
                                    >
                                        <option value={"DEFAULT"} disabled="disabled" selected>
                                            افزودن
                                        </option>
                                        <option className={"item__content_type"} value={"title"}>
                                            عنوان
                                        </option>
                                        <option className={"item__content_type"} value={"text"}>
                                            متن
                                        </option>
                                        <option className={"item__content_type"} value={"image"}>
                                            تصویر <MDBIcon fas icon="image"/>
                                        </option>
                                        {/*<option className={"item__content_type"} value={"video"}>*/}
                                        {/*    ویدیو <MDBIcon fas icon="video"/>*/}
                                        {/*</option>*/}
                                        <option className={"item__content_type"} value={"audio"}>
                                            صدا <MDBIcon fas icon="voicemail"/>
                                        </option>
                                        <option className={"item__content_type"} value={"images"}>
                                            گالری تصاویر <MDBIcon fas icon="image"/>
                                        </option>
                                        <option className={"item__content_type"} value={"videos"}>
                                            ویدیو <MDBIcon fas icon="video"/>
                                        </option>
                                        <option className={"item__content_type"} value={"audios"}>
                                            گالری صدا <MDBIcon fas icon="voicemail"/>
                                        </option>
                                    </select>
                                    <MDBBtn
                                        disabled={statusLoaderinPage[0] === "addBlack" && statusLoaderinPage[1] === true && "disabled"}
                                        onClick={() => AddContentType()}
                                        id={"show__content"}>
                                        {
                                            statusLoaderinPage[0] === "addBlack" &&
                                            statusLoaderinPage[1] === true ?
                                                <span className={"button--loading"}></span>
                                                :
                                                "افزودن"
                                        }

                                    </MDBBtn>
                                </div>
                                <div className={`body__content column ${dataAlarm.length !== 0 && 'overHide'}`}
                                     id={"items"}>
                                    {
                                        listContentType.length !== 0 &&
                                        listContentType.map((item, index) => {
                                            var itemString = item.split('_')
                                            return <div key={index} draggable={true}
                                                        className={"item__content-type "}
                                                        id={item}>
                                                {
                                                    itemString[0] === "title" && (
                                                        dataForm[item] ?
                                                            <div id={`idContent_${dataForm[item].idItem}`}
                                                                 className={"item__content d-flex align-items-center flex-column "}>
                                                                <div className={'wrraper__item_title'}>
                                                                    <div className={"show__type-content"}>عنوان</div>
                                                                </div>
                                                                <Operation type={'title'} id={item}
                                                                           idContent={dataForm[item].idItem}/>
                                                                <div
                                                                    dangerouslySetInnerHTML={{__html: `<h${dataForm[item].tag}>${dataForm[item].value}</h${dataForm[item].tag}>`}}/>
                                                            </div>
                                                            :
                                                            <div
                                                                className={"item__content d-flex align-items-center flex-column "}>
                                                                <div className={'wrraper__item_title'}>
                                                                    <div className={"show__type-content"}>عنوان</div>
                                                                </div>
                                                                <Operation type={'title'} id={item} idContent={""}/>
                                                                <div className={"item__add-content"}>
                                                                    <h1 className={"lableINput"}
                                                                        onClick={() => Additem('title', item)}>تیتر</h1>
                                                                </div>
                                                            </div>
                                                    )
                                                }
                                                {itemString[0] === "image" && (
                                                    dataForm[item] ?
                                                        <div id={`idContent_${dataForm[item].idItem}`}
                                                             className={"item__content d-flex align-items-center flex-column "}>
                                                            <div className={'wrraper__item_title'}>
                                                                {
                                                                    dataForm[item].title !== "" &&
                                                                    dataForm[item].title !== " " &&
                                                                    dataForm[item].title !== undefined &&
                                                                    dataForm[item].title !== null &&
                                                                    <div className={"show__item_title"}>
                                                                        {dataForm[item].title}
                                                                    </div>
                                                                }
                                                                <div className={"show__type-content"}>تصویر</div>
                                                            </div>
                                                            <Operation type={'image'} id={item}
                                                                       idContent={dataForm[item].idItem}/>
                                                            <img
                                                                alt="not found"
                                                                width={"250px"}
                                                                src={dataForm[item].path}
                                                            />
                                                        </div>
                                                        :
                                                        <div
                                                            className={"item__content d-flex align-items-center flex-column "}>
                                                            <div className={'wrraper__item_title'}>
                                                                <div className={"show__type-content"}>تصویر</div>
                                                            </div>
                                                            <Operation type={'image'} id={item}/>
                                                            <div className={"item__add-content"}
                                                                 onClick={() => Additem('image', item)}>
                                                                <MDBIcon className={"lableINput"} fas icon="image"/>
                                                                <p className={"lableINput"}>جهت اضافه کردن تصویر
                                                                    کلیک کنید</p>
                                                            </div>
                                                        </div>
                                                )}
                                                {/*{*/}
                                                {/*    itemString[0] === "video" && (*/}
                                                {/*        dataForm[item] ?*/}
                                                {/*            <div id={`idContent_${dataForm[item].idItem}`}*/}
                                                {/*                 className={"item__content d-flex align-items-center flex-column "}>*/}
                                                {/*                <div className={'wrraper__item_title'}>*/}
                                                {/*                    {*/}
                                                {/*                        dataForm[item].title !== " " &&*/}
                                                {/*                        dataForm[item].title !== undefined &&*/}
                                                {/*                        dataForm[item].title !== null &&*/}
                                                {/*                        <div className={"show__item_title"}>*/}
                                                {/*                            {dataForm[item].title}*/}
                                                {/*                        </div>*/}
                                                {/*                    }*/}
                                                {/*                    <div className={"show__type-content"}>ویدیو</div>*/}
                                                {/*                </div>*/}
                                                {/*                <Operation type={'video'} id={item}*/}
                                                {/*                           idContent={dataForm[item].idItem}/>*/}
                                                {/*                {*/}
                                                {/*                    dataForm[item].path !== undefined &&*/}
                                                {/*                    <video width="320" height="240" controls>*/}
                                                {/*                        <source*/}
                                                {/*                            src={dataForm[item].path}*/}
                                                {/*                            type="video/mp4"/>*/}
                                                {/*                        Your browser does not support the video tag.*/}
                                                {/*                    </video>*/}
                                                {/*                }*/}

                                                {/*            </div>*/}
                                                {/*            :*/}
                                                {/*            <div*/}
                                                {/*                className={"item__content d-flex align-items-center flex-column "}>*/}
                                                {/*                <div className={'wrraper__item_title'}>*/}
                                                {/*                    <div className={"show__type-content"}>ویدیو</div>*/}
                                                {/*                </div>*/}
                                                {/*                <Operation type={'video'} id={item}/>*/}
                                                {/*                <div className={"item__add-content"}*/}
                                                {/*                     onClick={() => Additem('video', item)}>*/}
                                                {/*                    <MDBIcon className={"lableINput"} fas icon="video"/>*/}
                                                {/*                    <p className={"lableINput"}>جهت اضافه کردن ویدیو*/}
                                                {/*                        کلیک کنید</p>*/}
                                                {/*                </div>*/}
                                                {/*            </div>*/}
                                                {/*    )}*/}

                                                {itemString[0] === "videos" && (
                                                    dataForm[item] ?
                                                        <div id={`idContent_${dataForm[item].id}`}
                                                             className={"item__content d-flex align-items-center flex-column "}>
                                                            <div className={'wrraper__item_title'}>
                                                                {
                                                                    dataForm[item].title !== "" &&
                                                                    dataForm[item].title !== " " &&
                                                                    dataForm[item].title !== undefined &&
                                                                    dataForm[item].title !== null &&
                                                                    <div className={"show__item_title"}>
                                                                        {dataForm[item].title}
                                                                    </div>
                                                                }
                                                                <div className={"show__type-content"}>گالری ویدیو</div>
                                                            </div>
                                                            <Operation type={'videos'} id={item}
                                                                       idContent={dataForm[item].id}/>
                                                            {dataForm[item].id.map((itemFiles, index) => (
                                                                <div key={index}
                                                                     className={"part__gallery_video mt-2"}>
                                                                    {console.log(dataForm[item])}
                                                                    {dataForm[item].path[itemFiles] !== null ?
                                                                        <video width="320" height="240" controls>
                                                                            <source
                                                                                src={dataForm[item].path[itemFiles]}
                                                                                type="video/mp4"/>
                                                                            Your browser does not support the video tag.
                                                                        </video>
                                                                        :
                                                                        <h3>{dataForm[item].link[itemFiles]}</h3>
                                                                    }
                                                                </div>
                                                            ))
                                                            }
                                                        </div>
                                                        :
                                                        <div
                                                            className={"item__content d-flex align-items-center flex-column "}>
                                                            <div className={'wrraper__item_title'}>
                                                                <div className={"show__type-content"}>گالری ویدیو</div>
                                                            </div>
                                                            <Operation type={'videos'} id={item}/>
                                                            <div className={"item__add-content"}
                                                                 onClick={() => Additem('videos', item)}>
                                                                <MDBIcon className={"lableINput"} fas icon="video"/>
                                                                <p className={"lableINput"}>جهت اضافه کردن گالری ویدیو
                                                                    کلیک کنید</p>
                                                            </div>
                                                        </div>
                                                )}
                                                {
                                                    itemString[0] === "text" && (
                                                        dataForm[item] ?
                                                            <div id={`idContent_${dataForm[item].idItem}`}
                                                                 className={"item__content d-flex align-items-center flex-column "}>
                                                                <div className={'wrraper__item_title'}>
                                                                    {
                                                                        dataForm[item].title !== "" &&
                                                                        dataForm[item].title !== " " &&
                                                                        dataForm[item].title !== undefined &&
                                                                        dataForm[item].title !== null &&
                                                                        <div className={"show__item_title"}>
                                                                            {dataForm[item].title}
                                                                        </div>
                                                                    }
                                                                    <div className={"show__type-content"}>متن</div>
                                                                </div>
                                                                <Operation type={'text'} id={item}
                                                                           idContent={dataForm[item].idItem}/>
                                                                <div className={"w-100"}
                                                                     dangerouslySetInnerHTML={{__html: dataForm[item].value}}/>
                                                            </div>
                                                            :
                                                            <div
                                                                className={"item__content d-flex align-items-center flex-column "}>
                                                                <div className={'wrraper__item_title'}>
                                                                    <div className={"show__type-content"}>متن</div>
                                                                </div>
                                                                <Operation type={'text'} id={item}/>
                                                                <div className={"item__add-content"}
                                                                     onClick={() => Additem('text', item)}>
                                                                    <MDBIcon className={"lableINput"} fas icon="font"/>
                                                                    <p className={"lableINput"}>جهت اضافه کردن توضیحات
                                                                        کلیک کنید</p>
                                                                </div>
                                                            </div>
                                                    )}
                                                {
                                                    itemString[0] === "audio" && (
                                                        dataForm[item] ?
                                                            <div id={`idContent_${dataForm[item].idItem}`}
                                                                 className={"item__content d-flex align-items-center flex-column "}>
                                                                <div className={'wrraper__item_title'}>
                                                                    {
                                                                        dataForm[item].title !== "" &&
                                                                        dataForm[item].title !== " " &&
                                                                        dataForm[item].title !== undefined &&
                                                                        dataForm[item].title !== null &&
                                                                        <div className={"show__item_title"}>
                                                                            {dataForm[item].title}
                                                                        </div>
                                                                    }
                                                                    <div className={"show__type-content"}>صوت</div>
                                                                </div>
                                                                <Operation type={'audio'} id={item}
                                                                           idContent={dataForm[item].idItem}/>
                                                                <ReactAudioPlayer
                                                                    src={dataForm[item].path}
                                                                    controls
                                                                />
                                                            </div>
                                                            :
                                                            <div
                                                                className={"item__content d-flex align-items-center flex-column "}>
                                                                <div className={'wrraper__item_title'}>
                                                                    <div className={"show__type-content"}>صوت</div>
                                                                </div>
                                                                <Operation type={'audio'} id={item}/>
                                                                <div className={"item__add-content"}
                                                                     onClick={() => Additem('audio', item)}>
                                                                    <MDBIcon className={"lableINput"} fas
                                                                             icon="voicemail"/>
                                                                    <p className={"lableINput"}>جهت اضافه کردن صدا کلیک
                                                                        کنید</p>
                                                                </div>
                                                            </div>
                                                    )}
                                                {itemString[0] === "images" && (
                                                    dataForm[item] ?
                                                        <div id={`idContent_${dataForm[item].id}`}
                                                             className={"item__content d-flex align-items-center flex-column "}>
                                                            <div className={'wrraper__item_title'}>
                                                                {
                                                                    dataForm[item].title !== "" &&
                                                                    dataForm[item].title !== " " &&
                                                                    dataForm[item].title !== undefined &&
                                                                    dataForm[item].title !== null &&
                                                                    <div className={"show__item_title"}>
                                                                        {dataForm[item].title}
                                                                    </div>
                                                                }
                                                                <div className={"show__type-content"}>گالری تصویر</div>
                                                            </div>
                                                            <Operation type={'images'} id={item}
                                                                       idContent={dataForm[item].id}/>
                                                            <div
                                                                className={"wrapper__gallery_img d-flex flex-wrap"}>
                                                                {
                                                                    dataForm[item].id.map((itemFiles, index) => (
                                                                        <div key={index}
                                                                             className={"part__gallery_img"}>
                                                                            <img
                                                                                alt="not found"
                                                                                width={"250px"}
                                                                                src={dataForm[item].path[itemFiles]}
                                                                            />
                                                                        </div>
                                                                    ))
                                                                }
                                                            </div>
                                                        </div>
                                                        :
                                                        <div
                                                            className={"item__content d-flex align-items-center flex-column "}>
                                                            <div className={'wrraper__item_title'}>
                                                                <div className={"show__type-content"}>گالری تصویر</div>
                                                            </div>
                                                            <Operation type={'images'} id={item}/>
                                                            <div className={"item__add-content"}
                                                                 onClick={() => Additem('images', item)}>
                                                                <MDBIcon className={"lableINput"} fas
                                                                         icon="images"/>
                                                                <p className={"lableINput"}>جهت اضافه کردن گالری
                                                                    تصاویر کلیک کنید</p>
                                                            </div>
                                                        </div>
                                                )}
                                                {itemString[0] === "audios" && (
                                                    dataForm[item] ?
                                                        <div id={`idContent_${dataForm[item].id}`}
                                                             className={"item__content d-flex align-items-center flex-column "}>
                                                            <div className={'wrraper__item_title'}>
                                                                {
                                                                    dataForm[item].title !== "" &&
                                                                    dataForm[item].title !== " " &&
                                                                    dataForm[item].title !== undefined &&
                                                                    dataForm[item].title !== null &&
                                                                    <div className={"show__item_title"}>
                                                                        {dataForm[item].title}
                                                                    </div>
                                                                }
                                                                <div className={"show__type-content"}>گالری صوت</div>
                                                            </div>
                                                            <Operation type={'audios'} id={item}
                                                                       idContent={dataForm[item].id}/>
                                                            {
                                                                dataForm[item].id.map((itemFiles, index) => (
                                                                    <div key={index}
                                                                         className={"part__gallery_audio mt-2"}>
                                                                        <ReactAudioPlayer
                                                                            src={dataForm[item].path[itemFiles]}
                                                                            controls
                                                                        />
                                                                    </div>

                                                                ))
                                                            }
                                                        </div>
                                                        :
                                                        <div
                                                            className={"item__content d-flex align-items-center flex-column "}>
                                                            <div className={'wrraper__item_title'}>
                                                                <div className={"show__type-content"}>گالری صوت</div>
                                                            </div>
                                                            <Operation type={'audios'} id={item}/>
                                                            <div className={"item__add-content"}
                                                                 onClick={() => Additem('audios', item)}>
                                                                <MDBIcon className={"lableINput"} fas
                                                                         icon="voicemail"/>
                                                                <p className={"lableINput"}>جهت اضافه کردن گالری صدا
                                                                    کلیک کنید</p>
                                                            </div>
                                                        </div>
                                                )}
                                            </div>
                                        })
                                    }
                                </div>
                                <div className={"wrapper__footer-content d-flex flex-row-reverse"}>
                                    <MDBBtn className={'me-1 btn__next'} onClick={() => Next()}>
                                        <span>تایید</span>
                                    </MDBBtn>
                                    <MDBBtn className={'mx-2 ml-2  btn__back'} color='tertiary' rippleColor='light'
                                            onClick={() => Previous()}>
                                        <span>قبل</span>
                                    </MDBBtn>
                                </div>
                            </div>

                            <Modal/>
                        </div>
                    </div>
                    <div className={`wrapper__alarm_modal ${dataAlarm.length !== 0 ? 'show' : 'hide'}`}>
                        <div className={"item__alarm_modal"}>
                            <div className={"part__title"}>
                                <h4>آیا از حذف مطمئن هستید ؟</h4>
                            </div>
                            <div className={"operation__alarm_modal d-flex justify-content-between mt-5"}>
                                <MDBBtn
                                    disabled={statusLoaderinPage[0] === "removeContent" && statusLoaderinPage[1] === true && "disabled"}
                                    color='warning'
                                    color={"danger"} onClick={() => removeItem()}
                                >
                                    {
                                        statusLoaderinPage[0] === "removeContent" &&
                                        statusLoaderinPage[1] === true ?
                                            <span className={"button--loading"}>بله حذف کن</span>
                                            :
                                            "بله حذف کن"
                                    }

                                </MDBBtn>
                                <MDBBtn color='secondary' onClick={() => setDataAlarm([])}>انصراف</MDBBtn>
                            </div>
                        </div>
                    </div>
                </div>
                :
                <Loader/>
            }

        </>
    );
};

export default ManagerContent;