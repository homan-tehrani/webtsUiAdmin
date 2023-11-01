import axios from "axios";
import { ApiFinancial } from "../../Api/Api";
import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
} from "mdb-react-ui-kit";
import { useEffect } from "react";
import { useState } from "react";

const DetailReqModal = ({ toggleShow, showModal, setShowModal, request }) => {
  const token = localStorage.getItem("TOKEN");
  const [data, setData] = useState("");
  const param = `request_id=${request.id}`;
  var config = {
    method: "get",
    url: `${ApiFinancial}v1/spend/requestMony/requestMonyApi/getRequestMony?${param}`,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  useEffect(() => {
    axios(config).then((res) => setData(res.data.data));
    console.log(data);
  }, []);

  if (!data) {
    return null;
  }
  return (
    <MDBModal tabIndex="-1" show={showModal} setShow={setShowModal}>
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalHeader className="bg-info">
            <MDBModalTitle>جزییات پرداخت</MDBModalTitle>
            <MDBBtn
              className="btn-close btn-close-white"
              color="none"
              onClick={toggleShow}
            ></MDBBtn>
          </MDBModalHeader>
          <MDBModalBody>
            <div className="border p-2 rounded">
              <div className="d-flex bg-secondary justify-content-between align-items-center px-4 rounded">
                <p className="d-flex">مبلغ</p>
                <p className="d-flex">{data[0].count}</p>
              </div>
              <div className="d-flex bg-secondary justify-content-between align-items-center px-4 rounded mt-2">
                <p>شماره پیگیری</p>
                <p>{data[0].number}</p>
              </div>
              <div className="d-flex bg-secondary justify-content-between align-items-center px-4 rounded mt-2">
                <p>تاریخ</p>
                <p>{data[0].spend_id.createAt}</p>
              </div>
              <div className="d-flex bg-secondary justify-content-between align-items-center px-4 rounded mt-2 h-50">
                <p>توضیحات</p>
                <p>{data[0].description}</p>
              </div>
            </div>
          </MDBModalBody>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};

export default DetailReqModal;
