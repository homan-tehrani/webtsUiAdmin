import React, { useEffect, useState } from "react";
import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBIcon,
  MDBInput,
} from "mdb-react-ui-kit";
import Upload from "../UploadFile/UploadFile";
import { useCountState } from "../../../../providers/CountProvider";
import { ApiContentnative } from "../../../Api/Api";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import CkEditor from "../UploadFile/CKEditorCustom";
import TransferUnits from "../Form/TransferUnits";
import ContentApproval from "../Form/ContentApproval";
import AcceopContent from "../Form/AcceopContent";

const Modal = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("TOKEN");
  const [file, setFile] = useState(null);
  const handleChange = (file) => {
    setFile(file);
  };
  const [statusLoaderinPage, setStatusLoaderinPage] = useState([
    "removeContent",
    false,
  ]);
  const {
    stateDataForm,
    stateModalContent,
    stateItemLiset,
    stateIdData,
    stateSingleDataContent,
  } = useCountState();
  const [singleDataContent, setSingleDataContent] = stateSingleDataContent;
  const [idData, setIdData] = stateIdData;
  const [dataText, setDataText] = useState([]);
  const [dataForm, setDataForm] = stateDataForm;
  const [sizeModal, setSizeModal] = useState("");
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [errorItem, setErrorItem] = useState([]);
  const [itemForm, setitemForm] = useState({
    title: "",
    tagHed: "1",
    text: "",
    image: [],
    audio: "",
    images: [],
    audios: [],
  });
  useEffect(() => {
    if (itemLiset[0] === "audios") {
      setSizeModal("xl");
    } else if (itemLiset[0] === "text") {
      setSizeModal("fullscreen");
    } else if (itemLiset[0] === "audio") {
      setSizeModal("lg");
    } else {
      setSizeModal("lg");
    }
    if (itemLiset[2] === "edit" && itemLiset[0] === "title") {
      if (dataForm[itemLiset[1][0]])
        if (dataForm[itemLiset[1][0]].value)
          setitemForm({
            title: dataForm[itemLiset[1][0]].value,
            tagHed: dataForm[itemLiset[1][0]].tag,
          });
    }
    if (itemLiset[2] === "edit" && itemLiset[0] === "text") {
      if (dataForm[itemLiset[1][0]])
        if (dataForm[itemLiset[1][0]].value)
          setitemForm({
            text: dataForm[itemLiset[1][0]].value,
          });
      var config = {
        method: "get",
        url: `${ApiContentnative}api/v1/content/admin/blockItem/?blockId=${
          itemLiset[1][0]?.split("_")[1]
        }`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      axios(config)
        .then(function (res) {
          if (res.data.code === 200) {
            setDataText(res.data.data.items.description);
          }
        })
        .catch(function (error) {
          console.log(error);
        });
    }
  }, [itemLiset]);
  const AddForm = (e) => {
    setitemForm({
      ...itemForm,
      [e.target.name]: e.target.value,
    });
  };
  const toggleShow = () => {
    setErrorItem([]);
    setitemForm({
      title: "",
      tagHed: "1",
      text: "",
      image: [],
      audio: "",
      images: [],
      audios: [],
    });
    setSingleDataContent([]);
    setToggleModalContent(false);
  };
  const SendData = (dataItem, type, id) => {
    if (itemLiset[2] === "add") {
      const idType = id[0]?.split("_");
      var dataJson = new FormData();
      var jsonData;
      if (type === "title") {
        dataJson.append("blockId ", idType[1]);
        dataJson.append("title", dataItem[0]);
        dataJson.append("size", dataItem[1]);
        jsonData = {
          key: id,
          title: null,
          value: dataItem[0],
          tag: dataItem[1],
        };
      } else if (type === "text") {
        dataJson.append("blockId ", idType[1]);
        dataJson.append("description", dataItem);
        jsonData = { key: id, title: null, value: dataItem, tag: "" };
      }
      setStatusLoaderinPage(["cerateContent", true]);
      var config = {
        method: "put",
        url: `${ApiContentnative}api/v1/content/admin/addItemContent/?contentId=${idData}`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: dataJson,
      };

      axios(config)
        .then(function (res) {
          if (res.data.code === 200) {
            toast.success("محتوا با موفقیت ذخیره شد.");
            jsonData = {
              ...jsonData,
              idItem: res.data.data.id,
            };
            setDataForm({
              ...dataForm,
              [id]: jsonData,
            });
            setitemForm({
              title: "",
              tagHed: "1",
              text: "",
              image: [],
              audio: "",
              images: [],
              audios: [],
            });
            setStatusLoaderinPage(["cerateContent", false]);
            setToggleModalContent(!toggleModalContent);
            setErrorItem([]);
          } else if (res.data.code === 402) {
            navigate("/Login");
          } else {
            toast.error(res.data.message);
          }
        })
        .catch(function (error) {
          setStatusLoaderinPage(["cerateContent", false]);
          toast.error(error.data.message);
          console.log(error);
        });
    } else if (itemLiset[2] === "edit") {
      var dataJson = new FormData();
      var jsonData;
      var url;
      if (type === "title") {
        dataJson.append("title", dataItem[0]);
        dataJson.append("size", dataItem[1]);
        dataJson.append("id", itemLiset[1][1]);
        jsonData = { key: id, value: dataItem[0], tag: dataItem[1] };
        url = "api/v1/content/admin/editeTitle/";
      } else if (type === "text") {
        dataJson.append("description", dataItem);
        dataJson.append("id", itemLiset[1][1]);
        jsonData = { key: id, value: dataItem, tag: "" };
        url = "api/v1/content/admin/editeText/";
      }
      setStatusLoaderinPage(["cerateContent", true]);
      var config = {
        method: "put",
        url: `${ApiContentnative}${url}`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: dataJson,
      };

      axios(config)
        .then(function (res) {
          if (res.data.code === 200) {
            toast.success("محتوا با موفقیت ذخیره شد.");
            jsonData = {
              ...jsonData,
              idItem: itemLiset[1][1],
            };
            setDataForm({
              ...dataForm,
              [itemLiset[1][0]]: jsonData,
            });
            setitemForm({
              title: "",
              tagHed: "1",
              text: "",
              image: [],
              audio: "",
              images: [],
              audios: [],
            });
            setStatusLoaderinPage(["cerateContent", false]);
            setToggleModalContent(!toggleModalContent);
            setErrorItem([]);
          } else if (res.data.code === 402) {
            navigate("/Login");
          } else {
            toast.error(res.data.message);
          }
        })
        .catch(function (error) {
          setStatusLoaderinPage(["cerateContent", false]);
          toast.error(error?.data?.message);
          console.log(error);
        });
    }
  };
  const handleClick = (type, id) => {
    var jsonData;
    if (type === "title") {
      if (itemForm["title"] === "") {
        setErrorItem([type]);
      } else {
        var data = [itemForm["title"], itemForm["tagHed"]];
        SendData(data, "title", id);
      }
    }
    if (type === "text") {
      if (itemForm["text"] === "") {
        setErrorItem([type]);
      } else {
        SendData(itemForm["text"], "text", id);
      }
    }
    if (type === "image") {
      if (itemForm["image"] === "") {
        setErrorItem([type]);
      } else {
        jsonData = { key: id, value: itemForm["image"], tag: "" };
      }
    }
  };
  const handleCkEditor = (e) => {
    setitemForm({
      ...itemForm,
      text: e,
    });
  };
  const RemoveBlock = () => {
    setStatusLoaderinPage(["removeContent", true]);
    if (itemLiset[0] === "images" && itemLiset[0] === "audios") {
      var config = {
        method: "delete",
        url: `${ApiContentnative}api/v1/content/admin/contentItemDelete/delete/`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: {
          itemId: itemLiset[1][1],
          blockId: itemLiset[1][0]?.split("_")[1],
        },
      };
      axios(config)
        .then(function (res) {
          setStatusLoaderinPage(["removeContent", false]);
          if (res.data.code === 200) {
            toast.success("محتوا با موفقیت حذف شد.");
            // setListContentType((listContentType) =>
            //     listContentType.filter(
            //         (listContentType) => listContentType !== id
            //     )
            // )
          } else {
            toast.error(res.data.message);
          }
        })
        .catch(function (error) {
          setStatusLoaderinPage(["removeContent", false]);
          console.log(error);
        });
    } else {
      var config = {
        method: "delete",
        url: `${ApiContentnative}api/v1/content/admin/deleteContentBlock/?blockId=${
          itemLiset[1][0]?.split("_")[1]
        }`,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      axios(config)
        .then(function (res) {
          setStatusLoaderinPage(["removeContent", false]);
          if (res.data.code === 200) {
            setToggleModalContent(false);
            toast.success("بلاک با موفقیت حذف شد.");
            // setListContentType((listContentType) =>
            //     listContentType.filter(
            //         (listContentType) => listContentType !== id
            //     )
            // )
          } else {
            toast.error(res.data.message);
          }
        })
        .catch(function (error) {
          setStatusLoaderinPage(["removeContent", false]);
          console.log(error);
        });
    }
  };
  return (
    <>
      <MDBModal staticBackdrop tabIndex="-1" show={toggleModalContent}>
        <MDBModalDialog size={sizeModal} scrollable>
          <MDBModalContent>
            <MDBModalHeader>
              <MDBModalTitle>
                {itemLiset[0] === "title" && (
                  <span className="text-white">تیتر</span>
                )}
                {itemLiset[0] === "remove" && (
                  <span className="text-white">حذف بلاک محتوا</span>
                )}
                {itemLiset[0] === "text" && (
                  <span className="text-white">متن</span>
                )}
                {itemLiset[0] === "image" && (
                  <span className="text-white">تصویر</span>
                )}
                {itemLiset[0] === "images" && (
                  <span className="text-white">گالری تصاویر</span>
                )}
                {itemLiset[0] === "audio" && (
                  <span className="text-white">صدا</span>
                )}
                {itemLiset[0] === "audios" && (
                  <span className="text-white">گالری صدا</span>
                )}
                {itemLiset[0] === "video" && (
                  <span className="text-white">ویدیو</span>
                )}
                {itemLiset[0] === "videos" && (
                  <span className="text-white"> ویدیو</span>
                )}
                {itemLiset[0] === "TransferUnits" && (
                  <span className="text-white">انتقال به واحدها</span>
                )}
                {itemLiset[0] === "ContentApproval" && (
                  <span className="text-white">تایید محتوا</span>
                )}
                {itemLiset[0] === "AcceopContent" && (
                  <span className="text-white">پذیرفتن محتوا</span>
                )}
              </MDBModalTitle>
            </MDBModalHeader>
            <MDBModalBody className={"p-0"}>
              {itemLiset[0] === "title" && (
                <>
                  <div className={"d-flex form__title"}>
                    <div className={"wrapper__form-title"}>
                      <MDBInput
                        label="تیتر را وارد کنید"
                        id={"title"}
                        type={"text"}
                        name={"title"}
                        value={itemForm["title"]}
                        className={`${
                          errorItem.length !== 0 ? "error_input" : ""
                        }`}
                        onChange={(e) => AddForm(e)}
                      />

                      <p className={"error_message"}>
                        {errorItem.map((item, index) => {
                          return item === "title" && "عنوان الزامی است";
                        })}
                      </p>
                    </div>
                    <div className={"w-50"}>
                      <select
                        onChange={(e) => AddForm(e)}
                        id={"select__head"}
                        className="tagHed"
                        name={"tagHed"}
                        aria-label="Default select example"
                        value={itemForm["tagHed"]}
                      >
                        <option id={"h1"} value={"1"}>
                          اندازه 1
                        </option>
                        <option id={"h2"} value={"2"}>
                          اندازه 2
                        </option>
                        <option id={"h3"} value={"3"}>
                          اندازه 3
                        </option>
                        <option id={"h4"} value={"4"}>
                          اندازه 4
                        </option>
                        <option id={"h5"} value={"5"}>
                          اندازه 5
                        </option>
                        <option id={"h6"} value={"6"}>
                          اندازه 6
                        </option>
                      </select>
                      <p className={"error_message"}></p>
                    </div>
                  </div>
                  <div
                    className={
                      "modal-footer d-flex justify-content-center mt-3"
                    }
                  >
                    <MDBBtn
                      disabled={
                        statusLoaderinPage[0] === "cerateContent" &&
                        statusLoaderinPage[1] === true &&
                        "disabled"
                      }
                      id={"save"}
                      color="success"
                      onClick={() => handleClick(itemLiset[0], itemLiset[1])}
                    >
                      {statusLoaderinPage[0] === "cerateContent" &&
                      statusLoaderinPage[1] === true ? (
                        <span className={"button--loading"}></span>
                      ) : (
                        "ذخیره"
                      )}
                    </MDBBtn>
                    <MDBBtn
                      id={"close"}
                      color="white"
                      onClick={() => toggleShow()}
                    >
                      انصراف
                    </MDBBtn>
                  </div>
                </>
              )}
              {itemLiset[0] === "text" && (
                <div
                  className={
                    "part__ckeditor d-flex align-items-end flex-column w-100 h-100"
                  }
                >
                  <div className={"wrapper__ckeditor_item"}>
                    <CkEditor
                      handleChange={handleCkEditor}
                      id={idData}
                      data={itemForm["text"]}
                    />
                    <p className={"error_message"}>
                      {errorItem.map((item, index) => {
                        return item === "text" && "توضیحات الزامی است";
                      })}
                    </p>
                  </div>
                  <div
                    className={
                      "modal-footer d-flex justify-content-center mt-auto "
                    }
                  >
                    <MDBBtn
                      disabled={
                        singleDataContent[0] === "statusUploadImg" &&
                        singleDataContent[1] === true &&
                        "disabled"
                      }
                      id={"save"}
                      color="success"
                      onClick={() => handleClick(itemLiset[0], itemLiset[1])}
                    >
                      {singleDataContent[0] === "statusUploadImg" &&
                      singleDataContent[1] === true ? (
                        <span className={"button--loading"}></span>
                      ) : (
                        "ذخیره"
                      )}
                    </MDBBtn>
                    <MDBBtn
                      id={"close"}
                      color="white"
                      onClick={() => toggleShow()}
                    >
                      انصراف
                      <MDBIcon fas icon="times" />
                    </MDBBtn>
                  </div>
                </div>
              )}
              {itemLiset[0] === "image" && <Upload type={"image"} />}
              {itemLiset[0] === "images" && <Upload type={"images"} />}
              {itemLiset[0] === "audio" && <Upload type={"audio"} />}
              {itemLiset[0] === "audios" && <Upload type={"audios"} />}
              {itemLiset[0] === "video" && <Upload type={"video"} />}
              {itemLiset[0] === "videos" && <Upload type={"videos"} />}
              {itemLiset[0] === "TransferUnits" && <TransferUnits />}
              {itemLiset[0] === "ContentApproval" && <ContentApproval />}
              {itemLiset[0] === "AcceopContent" && <AcceopContent />}
              {itemLiset[0] === "remove" && (
                <div className={"item__alarm__remove-modal"}>
                  <div className={"part__title"}>
                    <h4>آیا از حذف مطمئن هستید ؟</h4>
                  </div>
                  <div
                    className={
                      "modal-footer d-flex justify-content-center mt-3"
                    }
                  >
                    <MDBBtn
                      disabled={
                        statusLoaderinPage[0] === "removeContent" &&
                        statusLoaderinPage[1] === true &&
                        "disabled"
                      }
                    //   color="warning"
                      color="danger"
                      onClick={() => RemoveBlock()}
                    >
                      {statusLoaderinPage[0] === "removeContent" &&
                      statusLoaderinPage[1] === true ? (
                        <span className={"button--loading"}></span>
                      ) : (
                        "بله حذف کن"
                      )}
                    </MDBBtn>
                    <MDBBtn
                      id={"close"}
                      color="white"
                      onClick={() => toggleShow()}
                    >
                      انصراف
                    </MDBBtn>
                  </div>
                </div>
              )}
            </MDBModalBody>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};
export default Modal;
