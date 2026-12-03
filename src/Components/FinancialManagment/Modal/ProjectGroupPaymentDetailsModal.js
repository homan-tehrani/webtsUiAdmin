import { useEffect, useState } from "react";
import axios from "axios";
import {
  MDBBtn, MDBIcon, MDBSpinner, MDBModal, MDBModalDialog, MDBModalContent,
  MDBModalHeader, MDBModalTitle, MDBModalBody, MDBModalFooter,
} from "mdb-react-ui-kit";
import { ApiFinancial } from "../../Api/Api";

const endpoint = ApiFinancial + "v1/spend/spendRequest/spendRequestApi/getProjectGroupPaymentDetails/";
const format = (value) => Number(value).toLocaleString("fa-IR");
const showDate = (value) => value ? String(value).replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]) : "—";

const ProjectGroupPaymentDetailsModal = ({ selection, token, onClose, onUnauthorized }) => {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setData(null);
    setError("");
    axios.get(endpoint, {
      params: {
        projectGroupId: selection.projectGroupId,
        userId: selection.userId,
        year: selection.year,
        month: selection.month,
      },
      headers: { Authorization: "Bearer " + token },
      signal: controller.signal,
    }).then(({ data: response }) => {
      if (controller.signal.aborted) return;
      const result = response?.data;
      if (Number(response?.code) !== 200 || !result ||
        !Array.isArray(result.payments) ||
        !Number.isSafeInteger(result.totalPrice) ||
        !Number.isSafeInteger(result.paymentCount) ||
        result.payments.length !== result.paymentCount ||
        !result.payments.every((payment) => Number.isSafeInteger(payment.price)) ||
        ["projectGroupId", "userId", "year", "month"].some((key) => result[key] !== selection[key])) {
        throw new Error("Invalid payment details response");
      }
      setData(result);
    }).catch((err) => {
      if (controller.signal.aborted) return;
      const status = err.response?.data?.status_code || err.response?.status;
      if (status === 401) onUnauthorized();
      else if (status === 403) setError("حساب شما مجوز مشاهده جزئیات پرداخت را ندارد.");
      else if (status === 404) setError("سرویس جزئیات در دسترس نیست. نسخه Backend را بررسی کنید.");
      else setError("دریافت جزئیات پرداخت ناموفق بود. دوباره تلاش کنید.");
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [selection, token, retry, onUnauthorized]);

  const changed = data && (data.totalPrice !== selection.totalPrice || data.paymentCount !== selection.paymentCount);

  return (
    <MDBModal show={true} setShow={(show) => { if (!show) onClose(); }} tabIndex="-1">
      <MDBModalDialog size="xl" scrollable centered>
        <MDBModalContent dir="rtl">
          <MDBModalHeader className="d-flex justify-content-between align-items-start">
            <div>
              <MDBModalTitle>جزئیات پرداخت‌های {selection.userName}</MDBModalTitle>
              <div className="text-muted small mt-1">{selection.projectGroupName} · {selection.monthName} {format(selection.year)}</div>
            </div>
            <button type="button" className="btn-close m-0" aria-label="بستن" onClick={onClose} />
          </MDBModalHeader>
          <MDBModalBody style={{ background: "#f5f7fb" }}>
            {loading ? (
              <div className="text-center py-5" role="status"><MDBSpinner size="sm" /> در حال دریافت جزئیات پرداخت</div>
            ) : error ? (
              <div className="alert alert-danger" role="alert">{error}<div className="mt-2"><MDBBtn type="button" outline size="sm" onClick={() => setRetry((value) => value + 1)}>تلاش مجدد</MDBBtn></div></div>
            ) : data && (
              <>
                <div className="row g-2 mb-3">
                  <div className="col-12 col-md-8">
                    <div className="rounded-3 p-3 text-white h-100" style={{ background: "#173b55" }}>
                      <div className="small mb-2"><MDBIcon icon="wallet" className="ms-2" />مجموع مبلغ محاسباتی</div>
                      <strong className="fs-3" style={{ fontVariantNumeric: "tabular-nums" }}>{format(data.totalPrice)}</strong>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="bg-white rounded-3 border p-3 h-100">
                      <div className="small text-muted mb-2">تعداد پرداخت‌ها</div>
                      <strong className="fs-3">{format(data.paymentCount)}</strong>
                    </div>
                  </div>
                </div>
                {changed && <div className="alert alert-warning small" role="status">اطلاعات پرداخت پس از دریافت گزارش اصلی تغییر کرده است. برای هماهنگی جمع‌ها، گزارش اصلی را بروزرسانی کنید.</div>}
                {!data.payments.length ? (
                  <div className="bg-white border rounded p-4 text-center text-muted">پرداختی برای این کاربر در گروه و ماه انتخابی وجود ندارد.</div>
                ) : (
                  <div className="bg-white border rounded-3 overflow-hidden">
                    <div className="table-responsive">
                      <table className="table table-hover align-middle mb-0" style={{ fontVariantNumeric: "tabular-nums" }}>
                        <thead className="table-light">
                          <tr><th scope="col">پروژه / عنوان پرداخت</th><th scope="col">تاریخ پرداخت</th><th scope="col">تاریخ درخواست</th><th scope="col">شماره پیگیری</th><th scope="col">توضیحات</th><th scope="col" className="text-start">مبلغ</th></tr>
                        </thead>
                        <tbody>{data.payments.map((payment) => (
                          <tr key={payment.id}>
                            <td><div className="fw-semibold">{payment.projectName || "—"}</div><div className="small text-muted">{payment.name || "—"}</div><div className="small text-muted">درخواست: {format(payment.requestId)}</div></td>
                            <td><span dir="ltr" className="d-inline-block text-nowrap">{showDate(payment.paymentDate)}</span></td>
                            <td><span dir="ltr" className="d-inline-block text-nowrap">{showDate(payment.requestDate)}</span></td>
                            <td><span dir="ltr" style={{ overflowWrap: "anywhere" }}>{payment.number || "—"}</span></td>
                            <td style={{ minWidth: 140, maxWidth: 280, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{payment.description || "—"}</td>
                            <td className="fw-bold text-start text-nowrap" style={{ color: "#173b55" }}>{format(payment.price)}</td>
                          </tr>
                        ))}</tbody>
                        <tfoot className="table-light fw-bold"><tr><td colSpan={5}>جمع پرداخت‌ها</td><td className="text-start text-nowrap">{format(data.totalPrice)}</td></tr></tfoot>
                      </table>
                    </div>
                  </div>
                )}
                <p className="small text-muted mt-3 mb-0">مبالغ بر اساس نرخ تبدیل فعلی محاسبه شده‌اند.</p>
              </>
            )}
          </MDBModalBody>
          <MDBModalFooter><MDBBtn type="button" color="secondary" onClick={onClose}>بستن</MDBBtn></MDBModalFooter>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};

export default ProjectGroupPaymentDetailsModal;
