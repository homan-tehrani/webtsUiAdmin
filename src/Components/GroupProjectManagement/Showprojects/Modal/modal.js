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

function removeEmptyValues(obj) {
  for (let key in obj) {
    if (
      obj.hasOwnProperty(key) &&
      (obj[key] === null || obj[key] === undefined || obj[key] === "")
    ) {
      delete obj[key];
    }
  }
}

const Modal = () => {
  const token = localStorage.getItem("TOKEN");
  const { stateModalContent, stateItemLiset } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [updata, setUpdata] = useState({});


  useEffect(() => {
    if (itemLiset[0] === "show") {
      setUpdata(itemLiset[1]);
    } else if (itemLiset[0] === "add-project") {
      setUpdata({
        name: "",
        persian_name: "",
        manageUser_number: "",
        gitToken: "",
        devUrl: "",
        logUrl: "",
        proUrl: "",
        status: "",
        categoryType: "",
        type: "",
        gitHubAddress: "",
        description: "",
      });
    } else if (itemLiset[0] === "edit-project") {
      setUpdata({
        name: itemLiset[1].name,
        persian_name: itemLiset[1].persian_name,
        manageUser_number: itemLiset[1].manageUser_number,
        gitToken: itemLiset[1].gitToken,
        devUrl: itemLiset[1].devUrl,
        logUrl: itemLiset[1].logUrl,
        proUrl: itemLiset[1].proUrl,
        status: itemLiset[1].status,
        categoryType: itemLiset[1].categoryType,
        type: itemLiset[1].type,
        gitHubAddress: itemLiset[1].gitHubAddress,
        description: itemLiset[1].description,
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
    removeEmptyValues(updata);
    var form_data = new FormData();
    for (var key in updata) {
      if (key !== "manageUser_id") {
        form_data.append(key, updata[key]);
      }
    }
    form_data.append("id", itemLiset[1].id);

    const config = {
      method: "put",
      url: `${ApiProject}v1/project/projectAdminApi/editProjectAdmin/`,
      data: form_data,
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
    removeEmptyValues(updata);
    var form_data = new FormData();
    for (var key in updata) {
      form_data.append(key, updata[key]);
    }

    form_data.append("group_id", itemLiset[1]);
    const config = {
      method: "post",
      url: `${ApiProject}v1/project/projectApi/addProject/`,
      data: form_data,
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
                  onClick={() => setItemLiset(["edit-project", itemLiset[1]])}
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
                        value={updata.manageUser_number}
                        label="شماره  مدیر"
                        name="manageUser_number"
                        type="tel"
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
                    <label className="col-2 my-auto ms-2">لوگو پروژه</label>
                    <MDBFile
                      className=" rounded-5 "
                      name="image"
                      onChange={(e) => handleChange(e)}
                    />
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
                        value={
                          updata.manageUser_number
                            ? updata.manageUser_number
                            : ""
                        }
                        label="شماره مدیر"
                        name="manageUser_number"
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
                    <label className="col-2 my-auto ms-2">لوگو پروژه</label>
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
                      {console.log(updata)}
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
                        value={
                          updata.manageUser_number
                            ? updata.manageUser_number
                            : ""
                        }
                        label="شماره مدیر"
                        name="manageUser_number"
                        type="text"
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
                    <label className="col-2 my-auto ms-2">لوگو پروژه</label>
                    <MDBFile
                      className=" rounded-5 "
                      name="image"
                      onChange={(e) => handleChange(e)}
                    />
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
