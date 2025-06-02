import { stringify } from "ajv";
import axios from "axios";
import {
  MDBBtn,
  MDBCol,
  MDBFile,
  MDBInput,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter,
  MDBModalHeader,
  MDBModalTitle,
  MDBRow,
  MDBTextArea,
} from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useCountState } from "../../../../providers/CountProvider";
import { ApiProject } from "../../../Api/Api";

function removeEmptyValues(obj) {
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];
      if (
        value === null ||
        value === undefined ||
        value === "" ||
        (Array.isArray(value) && value.length === 0) ||
        (typeof value === "object" &&
          !Array.isArray(value) &&
          Object.keys(value).length === 0)
      ) {
        delete obj[key];
      }
    }
  }
}

const Modal = () => {
  const token = localStorage.getItem("TOKEN");
  const { stateModalContent, stateItemLiset } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [updata, setUpdata] = useState({});
  const [properties, setProperties] = useState([]);
  const [projectProperties, setPrpjectProperties] = useState([]);

  useEffect(() => {
    if (updata?.categoryType) {
      const config = {
        method: "get",
        url: `https://projectts.basynergy.ir/v1/project/propertyAdminApi/getPropertiesAdmin/`,
        params: {
          type: updata?.categoryType - 1,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      axios(config)
        .then(function (res) {
          setProperties(res.data.data);
        })
        .catch(function (error) {
          console.log(error);
          toast.error(error?.response?.data?.message);
        });
    }
  }, [updata?.categoryType, token]);

  useEffect(() => {
    if (itemLiset[0] === "edit-project" || itemLiset[0] === "show") {
      const config = {
        method: "get",
        url: `https://projectts.basynergy.ir/v1/project/propertyAdminApi/getProjectPropertiesAdmin`,
        params: {
          project_id: itemLiset[1]?.id,
        },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };
      axios(config)
        .then(function (res) {
          const temp = res?.data?.data?.map((item) => ({
            value: item?.value,
            property_id: item?.property?.id,
          }));
          setPrpjectProperties(temp);
        })
        .catch(function (error) {
          console.log(error);
          toast.error(error?.response?.data?.message);
        });
    }
  }, [token, itemLiset]);

  useEffect(() => {
    if (itemLiset[0] === "show") {
      setUpdata({ ...itemLiset[1], properties: projectProperties });
    } else if (itemLiset[0] === "add-project") {
      setUpdata({
        name: "",
        persianName: "",
        manageUser_number: "",
        gitToken: "",
        devUrl: "",
        logUrl: "",
        proUrl: "",
        status: 0,
        categoryType: 1,
        type: 0,
        gitHubAddress: "",
        description: "",
        properties: [],
      });
    } else if (itemLiset[0] === "edit-project") {
      setUpdata({
        name: itemLiset?.[1]?.name,
        persianName: itemLiset?.[1]?.persianName,
        manageUser_number: itemLiset?.[1]?.manageUser_number,
        gitToken: itemLiset?.[1]?.gitToken,
        devUrl: itemLiset?.[1]?.devUrl,
        logUrl: itemLiset?.[1]?.logUrl,
        proUrl: itemLiset?.[1]?.proUrl,
        status: itemLiset?.[1]?.status,
        categoryType: itemLiset?.[1]?.categoryType,
        type: itemLiset?.[1]?.type,
        gitHubAddress: itemLiset?.[1]?.gitHubAddress,
        description: itemLiset?.[1]?.description,
        properties: projectProperties,
      });
    }
  }, [itemLiset, projectProperties]);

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
      if (key !== "manageUser_id" && key !== "properties") {
        form_data.append(key, updata[key]);
      }
    }
    if (updata?.properties)
      form_data.append("properties", stringify(updata?.properties));
    if (itemLiset[1].id) form_data.append("id", itemLiset[1].id);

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
      if (key !== "properties") form_data.append(key, updata[key]);
    }
    if (itemLiset[1]) form_data.append("group_id", itemLiset[1]);
    if (updata?.properties)
      form_data.append("properties", stringify(updata?.properties));
    const config = {
      method: "post",
      url: `https://projectts.basynergy.ir/v1/project/projectApi/addProject/`,
      data: form_data,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    console.log(config?.data, "form_data");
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
                        value={updata?.name}
                        label="نام"
                        name="name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.persianName}
                        label="نام فارسی پروژه"
                        name="persianName"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.manageUser_number}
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
                        value={updata?.gitToken}
                        label="توکن گیت"
                        name="gitToken"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.devUrl}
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
                        value={updata?.logUrl}
                        label="آدرس لاگ"
                        name="logUrl"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.proUrl}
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
                    value={updata?.gitHubAddress}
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
                    value={updata?.description}
                    label="توضیحات"
                    name="description"
                    rows={3}
                  />
                  <MDBRow className="mt-3">
                    {properties?.map((item) => {
                      return (
                        <MDBCol key={item?.id} md={4}>
                          <MDBInput
                            onChange={(e) => {
                              // Create a new array without the current property (if it exists)
                              const otherProperties =
                                updata?.properties?.filter(
                                  (prop) => prop.property_id !== item?.id
                                );

                              // Add/update the current property with the new value
                              setUpdata({
                                ...updata,
                                properties: [
                                  ...otherProperties,
                                  {
                                    value: e.target.value,
                                    property_id: item?.id,
                                  },
                                ],
                              });
                            }}
                            value={
                              updata?.properties?.find(
                                (prop) => prop.property_id === item?.id
                              )?.value || ""
                            }
                            label={item?.title}
                            type="text"
                          />
                        </MDBCol>
                      );
                    })}
                  </MDBRow>
                </div>
              )}
              {itemLiset[0] === "show" && (
                <div className="pt-3">
                  <div className="d-flex w-100">
                    <div className="w-100 me-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.name ? updata?.name : ""}
                        label="نام"
                        name="name"
                        type="text"
                        disabled
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.persianName ? updata?.persianName : ""}
                        label="نام فارسی پروژه"
                        name="persianName"
                        type="text"
                        disabled
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={
                          updata?.manageUser_number
                            ? updata?.manageUser_number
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
                        value={updata?.gitToken ? updata?.gitToken : ""}
                        label="توکن گیت"
                        name="gitToken"
                        type="text"
                        disabled
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.devUrl ? updata?.devUrl : ""}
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
                        value={updata?.logUrl ? updata?.logUrl : ""}
                        label="آدرس لاگ"
                        name="logUrl"
                        type="text"
                        disabled
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.proUrl ? updata?.proUrl : ""}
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
                      <option value={0} selected={itemLiset[1].type == 0}>
                        django
                      </option>
                      <option value={1} selected={itemLiset[1].type == 1}>
                        fast api
                      </option>
                      <option value={2} selected={itemLiset[1].type == 2}>
                        laravel
                      </option>
                      <option value={3} selected={itemLiset[1].type == 3}>
                        react
                      </option>
                      <option value={4} selected={itemLiset[1].type == 4}>
                        flutter
                      </option>
                    </select>
                  </div>

                  <MDBInput
                    className="mb-3"
                    onChange={(e) => handleChange(e)}
                    value={updata?.gitHubAddress ? updata?.gitHubAddress : ""}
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
                    value={updata?.description ? updata?.description : ""}
                    label="توضیحات"
                    name="description"
                    rows={3}
                    disabled
                  />
                  <MDBRow className="mt-3">
                    {properties?.map((item) => {
                      return (
                        <MDBCol key={item?.id} md={4}>
                          <MDBInput
                            onChange={(e) => {
                              // Create a new array without the current property (if it exists)
                              const otherProperties =
                                updata?.properties?.filter(
                                  (prop) => prop.property_id !== item?.id
                                );

                              // Add/update the current property with the new value
                              setUpdata({
                                ...updata,
                                properties: [
                                  ...otherProperties,
                                  {
                                    value: e.target.value,
                                    property_id: item?.id,
                                  },
                                ],
                              });
                            }}
                            value={
                              updata?.properties?.find(
                                (prop) => prop.property_id === item?.id
                              )?.value || ""
                            }
                            label={item?.title}
                            type="text"
                            disabled
                          />
                        </MDBCol>
                      );
                    })}
                  </MDBRow>
                </div>
              )}
              {itemLiset[0] === "edit-project" && (
                <div className="pt-3">
                  <div className="d-flex w-100">
                    <div className="w-100 me-1">
                      {console.log(updata)}
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.name ? updata?.name : ""}
                        label="نام"
                        name="name"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.persianName ? updata?.persianName : ""}
                        label="نام فارسی پروژه"
                        name="persianName"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={
                          updata?.manageUser_number
                            ? updata?.manageUser_number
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
                        value={updata?.gitToken ? updata?.gitToken : ""}
                        label="توکن گیت"
                        name="gitToken"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.devUrl ? updata?.devUrl : ""}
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
                        value={updata?.logUrl ? updata?.logUrl : ""}
                        label="آدرس لاگ"
                        name="logUrl"
                        type="text"
                      />
                    </div>
                    <div className="w-100 ms-1">
                      <MDBInput
                        onChange={(e) => handleChange(e)}
                        value={updata?.proUrl ? updata?.proUrl : ""}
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
                      <option value={0} selected={itemLiset[1].type == 0}>
                        django
                      </option>
                      <option value={1} selected={itemLiset[1].type == 1}>
                        fast api
                      </option>
                      <option value={2} selected={itemLiset[1].type == 2}>
                        laravel
                      </option>
                      <option value={3} selected={itemLiset[1].type == 3}>
                        react
                      </option>
                      <option value={4} selected={itemLiset[1].type == 4}>
                        flutter
                      </option>
                    </select>
                  </div>

                  <MDBInput
                    className="mb-3"
                    onChange={(e) => handleChange(e)}
                    value={updata?.gitHubAddress ? updata?.gitHubAddress : ""}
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
                    value={updata?.description ? updata?.description : ""}
                    label="توضیحات"
                    name="description"
                    rows={3}
                  />
                  <MDBRow className="mt-3">
                    {properties?.map((item) => {
                      return (
                        <MDBCol key={item?.id} md={4}>
                          <MDBInput
                            onChange={(e) => {
                              // Create a new array without the current property (if it exists)
                              const otherProperties =
                                updata?.properties?.filter(
                                  (prop) => prop.property_id !== item?.id
                                );

                              // Add/update the current property with the new value
                              setUpdata({
                                ...updata,
                                properties: [
                                  ...otherProperties,
                                  {
                                    value: e.target.value,
                                    property_id: item?.id,
                                  },
                                ],
                              });
                            }}
                            value={
                              updata?.properties?.find(
                                (prop) => prop.property_id === item?.id
                              )?.value || ""
                            }
                            label={item?.title}
                            type="text"
                          />
                        </MDBCol>
                      );
                    })}
                  </MDBRow>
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
