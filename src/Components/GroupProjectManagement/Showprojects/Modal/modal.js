import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBIcon,
  MDBInput,
  MDBTextArea,
  MDBFile,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../../providers/CountProvider";
import { ApiProject } from "../../../Api/Api";
const Modal = (props) => {
  const token = localStorage.getItem("TOKEN");
  const {
    stateDataForm,
    stateModalContent,
    stateItemLiset,
    stateIdData,
    stateSingleDataContent,
  } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [sizeModal, setSizeModal] = useState("");
  const [updata, setUpdata] = useState({});

  useEffect(() => {
    if (itemLiset[0] === "show") {
      setUpdata(itemLiset[1]);
    } else if (itemLiset[0] === "add-project") {
      setUpdata({
        name: "",
        persian_name: "",
        content_id: "",
        status: "",
        expireAt: "",
        tag_id: "",
        startAt: "",
        type: "",
        categoryType: "",
        manageUser_id: "",
        gitHubAddress: "",
        logUrl: "",
        devUrl: "",
        proUrl: "",
        gitToken: "",
        id: "",
      });
    }
  }, [itemLiset]);

  const handleChange = (e) => {
    setUpdata({
      ...updata,
      [e.target.name]: e.target.value,
    });
  };

  const editHandler = () => {
    const config = {
      method: "put",
      url: `${ApiProject}v1/project/projectAdminApi/editProjectAdmin/`,
      data: {
        name: updata.name,
        persian_name: updata.persian_name,
        content_id: updata.contentId,
        status: updata.status,
        expireAt: updata.expireAt,
        tag_id: updata.id,
        startAt: updata.startAt,
        type: parseInt(updata.type),
        categoryType: parseInt(updata.categoryType),
        manageUser_id: parseInt(updata.manageUser_id),
        gitHubAddress: updata.gitHubAddress,
        logUrl: updata.logUrl,
        devUrl: updata.devUrl,
        proUrl: updata.proUrl,
        gitToken: updata.gitToken,
        id: updata.id,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        toast.success(res.data.message);
      })
      .catch(function (error) {
        toast.error(error.response?.data?.message);
      });
  };

  const addHandler = () => {
    const config = {
      method: "post",
      url: `${ApiProject}v1/project/projectApi/addProject/`,
      data: {
        name: updata.name,
        persian_name: updata.persian_name,
        content_id: updata.contentId,
        type: parseInt(updata.type),
        categoryType: parseInt(updata.categoryType),
        manageUser_number: parseInt(updata.manageUser_id),
        gitHubAddress: updata.gitHubAddress,
        logUrl: updata.logUrl,
        devUrl: updata.devUrl,
        proUrl: updata.proUrl,
        gitToken: updata.gitToken,
        group_id: parseInt(itemLiset[1]),
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        toast.success(res.data.message);
      })
      .catch(function (error) {
        toast.error(error.response?.data?.message);
      });
  };

  return (
    <>
      <MDBModal staticBackdrop tabIndex="-1" show={toggleModalContent}>
        <MDBModalDialog scrollable size="lg">
          <MDBModalContent>
            <MDBModalHeader>
              <MDBModalTitle>
                <div>
                  {itemLiset[0] === "add-project"
                    ? "افزودن پروژه"
                    : itemLiset[0] === "show"
                    ? "مشاهده پروژه"
                    : "ویرایش پروژه"}
                </div>
              </MDBModalTitle>

              {itemLiset[0] === "show" && (
                <MDBBtn
                  color="warning"
                  className="mx-4"
                  size="sm"
                  onClick={() => setItemLiset(["edit-project", itemLiset[0]])}
                >
                  ویرایش
                </MDBBtn>
              )}
              <MDBBtn
                className="btn-close btn-close-white"
                color="none"
                onClick={() => setToggleModalContent(!toggleModalContent)}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              {itemLiset[0] === "add-project" && (
                <div className="pt-3">
                  <div className="d-flex w-100">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.name}
                        label="نام"
                        name="name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.persian_name}
                        label="نام فارسی پروژه"
                        name="persian_name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.manageUser_id}
                        label="نام  مدیر"
                        name="manageUser_id"
                        type="number"
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.gitToken}
                        label="توکن گیت"
                        name="gitToken"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.devUrl}
                        label="آدرس دیباگ"
                        name="devUrl"
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.logUrl}
                        label="آدرس لاگ"
                        name="logUrl"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.proUrl}
                        label="آدرس محصول"
                        name="proUrl"
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 my-3">
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1"
                      aria-label="Default select example"
                      name="status"
                    >
                      <option
                        className=" bg-secondary"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        وضعیت
                      </option>
                      <option value={0}>غیرفعال</option>
                      <option value={1}>فعال</option>
                    </select>
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1"
                      aria-label="نوع استک"
                      name="categoryType"
                    >
                      <option
                        className=" bg-secondary "
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        نوع استک
                      </option>
                      <option value={1}>backend</option>
                      <option value={2}>frontend</option>
                    </select>
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1"
                      aria-label="نوع گروه"
                      name="type"
                    >
                      <option
                        className="bg-secondary"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        نوع گروه
                      </option>
                      <option value={0}>django</option>
                      <option value={1}>fast api</option>
                      <option value={2}>laravel</option>
                      <option value={3}>react</option>
                      <option value={4}>flutter</option>
                    </select>
                  </div>

                  <MDBInput
                    className="mb-3"
                    onChange={(e) => handleChange(e)}
                    value={updata.gitHubAddress}
                    label="آدرس گیت "
                    name="gitHubAddress"
                    type="text"
                  />
                  <div className="d-flex mb-2">
                    <label className="col-2 my-auto ms-2">
                      لوگو گروه جریانی
                    </label>
                    <MDBFile className=" rounded-5 " />
                  </div>
                  <MDBTextArea
                    onChange={(e) => handleChange(e)}
                    value={updata.description}
                    label="توضیحات"
                    name="description"
                    rows={3}
                  />
                </div>
              )}
              {itemLiset[0] === "show" && (
                <div className="pt-3">
                  <div className="d-flex w-100">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.name ? updata.name : ""}
                        label="نام"
                        name="name"
                        type="text"
                        disabled
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.persian_name ? updata.persian_name : ""}
                        label="نام فارسی پروژه"
                        name="persian_name"
                        type="text"
                        disabled
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.manageUser_id ? updata.manageUser_id : ""}
                        label="نام مدیر"
                        name="manageUser_id"
                        type="number"
                        disabled
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.gitToken ? updata.gitToken : ""}
                        label="توکن گیت"
                        name="gitToken"
                        type="text"
                        disabled
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.devUrl ? updata.devUrl : ""}
                        label="آدرس دیباگ"
                        name="devUrl"
                        type="text"
                        disabled
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.logUrl ? updata.logUrl : ""}
                        label="آدرس لاگ"
                        name="logUrl"
                        type="text"
                        disabled
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.proUrl ? updata.proUrl : ""}
                        label="آدرس محصول"
                        name="proUrl"
                        type="text"
                        disabled
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 my-3">
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1"
                      aria-label="Default select example"
                      name="status"
                      disabled
                    >
                      <option
                        className=" bg-secondary"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        وضعیت
                      </option>
                      <option value={0} selected={itemLiset[1].status == 0}>
                        غیرفعال
                      </option>
                      <option value={1} selected={itemLiset[1].status == 1}>
                        فعال
                      </option>
                    </select>
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1"
                      aria-label="نوع استک"
                      name="categoryType"
                      disabled
                    >
                      <option
                        className=" bg-secondary "
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        نوع استک
                      </option>
                      <option
                        value={1}
                        selected={itemLiset[1].categoryType == 1}
                      >
                        backend
                      </option>
                      <option
                        value={2}
                        selected={itemLiset[1].categoryType == 2}
                      >
                        frontend
                      </option>
                    </select>
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1"
                      aria-label="نوع گروه"
                      name="type"
                      disabled
                    >
                      <option
                        className="bg-secondary"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        نوع گروه
                      </option>
                      <option
                        value={0}
                        selected={itemLiset[1].categoryType == 0}
                      >
                        django
                      </option>
                      <option
                        value={1}
                        selected={itemLiset[1].categoryType == 1}
                      >
                        fast api
                      </option>
                      <option
                        value={2}
                        selected={itemLiset[1].categoryType == 2}
                      >
                        laravel
                      </option>
                      <option
                        value={3}
                        selected={itemLiset[1].categoryType == 3}
                      >
                        react
                      </option>
                      <option
                        value={4}
                        selected={itemLiset[1].categoryType == 4}
                      >
                        flutter
                      </option>
                    </select>
                  </div>

                  <MDBInput
                    className="mb-3"
                    onChange={(e) => handleChange(e)}
                    value={updata.gitHubAddress ? updata.gitHubAddress : ""}
                    label="آدرس گیت "
                    name="gitHubAddress"
                    type="text"
                    disabled
                  />
                  <div className="d-flex mb-2">
                    <label className="col-2 my-auto ms-2">
                      لوگو گروه جریانی
                    </label>
                    <MDBFile className=" rounded-5 " disabled />
                  </div>
                  <MDBTextArea
                    onChange={(e) => handleChange(e)}
                    value={updata.description ? updata.description : ""}
                    label="توضیحات"
                    name="description"
                    rows={3}
                    disabled
                  />
                </div>
              )}
              {itemLiset[0] === "edit-project" && (
                <div className="pt-3">
                  <div className="d-flex w-100">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.name ? updata.name : ""}
                        label="نام"
                        name="name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.persian_name ? updata.persian_name : ""}
                        label="نام فارسی پروژه"
                        name="persian_name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.manageUser_id ? updata.manageUser_id : ""}
                        label="نام مدیر"
                        name="manageUser_id"
                        type="number"
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.gitToken ? updata.gitToken : ""}
                        label="توکن گیت"
                        name="gitToken"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.devUrl ? updata.devUrl : ""}
                        label="آدرس دیباگ"
                        name="devUrl"
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 mt-3">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.logUrl ? updata.logUrl : ""}
                        label="آدرس لاگ"
                        name="logUrl"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata.proUrl ? updata.proUrl : ""}
                        label="آدرس محصول"
                        name="proUrl"
                        type="text"
                      />
                    </div>
                  </div>
                  <div className="d-flex w-100 my-3">
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1"
                      aria-label="Default select example"
                      name="status"
                    >
                      <option
                        className=" bg-secondary"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        وضعیت
                      </option>
                      <option value={0} selected={itemLiset[1].status == 0}>
                        غیرفعال
                      </option>
                      <option value={1} selected={itemLiset[1].status == 1}>
                        فعال
                      </option>
                    </select>
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1"
                      aria-label="نوع استک"
                      name="categoryType"
                    >
                      <option
                        className=" bg-secondary "
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        نوع استک
                      </option>
                      <option
                        value={1}
                        selected={itemLiset[1].categoryType == 1}
                      >
                        backend
                      </option>
                      <option
                        value={2}
                        selected={itemLiset[1].categoryType == 2}
                      >
                        frontend
                      </option>
                    </select>
                    <select
                      onChange={(e) => handleChange(e)}
                      id={"select__filter"}
                      className="form-select ms-1"
                      aria-label="نوع گروه"
                      name="type"
                    >
                      <option
                        className="bg-secondary"
                        value={"DEFAULT"}
                        disabled="disabled"
                      >
                        نوع گروه
                      </option>
                      <option
                        value={0}
                        selected={itemLiset[1].categoryType == 0}
                      >
                        django
                      </option>
                      <option
                        value={1}
                        selected={itemLiset[1].categoryType == 1}
                      >
                        fast api
                      </option>
                      <option
                        value={2}
                        selected={itemLiset[1].categoryType == 2}
                      >
                        laravel
                      </option>
                      <option
                        value={3}
                        selected={itemLiset[1].categoryType == 3}
                      >
                        react
                      </option>
                      <option
                        value={4}
                        selected={itemLiset[1].categoryType == 4}
                      >
                        flutter
                      </option>
                    </select>
                  </div>

                  <MDBInput
                    className="mb-3"
                    onChange={(e) => handleChange(e)}
                    value={updata.gitHubAddress ? updata.gitHubAddress : ""}
                    label="آدرس گیت "
                    name="gitHubAddress"
                    type="text"
                  />
                  <div className="d-flex mb-2">
                    <label className="col-2 my-auto ms-2">
                      لوگو گروه جریانی
                    </label>
                    <MDBFile className=" rounded-5 " />
                  </div>
                  <MDBTextArea
                    onChange={(e) => handleChange(e)}
                    value={updata.description ? updata.description : ""}
                    label="توضیحات"
                    name="description"
                    rows={3}
                  />
                </div>
              )}
            </MDBModalBody>
            <MDBModalFooter>
              <>
                {itemLiset[0] === "add-project" && (
                  <MDBBtn onClick={addHandler}>ثبت</MDBBtn>
                )}
                {itemLiset[0] === "edit-project" && (
                  <MDBBtn onClick={editHandler}>ثبت</MDBBtn>
                )}
              </>

              <MDBBtn
                color="secondary"
                onClick={() => setToggleModalContent(!toggleModalContent)}
              >
                انصراف
              </MDBBtn>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default Modal;
