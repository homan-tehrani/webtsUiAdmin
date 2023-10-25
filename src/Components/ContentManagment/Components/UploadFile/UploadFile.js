import React, {useCallback, useRef, useState, useEffect} from 'react';
import ReactAudioPlayer from 'react-audio-player';
import axios, {CancelToken} from "axios";
import {toast} from 'react-toastify';
import loader from "../../../../Assets/image/loader.gif";
import {ApiContentnative} from '../../../Api/Api'
import {useCountState} from "../../../../providers/CountProvider";
import {
    MDBBtn,
    MDBIcon,
    MDBInput,
    MDBProgress,
    MDBProgressBar,
    MDBTable,
    MDBTableBody,
    MDBTableHead,
    MDBTooltip
} from 'mdb-react-ui-kit';
const UploadFile = (props) => {
    const token = localStorage.getItem('TOKEN')
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([])
    const {stateItemLiset, stateDataForm, stateModalContent, stateIdData} = useCountState()
    const [idData, setIdData] = stateIdData
    const [itemLiset, setItemLiset] = stateItemLiset
    const [dataForm, setDataForm] = stateDataForm
    const [toggleModalContent, setToggleModalContent] = stateModalContent
    const [getFile, setGetFile] = useState([])
    const [getDataFile, setGetDataFile] = useState([])
    const [idUpload, setIdUpload] = useState('')
    const [messageError, setMessageError] = useState('')
    const [showInput, setShowInput] = useState('')
    const [statusRespanse, setStatusRespanse] = useState(true)
    const [errorItem, setErrorItem] = useState("")
    const [linkVideo, setLinkVideo] = useState("")
    const cancelFileUpload = useRef(null);
    const [progress, setProgress] = useState(0);
    const [keyFile, setKeyFile] = useState(Math.random().toString(36));
    const [statusUpload, setStatusUpload] = useState(false);
    const [file, setFile] = useState([]);
    const [nameContent, setNameContent] = useState('');
    const qualityList =
        {
            '1': 'کیفیت 1080',
            '2': 'کیفیت 760',
            '3': 'کیفیت 480',
            '4': 'کیفیت 360'
        }
    const [qualityVideo, setQualityVideo] = useState('Default');
    var statusGallery = itemLiset[0] === "images" ? true : itemLiset[0] === "audios" ? true : itemLiset[0] === "videos" ? true : false
    var typeAction = ''
    if (itemLiset[0] === "images" || itemLiset[0] === "image") {
        typeAction = "image/*,"
    }
    if (itemLiset[0] === "video" || itemLiset[0] === "videos") {
        typeAction = "video/*,"
    }
    if (itemLiset[0] === "audio" || itemLiset[0] === "audios") {
        typeAction = 'audio/*'
    }

    const [errorMessage, setErrorMessage] = useState({
        "title": ""
    });
    const [formData, setFormData] = useState({});
    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    }
    const getResHandleClick = (res, file) => {
        var itemData
        if (res.data.code === 200) {
            toast.success("فایل با موفقیت ذخیره شد.");
            itemData = {"StatusFile": res.data.code, "File": file, "id": res.data.data.id}
            setStatusRespanse(false)

            if (!statusGallery)
                setGetDataFile(getDataFile => [itemData])
        } else {
            toast.error(res.data.message);
            setStatusRespanse(true)
            itemData = {
                "StatusFile": res.data.code,
                "File": file,
                "id": `unUpload_${Math.floor(Math.random() * 1000)}`
            }
            if (!statusGallery)
                setGetDataFile(getDataFile => [itemData])
        }
        if (statusGallery)
            setGetDataFile(getDataFile => [itemData, ...getDataFile])
        setErrorItem("")
    };
