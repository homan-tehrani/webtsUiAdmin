import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBInput,
  MDBFile,
  MDBRow,
  MDBCol,
} from "mdb-react-ui-kit";
import { ApiSupervisor } from "../../../Api/Api";
import { toast } from "react-toastify";
import axios from "axios";
import { useState } from "react";
import { useCountState } from "../../../../providers/CountProvider";
import CheckListItem from "../../Table/checklist/CheckListItem";
const AddCheckListItem = ({
  toggleShow,
  showModal,
  setShowModal,
  flowGroup,
  flow,
}) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({ ...flowGroup });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitEdit = () => {
    // var form_data = new FormData();

    // for (var key in data) {
    //   form_data.append(key, data[key]);
    // }

    var config = {
      method: "post",
      url: `${ApiSupervisor}v1/checkList/checkListApi/addCheckListItem/`,
      data: {
        name: data.name,
        id: flow._id,
        type: 0,
        content_id: data.number,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config).then((res) => {
      toast.success(res.data.message);
      setLoad(!load);
      setData({ name:"" , number:''});
    })
    .catch((error) => {
      toast.error(error.response.data.message);
      console.log(error);
    })
    ;
  };

  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog centered size="lg">
          <MDBModalContent>
            <MDBModalHeader className={"bg-primary"}>
              <MDBModalTitle>{"اضافه کردن آیتم چک لیست "}</MDBModalTitle>

              <MDBBtn
                className={`btn-close ${"btn-close-white"}`}
                color="none"
                onClick={toggleShow}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              <div className="d-flex justify-content-between">
                <MDBInput
                  label="نام آیتم "
                  value={data.name}
                  type="text"
                  name="name"
                  onChange={changeHandler}
                  className="my-1 w-full"
                />
                <MDBInput
                  label=" content id "
                  value={data.number}
                  type="number"
                  name="number"
                  onChange={changeHandler}
                  className="my-1 w-full"
                />
                <MDBBtn className="mt-2 " onClick={submitEdit}>
                  ذخیره کردن
                </MDBBtn>
              </div>

              <div>
                <CheckListItem flow={flow} />
              </div>
            </MDBModalBody>
            {/* <MDBModalFooter>
              <MDBBtn className="ml-2" onClick={submitEdit}>
                ذخیره کردن
              </MDBBtn>
              <MDBBtn color="secondary" onClick={toggleShow}>
                انصراف
              </MDBBtn>
            </MDBModalFooter> */}
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default AddCheckListItem;
