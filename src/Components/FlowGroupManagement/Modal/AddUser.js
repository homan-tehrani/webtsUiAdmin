import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBTextArea,
  MDBInput,
  MDBFile,
} from "mdb-react-ui-kit";
import { useState, useEffect } from "react";
import { ApiSupervisor } from "../../Api/Api";
import axios from "axios";
import { toast } from "react-toastify";
const AddUser = ({ toggleShow, showModal, setShowModal , workflow_id}) => {
  const token = localStorage.getItem("TOKEN");
  const [data, setData] = useState({
    name: "",
    dayDefault: "",
    functionName: "",
  });
  const [list, setList] = useState("");
  const [fildid, setFildid] = useState([]);
  const [dataForm, setDataForm] = useState([]);

console.log(dataForm)
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const submitHandler = () => {
    setData({ name: "", dayDefault: "", functionName: "" });
    console.log(data);
    var config = {
      method: "post",
      url: `${ApiSupervisor}v1/task/userTaskApi/assignUserToTask/`,
      data: {
        user_id: data.name,
        workFlow_id: workflow_id ,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => {
        toast.success(res.data.message);
      })

      .catch((error) => toast.error("خطا در افزودن  جریان"));
    toggleShow();
  };
  useEffect(() => {
    var config = {
      method: "get",
      url: `https://auth.sirafgroup.com/user/users/getUsers/`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config).then((res) => {
      setList(res.data.data);
      setDataForm(res.data.data[0].id);
    });
  }, []);
  function handleChange(evt) {
    // if (evt.target.name === "fieldTypeId") {
    //   setFildid(evt.target.value);
    // }
    let value = "";
    
      setDataForm({
        ...dataForm,
        [evt.target.name]: evt.target.value,
      });
    }
  

  return (
    <MDBModal tabIndex="-1" show={showModal} setShow={setShowModal}>
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalHeader className="bg-primary">
            <MDBModalTitle>افزودن کاربر</MDBModalTitle>
            <MDBBtn
              className="btn-close btn-close-white"
              color="none"
              onClick={toggleShow}
            ></MDBBtn>
          </MDBModalHeader>
          <MDBModalBody>
            
            <div>
              <label className="small mt-1" htmlFor="inputLastName">
                type
              </label>
              <select
                className="form-select mt-1"
                name="fieldTypeId"
                // value={dataForm.fieldTypeId}
                onChange={(e) => handleChange(e)}
              >
                {list &&
                  list.length !== 0 &&
                  list.map((optionItem) => (
                    <option value={optionItem.id}>
                      <p className="mx-2">{optionItem.name}</p>
                    </option>
                  ))}
              </select>
            </div>
          </MDBModalBody>
          <MDBModalFooter>
            <MDBBtn onClick={submitHandler}>ثبت</MDBBtn>
            <MDBBtn color="secondary" onClick={toggleShow}>
              انصراف
            </MDBBtn>
          </MDBModalFooter>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};
export default AddUser;
