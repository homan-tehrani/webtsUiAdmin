import { useState } from "react";
import RemoveModal from "../Modal/RemoveReqModal";
import SubmitReqModal from "../Modal/SubmitReqModal";
import DetailReqModal from "../Modal/DetailReqModal";
import { ApiFinancial } from "../../Api/Api";
import axios from "axios";
import { useEffect } from "react";

import {
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBBtn,
  MDBIcon,
  MDBSpinner,
} from "mdb-react-ui-kit";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const RequestsLsit = () => {
  const token = localStorage.getItem("TOKEN");
const navigate = useNavigate()
  const [req, setReq] = useState("");
  const [list, setList] = useState("");
  const [showRemoveReqModal, setShowRemoveReqModal] = useState(false);
  const [showSubmitReqModal, setShowSubmitReqModal] = useState(false);
  const [showDetailReqModal, setShowDetailReqModal] = useState(false);

  var config = {
    method: "get",
    url: `${ApiFinancial}v1/spend/requestMony/requestMonyApi/requestMonys/`,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  useEffect(() => {
    axios(config)
      .then((res) => setList(res.data.data))
      .catch((error) => {
        if (error.response.status == 401) {
          toast.error(error.response.data);
          navigate("/Login");
        }
      });
  }, []);

  const removeReqToggleShow = () => setShowRemoveReqModal(!showRemoveReqModal);
  const submitReqToggleShow = () => setShowSubmitReqModal(!showSubmitReqModal);
  const detailReqToggleShow = () => setShowDetailReqModal(!showDetailReqModal);

  const removeReqHandler = () => {
    setShowRemoveReqModal(false);
    // no api remove
    // toast.success("درخواست با موفقیت رد شد"); // if 200
  };

  const submitReqHandler = (data) => {
    setShowSubmitReqModal(false);
    const param = `name=${data.name}&count=${req.count}&requestMony_id=${req.id}&description=${data.description}&number=${data.code}`;
    var config = {
      method: "post",
      url: `${ApiFinancial}v1/spend/spendRequest/spendRequestApi/payRequestMony/?${param}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config).then((res) => {
      console.log(res);
      res.status == 200
        ? toast.success(res.data.message)
        : toast.error(res.data.message);
    });
  };
  if (!list) {
    return (
      <MDBBtn disabled className="d-flex mt-4 bg-info text-black">
        <MDBSpinner size="sm" role="status" tag="span" className="me-2" />
        در حال بارگذاری درخواست ها
      </MDBBtn>
    );
  }
  return (
    <>
      <div className="wrapper__table-operation mt-4">
        <div className="d-flex justify-content-center flex-column">
          <MDBTable responsive align="middle" className="flex-fill ">
            <MDBTableHead className="wrapper__thead">
              <tr>
                <th>#</th>
                <th scope="col">نام</th>
                <th scope="col">تعداد سکه</th>
                <th scope="col">مبلغ</th>
                <th scope="col">تاریخ</th>
                <th scope="col">وضعیت</th>
                <th scope="col">عملیات</th>
              </tr>
            </MDBTableHead>
            <MDBTableBody className="wrapper__tbody-body">
              {list &&
                list.map((item, index) => {
                  return (
                    <tr key={item.id} className="border-bottom">
                      <th scope="row">{index + 1}</th>
                      <td>{item.user_id.name}</td>
                      <td>{item.count}</td>
                      <td>{item.price}</td>
                      <td>{item.createAt}</td>
                      <td>
                        {item.status == 0 ? (
                          <div className="badge badge-warning rounded-pill p-2">
                            در انتظار تایید
                          </div>
                        ) : item.status == 1 ? (
                          <div className="badge badge-success rounded-pill p-2">
                            تایید شده
                          </div>
                        ) : item.status == 2 ? (
                          <div className="badge badge-danger rounded-pill p-2">
                            رد شده
                          </div>
                        ) : (
                          <div className="badge rounded-pill p-2">نامشخص</div>
                        )}
                      </td>
                      <td onClick={() => setReq(item)}>
                        {item.status == 0 && (
                          <MDBBtn onClick={removeReqToggleShow}>
                            رد کردن درخواست
                          </MDBBtn>
                        )}
                        {item.status == 0 && (
                          <MDBBtn
                            onClick={submitReqToggleShow}
                            className="mx-2"
                          >
                            ثبت واریز مالی
                          </MDBBtn>
                        )}
                        {item.status == 1 && (
                          <MDBBtn onClick={detailReqToggleShow} color="link">
                            <MDBIcon far icon="eye" className="ml-2" />
                            نمایش جزییات درخواست
                          </MDBBtn>
                        )}
                      </td>
                    </tr>
                  );
                })}
            </MDBTableBody>
          </MDBTable>
        </div>
      </div>
      {showRemoveReqModal && (
        <RemoveModal
          showModal={showRemoveReqModal}
          setShowModal={setShowRemoveReqModal}
          toggleShow={removeReqToggleShow}
          removeReqHandler={removeReqHandler}
        />
      )}
      {showSubmitReqModal && (
        <SubmitReqModal
          showModal={showSubmitReqModal}
          setShowModal={setShowSubmitReqModal}
          toggleShow={submitReqToggleShow}
          submitReqHandler={submitReqHandler}
        />
      )}
      {showDetailReqModal && (
        <DetailReqModal
          showModal={showDetailReqModal}
          setShowModal={setShowDetailReqModal}
          toggleShow={detailReqToggleShow}
          request={req}
        />
      )}
    </>
  );
};

export default RequestsLsit;