const uploadLink = (titleItem,dataUpload) => {
    var json = new FormData();
    json.append('type', itemLiset[0]);
    if (titleItem?.title !== undefined && titleItem?.title !== "")
        json.append('title', titleItem.title);
    json.append('weight', '1');
    json.append('link', linkVideo);
    json.append('path', '');
    json.append('blockId', itemLiset[1][0].split('_')[1]);
    json.append('isGallery', "1");
    var config = {
        method: 'put',
        url: `${ApiContentnative}api/v1/content/admin/addItemContent/?contentId=${idData}`,
        data: json,
        headers: {
            'Authorization': `Bearer ${token}`
        }
    }
    setStatusLoaderinPage(["cerateContent", true])
    console.log("WWWWWWWW")
    axios(config)
        .then(function (res) {
            setStatusUpload(false)
            setStatusLoaderinPage(["cerateContent", false])
            if (res.data.code === 200) {
                setStatusUpload(true)
                res.data.data['StatusFile'] = 200;

                if (itemLiset[0] === "videos") {
                    console.log(dataUpload)
                    if (dataUpload.length !== 0) {
                        var itemEdit1 = dataUpload
                        itemEdit1['id'].push(res.data.data.id)
                        itemEdit1['title'] = titleItem.title
                        itemEdit1['name'] = {...itemEdit1['name'], [res.data.data.id]: res.data.data.name}
                        itemEdit1['path'] = {...itemEdit1['path'], [res.data.data.id]: res.data.data.path}
                        itemEdit1['link'] = {...itemEdit1['link'], [res.data.data.id]: res.data.data.link}
                        itemEdit1['quality'] = {...itemEdit1['quality'], [res.data.data.id]: res.data.data.quality}
                        setGetDataFile(itemEdit1);
                    } else {
                        var itemEdit2 = res.data.data
                        itemEdit2['id'] = [itemEdit2.id]
                        itemEdit2['title'] = titleItem.title
                        itemEdit2['quality'] = {[itemEdit2.id]: itemEdit2.quality}
                        itemEdit2['name'] = {[itemEdit2.id]: itemEdit2.name}
                        itemEdit2['link'] = {[itemEdit2.id]: itemEdit2.link}
                        itemEdit2['path'] = {[itemEdit2.id]: itemEdit2.path}
                        setGetDataFile(itemEdit2);
                    }
                } else {
                    setGetDataFile(res.data.data);
                }
            }
            setFile([])
        })
        .catch(function (error) {
            setStatusUpload(false)
            setStatusLoaderinPage(["cerateContent", false])
            if (error.name === "CanceledError") {
                toast.error(error.message)
                setProgress(0)
                setKeyFile(Math.random().toString(36))
            }
            setFile([])
        });
}
    const uploadImage = (file, updateProgress, statusUpload, titleItem, dataUpload) => {
        setProgress(0)
        var json = new FormData();
        json.append("path", file);
        json.append('type', itemLiset[0]);
        if (titleItem?.title !== undefined && titleItem?.title !== "")
            json.append('title', titleItem.title);
        json.append('weight', '1');
        json.append('link', linkVideo);
        json.append('blockId', itemLiset[1][0].split('_')[1]);
        json.append('isGallery', itemLiset[0] === "images" ? "1" : itemLiset[0] === "audios" ? "1" : itemLiset[0] === "videos" ? "1" : false);
        statusUpload(false)
        var config = {
            method: 'put',
            url: `${ApiContentnative}api/v1/content/admin/addItemContent/?contentId=${idData}`,
            data: json,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            onUploadProgress: progressEvent => {
                console.log(progressEvent)
                let percentComplete = progressEvent.loaded / progressEvent.total
                percentComplete = parseInt(percentComplete * 100);
                updateProgress(percentComplete);
            },
            cancelToken: new CancelToken(
                cancel => (cancelFileUpload.current = cancel)
            )
        }
        setStatusLoaderinPage(["cerateContent", true])
        axios(config)
            .then(function (res) {
                setStatusUpload(false)
                setStatusLoaderinPage(["cerateContent", false])
                if (res.data.code === 200) {
                    setLinkVideo('')
                    setStatusUpload(true)
                    res.data.data['StatusFile'] = 200;
                    if (itemLiset[0] === "images" || itemLiset[0] === "audios" || itemLiset[0] === "videos") {
                        if (dataUpload.length !== 0) {
                            var itemEdit1 = dataUpload
                            itemEdit1['id'].push(res.data.data.id)
                            itemEdit1['title'] = titleItem.title
                            itemEdit1['name'] = {...itemEdit1['name'], [res.data.data.id]: res.data.data.name}
                            itemEdit1['path'] = {...itemEdit1['path'], [res.data.data.id]: res.data.data.path}
                            itemEdit1['quality'] = {...itemEdit1['quality'], [res.data.data.id]: res.data.data.quality}
                            itemEdit1['link'] = {...itemEdit1['link'], [res.data.data.id]: res.data.data.link}
                            setGetDataFile(itemEdit1);
                        } else {
                            var itemEdit2 = res.data.data
                            itemEdit2['id'] = [itemEdit2.id]
                            itemEdit2['title'] = titleItem.title
                            itemEdit2['quality'] = {[itemEdit2.id]: itemEdit2.quality}
                            itemEdit2['name'] = {[itemEdit2.id]: itemEdit2.name}
                            itemEdit2['path'] = {[itemEdit2.id]: itemEdit2.path}
                            itemEdit2['link'] = {[itemEdit2.id]: itemEdit2.link}
                            setGetDataFile(itemEdit2);
                        }
                    } else {
                        setGetDataFile(res.data.data);
                    }
                }
                setFile([])
            })
            .catch(function (error) {
                setStatusUpload(false)
                setStatusLoaderinPage(["cerateContent", false])
                if (error.name === "CanceledError") {
                    toast.error(error.message)
                    setProgress(0)
                    setKeyFile(Math.random().toString(36))
                }
                setFile([])
            });
    }
    const ValidationInput = () => {
        const statusValid = [true, true]
        if (itemLiset[0] === "videos")
            if (qualityVideo === 'Default') {
                statusValid[0] = false
            }
        if (nameContent === '') {
            statusValid[1] = false
        }
        let checker = arr => arr.every(v => v === true);
        if (checker(statusValid)) {
            return true
        } else {
            if (itemLiset[0] === "videos") {
                toast.error("نام یا کیفیت ویدیو وارد نشده است")
            } else {
                toast.error("نام وارد نشده است")
            }
            return false
        }
    }
    const updateItemTitle = (id, name) => {
        if (ValidationInput()) {
            var dataItem = {block_id: parseInt(itemLiset[1][0].split("_")[1]), id: id, name: nameContent}
            if (itemLiset[0] === "videos")
                dataItem['quality'] = qualityVideo
            var config = {
                method: 'put',
                url: `${ApiContentnative}api/v1/content/admin/nameContentItem/`,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: dataItem
            };
            if (itemLiset[0] === "video" || itemLiset[0] === "image" || itemLiset[0] === "audio") {
                setStatusLoaderinPage(["sigleFile", true])
            } else {
                setStatusLoaderinPage(["cerateContent", true])
            }
            axios(config)
                .then(function (res) {
                    if (itemLiset[0] === "video" || itemLiset[0] === "image" || itemLiset[0] === "audio") {
                        setStatusLoaderinPage(["sigleFile", false])
                    } else {
                        setStatusLoaderinPage(["cerateContent", false])
                    }
                    if (res.data.code === 200) {
                        var itemData = getDataFile
                        if (typeof itemData.id === 'object') {
                            itemData.name[id] = nameContent
                            itemData.quality[id] = qualityVideo
                        } else {
                            itemData.name = nameContent
                            itemData.quality = qualityVideo
                        }
                        setGetDataFile(itemData)
                        setShowInput('')
                        setNameContent('')
                        setQualityVideo('')
                        toast.success(res.data.message)
                    } else {
                        toast.error(res.data.message)
                    }
                })
                .catch(function (error) {
                    if (itemLiset[0] === "video" || itemLiset[0] === "image" || itemLiset[0] === "audio") {
                        setStatusLoaderinPage(["sigleFile", false])
                    } else {
                        setStatusLoaderinPage(["cerateContent", false])
                    }
                });
        }
    }
    const cancelUpload = () => {
        if (cancelFileUpload.current) {
            cancelFileUpload.current("آپلود فایل متوقف شد");
            setFile([])
            setStatusUpload(false)
        }
    };
    const onUpload = useCallback((data, titleItem, dataUpload) => {
        uploadImage(data, setProgress, setStatusUpload, titleItem, dataUpload);
    }, []);

    const ShowFileItem = (id, getDataFile, getFileId) => {

        var jsonData = {
            "key": [itemLiset[1][0]],
            "path": getDataFile.path,
            "id": getDataFile.id,
            "title": formData.title,
            "name": getDataFile?.name,
            "link": getDataFile?.link,
            "quality": getDataFile?.quality,
            "tag": "",
            "idItem": getDataFile.id
        }
        setDataForm({
            ...dataForm,
            [id]: jsonData
        });
        setItemLiset([])
        setToggleModalContent(false)

    }
    const handelLinkVideo = (value) => {
      setLinkVideo(value)
    }
    const toggleShow = (type, id) => {
        setStatusUpload(false)
        setErrorItem("")
        cancelUpload()

        if (itemLiset[2] !== "edit") {
            if (getDataFile.length !== 0) {
                if (typeof getDataFile.id === 'object') {
                    for (var i = 0; i < getDataFile.id.length; i++) {
                        removeItemShow(getDataFile.id[i], "cancelUpload")
                    }
                } else {
                    removeItemShow(getDataFile.id, "cancelUpload")
                }
                setGetDataFile([])
                setProgress(0)
                return true
            }
        } else if (itemLiset[2] === "edit") {
            if (type === "images" || type === "audios" || type === "image") {
                if (getDataFile.length === 0) {
                    var item = itemLiset[1][0]
                    setDataForm(current => {
                        const copy = {...current};
                        delete copy[item];
                        return copy;
                    });
                } else {
                    ShowFileItem(id, getDataFile, itemLiset[1][0])
                }
            }
        }
        setFormData({"title": ""})
        setGetDataFile([])
        setFile([])
        setProgress(0)
        setStatusUpload(false)
        setItemLiset([])
        setToggleModalContent(false)

    }
    useEffect(() => {
        if (itemLiset[2] === "edit" && getDataFile.length !== 0) {
            setStatusUpload(true)
        }
        if (dataForm[itemLiset[1][0]]) {
            setGetDataFile({
                "id": dataForm[itemLiset[1][0]].id,
                "idItem": dataForm[itemLiset[1][0]].id,
                "type": dataForm[itemLiset[1][0]].type,
                "itemWeight": 1,
                "contentBlock_id": dataForm[itemLiset[1][0]].key[0].split("_")[1],
                "creator": 1,
                "name": dataForm[itemLiset[1][0]].name,
                "link": dataForm[itemLiset[1][0]].link,
                "quality": dataForm[itemLiset[1][0]].quality,
                "path": dataForm[itemLiset[1][0]].path
            })
            if (dataForm[itemLiset[1][0]].title)
                setFormData({title: dataForm[itemLiset[1][0]].title})
        } else {
            setGetDataFile([])
        }
    }, [props]);

    function arrayRemove(arr, value) {
        return arr.filter(function (geeks) {
            return geeks != value;
        });

    }

    const removeItemShow = (idItem, eventAacive = '') => {

        var config = {
            method: 'delete',
            url: `${ApiContentnative}api/v1/content/admin/contentItemDelete/`,
            headers: {
                'Authorization': `Bearer ${token}`
            },
            data: {"itemId": idItem, "blockId": itemLiset[1][0].split('_')[1]}
        };
        setStatusLoaderinPage(["cerateContent", true])
        axios(config)
            .then(function (res) {
                setStatusLoaderinPage(["cerateContent", false])
                if (res.data.code === 200) {
                    if (itemLiset[0] === "images" || itemLiset[0] === "audios" || itemLiset[0] === "videos") {
                        delete getDataFile.name[idItem]
                        delete getDataFile.path[idItem]
                        delete getDataFile.quality[idItem]
                        var items = getDataFile
                        items['id'] = arrayRemove(getDataFile.id, idItem)
                        if (items['id'].length === 0) {
                            setGetDataFile([])
                        } else {
                            setGetDataFile(items)
                        }
                        setFile([])
                    } else if (itemLiset[0] === "image" || itemLiset[0] === "audio" || itemLiset[0] === "video") {
                        setStatusUpload(false)
                        setGetDataFile([])
                    }

                    toast.success("فایل ها با موفقیت حذف شدند.");
                    for (var b = 0; b < getDataFile.length; b++) {
                        if (getDataFile[b].id === idItem) {
                            if (getDataFile.length === 1)
                                setGetDataFile([])
                            setGetDataFile(getDataFile.filter((el, i) => i !== b));
                        }
                    }
                    if (eventAacive === "cancelUpload") {
                        setToggleModalContent(false)
                        setGetDataFile([])
                        setItemLiset([])
                    }
                } else {
                    toast.error(res.data.message);
                }
            })
            .catch(function (error) {
                setStatusLoaderinPage(["cerateContent", false])
                toast.error("ایتم مورد نظر حذف نشد!");
            });
    }

    const handleClick = (type, id) => {
        setFile([])

        if (itemLiset[2] === "edit") {
console.log(getDataFile)
            if (getDataFile.length === 0) {
                var item = itemLiset[1][0]
                console.log(item)
                setDataForm(current => {
                    const copy = {...current};
                    delete copy[item];
                    return copy;
                });
            } else {
                ShowFileItem(id, getDataFile, itemLiset[1][0])
            }
            setItemLiset([])
            setToggleModalContent(false)

        } else {
            if (getDataFile.length === 0) {
                setErrorItem("فایل را اپلود کنید.")
            } else {
                if (statusUpload) {
                    setErrorItem("")
                    ShowFileItem(id, getDataFile, itemLiset[1][0])
                } else {
                    setErrorItem("فایل بارگزاری نشده است.")
                }
            }
        }
        setFormData({"title": ""})
        console.log(dataForm)
    }
    const ShowInputFile = (props) => {
        if ((itemLiset[0] === "audio" || itemLiset[0] === "image") && statusUpload === false && getDataFile.length === 0) {
            return <>
                <label htmlFor={"upload"} className={'w-100'}>
                    <div className={"wrapper__upload-file"}>
                        <div className={"part__img-file"}>
                            <MDBIcon fas icon="upload"/>
                        </div>
                        <div className={"info__upload-file"}>
                            <p>آپلود فایل</p>
                        </div>
                    </div>
                </label>
                <input style={{display: 'none'}}
                       accept={typeAction}
                       key={keyFile}
                       id="upload" name={"upload"} type="file"
                       onChange={(event) => {
                           onUpload(event.target.files[0], formData, props.formData)
                           setFile(event.target.files[0])
                       }}
                />
            </>
        }
        if (itemLiset[0] === "audios" || itemLiset[0] === "images") {
            return <>
                <label htmlFor={"upload"} className={'w-100'}>
                    <div className={"wrapper__upload-file"}>
                        <div className={"part__img-file"}>
                            <MDBIcon fas icon="upload"/>
                        </div>
                        <div className={"info__upload-file"}>
                            <p>آپلود فایل</p>
                        </div>
                    </div>
                </label>
                <input style={{display: 'none'}}
                       accept={typeAction}
                       key={keyFile}
                       id="upload" name={"upload"} type="file"
                       onChange={(event) => {
                           onUpload(event.target.files[0], formData, props.formData)
                           setFile(event.target.files[0])
                       }}
                />
            </>
        }
        if (itemLiset[0] === "videos" || itemLiset[0] === "video") {
            return <div className={"wrapper__upload_file w-100"}>
                        <label htmlFor={"upload"} className={'w-100'}>
                            <div className={"wrapper__upload-file"}>
                                <div className={"part__img-file"}>
                                    <MDBIcon fas icon="upload"/>
                                </div>
                                <div className={"info__upload-file"}>
                                    <p>آپلود فایل</p>
                                </div>
                            </div>
                        </label>
                        <input style={{display: 'none'}}
                               accept={typeAction}
                               key={keyFile}
                               id="upload" name={"upload"} type="file"
                               onChange={(event) => {
                                   onUpload(event.target.files[0], formData, props.formData)
                                   setFile(event.target.files[0])
                               }}/>
                    </div>
        }
    }
    const OperationTitle = (id, title) => {
        setNameContent(title)
        showInput === id ? setShowInput('') : setShowInput(id)
    }
    const ShowInputQuality = (item, name, quality) => {

        if (showInput === item) {
            setShowInput('')
            setQualityVideo('Default')
            setNameContent('')
        } else {
            setNameContent(name === null ? '' : name === undefined ? '' : name)
            setQualityVideo(quality === null ? '' : quality === undefined ? '' : quality)
            setShowInput(item)
        }
    }
    return (
        <div className='upload__file'>
            <div className={"addTitle"}>
                <MDBInput label={'عنوان بلاک را وارد کنید'} id='title' type='text'
                          name={"title"}
                          className={errorMessage.title ? "error_input" : ""}
                          value={formData.title ? formData.title : ''}
                          onChange={(e) => handleChange(e)}/>
                <p className={"error_message"}>{errorMessage.title ? errorMessage.title : ""}</p>
            </div>
            {getDataFile.length !== 0 && itemLiset[0] === "audio" &&
                <ReactAudioPlayer
                    src={getDataFile.length !== 0 && getDataFile.path}
                />
            }
            {statusLoaderinPage[0] === "cerateContent" && statusLoaderinPage[1] === true ?
                <div className={'wrapper__upload-file'}>
                    <div className={"wrapper__uplaodFile"}>
                        <img src={loader} alt="Loading ..."/>
                    </div>
                </div>
                :
                <div className={"d-flex align-items-center"}>
                    {
                        ((itemLiset[0] === 'videos') || ( itemLiset[0] === 'video')) &&
                        <div className={"wrapper__upload_link w-75 ml-2"}>
                            <div className={"d-flex"}>
                                <MDBInput label={'لینک ویدیو را وارد کنید.'} id='link' type='text'
                                          name={"link"}
                                          className={errorMessage.title ? "error_input" : ""}
                                          value={linkVideo ? linkVideo : ''}
                                          onChange={(e) => handelLinkVideo(e.target.value)}/>
                                <MDBBtn className={"mx-2"} onClick={()=>uploadLink(formData,getDataFile)}>آپلود</MDBBtn>
                            </div>
                        </div>
                    }
                    <ShowInputFile formData={getDataFile}/>
                </div>

            }
            {
                file.length !== 0 &&
                <div className={`part__action_upload `}>
                    <div className={"img__upload-file"}>
                        {
                            itemLiset[0] === "audio" &&
                            <MDBIcon far icon="file-audio"/>
                        }
                        {
                            itemLiset[0] === "audios" &&
                            <MDBIcon far icon="file-audio"/>
                        }
                        {
                            itemLiset[0] === "videos" &&
                            <MDBIcon far icon="file-video"/>
                        }
                        {
                            itemLiset[0] === "image" &&
                            <MDBIcon far icon="file-image"/>
                        }
                        {
                            itemLiset[0] === "images" &&
                            <MDBIcon far icon="file-image"/>
                        }
                        {/*<img src={URL.createObjectURL(file)} alt="img"/>*/}
                    </div>
                    <div className={'wrapper__progress'}>
                        <div className={'d-flex justify-content-between align-items-center'}>
                            <span>{file.name}</span>
                            <MDBIcon className={'cursor-pointer'} onClick={() => cancelUpload()} fas icon="times"/>
                        </div>
                        {file.size.toString().slice(0, -3)} بایت
                        <div className={'d-flex align-items-center'}>
                            <MDBProgress>
                                <MDBProgressBar bgColor={statusUpload ? 'success' : 'danger'}
                                                width={progress.toString()} valuemin={0} valuemax={100}/>
                            </MDBProgress>
                            <span>{progress}%</span>
                        </div>
                    </div>
                </div>
            }
            <span className={`${errorItem && "error_message"}`}>
                {errorItem && errorItem}
            </span>
            {

                getDataFile.length !== 0 &&
                statusGallery ?
                    <>
                        {
                            statusLoaderinPage[0] === "cerateContent" &&
                            statusLoaderinPage[1] === true ?
                                <div className={"loding_category"}><img src={loader} alt="Loading ..."/></div>
                                :
                                <MDBTable className={"mt-3"} striped>
                                    <MDBTableHead className={"wrapper__thead"}>
                                        <tr>
                                            <th scope="col">اسم فایل</th>
                                            <th scope="col">عنوان</th>
                                            <th scope="col text-center">
                                                {itemLiset[0] === "videos" ?
                                                    'کیفیت ویدیو'
                                                    :
                                                    'نمایش'
                                                }
                                            </th>
                                            <th scope="col">عملیات</th>
                                        </tr>
                                    </MDBTableHead>
                                    <MDBTableBody>

                                        {
                                            getDataFile.id.length !== 0 &&
                                            getDataFile.id.map((item, index) => (
                                                <tr key={index} className={"wrapper__tbody-body wrapper__items_file"}>
                                                    {console.log(getDataFile)}
                                                    <td className={"item__file"}>{getDataFile.path[item] !== null ? getDataFile.path[item].split("/")[getDataFile.path[item].split("/").length - 1] : getDataFile.link[item]}</td>
                                                    <td className={"item__file input__info_upload"}>
                                                        {showInput === item ?
                                                            <input
                                                                className={messageError === '' ? '' : 'error_border'}
                                                                onChange={(e) => setNameContent(e.target.value)}
                                                                value={nameContent === "" ? getDataFile.name[item] : nameContent}
                                                                type="text"/>
                                                            :
                                                            getDataFile.name[item]
                                                        }
                                                    </td>
                                                    <td className={"item__file"}>
                                                    {itemLiset[0] !== "images" ? itemLiset[0] === "audios" ?
                                                                <ReactAudioPlayer
                                                                    src={getDataFile.path[item]}
                                                                />
                                                                :
                                                                itemLiset[0] === "videos" && showInput === item ?
                                                                    <select
                                                                        onChange={(e) => setQualityVideo(e.target.value)}
                                                                        id={"quality"}
                                                                        name={"quality"}
                                                                        className={`form-select`}
                                                                        placeholder={"انتخاب کیفیت"}
                                                                        value={qualityVideo === 'Default' ? getDataFile.quality[item] : qualityVideo}
                                                                    >

                                                                        <option disabled={'disabled'} value={'Default'}>
                                                                            انتخاب کیفیت
                                                                        </option>
                                                                        <option value={'4'}>
                                                                            کیفیت 360
                                                                        </option>
                                                                        <option value={'3'}>
                                                                            کیفیت 480
                                                                        </option>
                                                                        <option value={'2'}>
                                                                            کیفیت 760
                                                                        </option>
                                                                        <option value={'1'}>
                                                                            کیفیت 1080
                                                                        </option>
                                                                    </select>
                                                                    :
                                                                    getDataFile.quality[item] !== null && getDataFile.quality[item] !== '' && qualityList[getDataFile.quality[item]]
                                                        :
                                                        <></>
                                                    }
                                                        </td>
                                                    <td className={"item__file part__remove_file"}>
                                                        <div className={'d-flex'}>
                                                            <div
                                                                className={"add__lable-item ripple btn btn-tertiary mx-2"}>
                                                                {showInput === item ?
                                                                    <button
                                                                        onClick={() => updateItemTitle(item, getDataFile.name[item])}>
                                                                        <MDBTooltip tag='a'
                                                                                    title="ذخیره عنوان و کیفیت ویدیو">
                                                                            <MDBIcon fas icon="check"/>
                                                                        </MDBTooltip>
                                                                    </button>
                                                                    :
                                                                    <MDBTooltip tag='a'
                                                                                title="ویرایش عنوان و کیفیت ویدیو">
                                                                        <MDBIcon far icon="edit"
                                                                                 className={'cursor-pointer'}
                                                                                 onClick={() => ShowInputQuality(item, getDataFile.name[item], getDataFile.quality[item])}/>
                                                                    </MDBTooltip>

                                                                }
                                                            </div>
                                                            <MDBBtn onClick={() => removeItemShow(item)}
                                                                    className='mx-2'
                                                                    color='tertiary'
                                                                    rippleColor='light'>
                                                                <MDBIcon fas icon="trash"/>
                                                            </MDBBtn>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        }
                                    </MDBTableBody>
                                </MDBTable>
                        }
                    </>
                    :
                    getDataFile.length !== 0 &&
                    <div className={"wrapper__single_file"}>
                        {statusLoaderinPage[0] === "sigleFile" && statusLoaderinPage[1] === true ?
                                <div className={"loding_category"}><img src={loader}
                                                                        alt="Loading ..."/>
                                </div>
                                :
                                <div className={"d-flex"}>
                                    {itemLiset[0] === "audio" &&
                                        <div
                                            className={"wrapper__info_img wrapper__info_voice"}>
                                            <MDBIcon fas icon="music"/>
                                        </div>

                                    }
                                    {itemLiset[0] === "image" &&
                                        <div className={"wrapper__info_img"} style={{
                                            backgroundImage: `url(${getDataFile.length !== 0 && getDataFile.path})`,
                                            backgroundSize: 'cover'
                                        }}>
                                        </div>
                                    }
                                    <div className={"part__info_file w-100"}>
                                        <div
                                            className={"d-flex  justify-content-between  align-items-center"}>
                                            <small
                                                className={"info__file_name"}>{getDataFile.path.split("/")[getDataFile.path.split("/").length - 1]}</small>
                                            <MDBBtn
                                                onClick={() => removeItemShow(getDataFile.id)}
                                                className='mx-2'
                                                color='tertiary' rippleColor='light'>
                                                <MDBIcon fas icon="times"/>
                                            </MDBBtn>
                                        </div>
                                        <div
                                            className={"d-flex  justify-content-between  align-items-center"}>
                                            <div className={"part__info_size"}>
                                                <small> {getDataFile.name}</small>
                                            </div>
                                            <div
                                                className={"part__info_upload d-flex align-items-center"}>
                                                <div className={"add__lable-item"}>
                                                    <MDBIcon far icon="edit"
                                                             className={'cursor-pointer'}
                                                             onClick={() => OperationTitle(getDataFile.id, getDataFile.name)}/>
                                                    <div className={"wrapper__lable-item "}
                                                         style={{display: showInput === getDataFile.id ? 'block' : 'none'}}>
                                                        <div
                                                            className={"d-flex align-items-center;"}>
                                                            <input
                                                                onChange={(e) => setNameContent(e.target.value)}
                                                                value={nameContent}
                                                                type="text"/>
                                                            <button
                                                                onClick={() => updateItemTitle(getDataFile.id, getDataFile.name)}>
                                                                <MDBIcon far icon="save"/>
                                                            </button>
                                                            <button
                                                                onClick={() => setShowInput('')}>
                                                                <MDBIcon fas icon="times"/>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                                <span>آپلود</span>
                                                {itemLiset[2] === "edit" ?
                                                        <MDBIcon fas icon="check-square"/>
                                                        :
                                                        getDataFile?.StatusFile === 200 ?
                                                            <MDBIcon fas icon="check-square"/> :
                                                            <MDBIcon fas icon="minus-square"/>
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>
                        }
                    </div>
            }
            <div className={"modal-footer d-flex justify-content-center mt-4"}>
                <MDBBtn
                    disabled={statusLoaderinPage[0] === "cerateContent" && statusLoaderinPage[1] === true && "disabled"}
                    id={'save'} color='success'
                    onClick={() => handleClick(itemLiset[0], itemLiset[1][0])}
                >
                    {
                        statusLoaderinPage[0] === "cerateContent" &&
                        statusLoaderinPage[1] === true ?
                            <span className={"button--loading"}></span>
                            :
                            "ذخیره"
                    }

                </MDBBtn>
                <MDBBtn id={'close'} color='white'
                        onClick={() => toggleShow(itemLiset[0], itemLiset[1][0])}>خروج
                </MDBBtn>
            </div>
        </div>
    )

}


export default UploadFile;