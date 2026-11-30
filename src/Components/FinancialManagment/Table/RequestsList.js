import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SubmitReqModal from "../Modal/SubmitReqModal";
import DetailReqModal from "../Modal/DetailReqModal";
import { ApiFinancial } from "../../Api/Api";
import axios from "axios";
import { MDBTable, MDBTableHead, MDBTableBody, MDBBtn, MDBIcon, MDBSpinner } from "mdb-react-ui-kit";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const formatNumber = (value) => Number(value || 0).toLocaleString("fa-IR");
const sum = (items, field) => items.reduce((total, item) => total + (Number(item[field]) || 0), 0);

const normalizeGroups = (data) => {
  if (!Array.isArray(data)) throw new Error("Invalid requests response");
  const groups = new Map();
  const add = (request, groupId, groupUser) => {
    const user = request.user_id && typeof request.user_id === "object" ? request.user_id : groupUser || {};
    const id = groupId ?? user.id ?? request.user_id;
    const key = id == null ? "request-" + request.id : String(id);
    if (!groups.has(key)) {
      groups.set(key, { key, id, name: user.name || user.username || (id == null ? "کاربر نامشخص" : "کاربر " + id), requests: [] });
    }
    groups.get(key).requests.push(request);
  };
  data.forEach((entry) => {
    if (Array.isArray(entry.requests)) {
      entry.requests.forEach((request) => add(request, entry.userId, entry.user));
    } else {
      add(entry);
    }
  });
  return Array.from(groups.values()).map((group) => ({
    ...group,
    coins: sum(group.requests, "count"),
    price: sum(group.requests, "price"),
  }));
};

const RequestsList = () => {
  const token = localStorage.getItem("TOKEN");
  const navigate = useNavigate();
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState({});
  const [req, setReq] = useState(null);
  const [showSubmitReqModal, setShowSubmitReqModal] = useState(false);
  const [showDetailReqModal, setShowDetailReqModal] = useState(false);
  const [paying, setPaying] = useState(false);
  const paymentLock = useRef(false);

  const loadRequests = useCallback(async (signal) => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(
        ApiFinancial + "v1/spend/requestMony/requestMonyApi/requestMonys/",
        { headers: { Authorization: "Bearer " + token }, signal }
      );
      if (res.data?.code != null && Number(res.data.code) !== 200) {
        throw new Error(res.data.message || "دریافت درخواست‌ها ناموفق بود");
      }
      if (!signal?.aborted) setGroups(normalizeGroups(res.data.data));
    } catch (err) {
      if (signal?.aborted) return;
      if (err.response?.status === 401) {
        navigate("/Login");
      } else {
        setError(err.response?.data?.message || "دریافت درخواست‌های مالی ناموفق بود.");
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, [token, navigate]);

  useEffect(() => {
    const controller = new AbortController();
    loadRequests(controller.signal);
    return () => controller.abort();
  }, [loadRequests]);

  const visibleGroups = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("fa");
    return groups.filter((group) => !query || group.name.toLocaleLowerCase("fa").includes(query) || String(group.id ?? "").includes(query));
  }, [groups]);

  const requestCount = groups.reduce((total, group) => total + group.requests.length, 0);
  const totalCoins = sum(groups, "coins");
  const totalPrice = sum(groups, "price");

  const submitReqHandler = async (data) => {
    if (!req || paymentLock.current) return;
    paymentLock.current = true;
    setPaying(true);
    setShowSubmitReqModal(false);
    try {
      const res = await axios.post(
        ApiFinancial + "v1/spend/spendRequest/spendRequestApi/payRequestMony/",
        null,
        {
          params: { name: data.name, count: req.count, requestMony_id: req.id, description: data.description, number: data.code },
          headers: { Authorization: "Bearer " + token },
        }
      );
      if (res.status === 200 && (res.data?.code == null || Number(res.data.code) === 200)) {
        toast.success(res.data?.message || "واریز ثبت شد");
        await loadRequests();
      } else {
        toast.error(res.data?.message || "ثبت واریز ناموفق بود");
      }
    } catch (err) {
      if (err.response?.status === 401) navigate("/Login");
      else toast.error(err.response?.data?.message || "نتیجه ثبت واریز مشخص نیست؛ قبل از تلاش مجدد وضعیت درخواست را بررسی کنید.");
      await loadRequests();
    } finally {
      paymentLock.current = false;
      setPaying(false);
    }
  };

  const statusLabel = (status) => {
    switch (Number(status)) {
      case 0: return <span className="badge badge-warning rounded-pill">در انتظار تایید</span>;
      case 1: return <span className="badge badge-success rounded-pill">تایید شده</span>;
      case 2: return <span className="badge badge-danger rounded-pill">رد شده</span>;
      default: return <span className="badge badge-secondary rounded-pill">نامشخص</span>;
    }
  };

  return (
    <section dir="rtl" className="mt-3 pb-3">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <div>
          <h4 className="mb-1">درخواست‌های مالی کاربران</h4>
          <p className="text-muted small mb-0">بررسی درخواست‌ها و ثبت واریز به تفکیک کاربر</p>
        </div>
        <MDBBtn outline size="sm" onClick={() => loadRequests()} disabled={loading || paying}>
          <MDBIcon icon="sync" className="ms-2" /> بروزرسانی
        </MDBBtn>
      </div>
      <div className="row g-2 mb-3">
        {[
          ["کاربران", groups.length, "users"],
          ["تعداد درخواست‌ها", requestCount, "list"],
          ["مجموع سکه", totalCoins, "coins"],
          ["مجموع مبلغ", totalPrice, "wallet"],
        ].map(([label, value, icon]) => (
          <div className="col-6 col-lg-3" key={label}>
            <div className="border rounded p-3 h-100 bg-light">
              <div className="text-muted small mb-2"><MDBIcon icon={icon} className="ms-2" />{label}</div>
              <strong className="fs-5">{formatNumber(value)}</strong>
            </div>
          </div>
        ))}
      </div>
      <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
        <input className="form-control" style={{ maxWidth: 360 }} type="search" aria-label="جستجوی کاربر" placeholder="جستجو بر اساس نام یا شناسه کاربر" value={search} onChange={(event) => setSearch(event.target.value)} />
        <span className="small text-muted">{formatNumber(visibleGroups.length)} کاربر</span>
      </div>
      {loading ? (
        <div className="text-center p-4" role="status"><MDBSpinner size="sm" /> در حال دریافت درخواست‌ها</div>
      ) : error ? (
        <div className="alert alert-danger" role="alert">{error}</div>
      ) : visibleGroups.length === 0 ? (
        <div className="border rounded text-center p-4 text-muted">{search ? "کاربری مطابق جستجو یافت نشد." : "درخواست مالی در انتظار بررسی وجود ندارد."}</div>
      ) : visibleGroups.map((group) => {
        const open = Boolean(expanded[group.key]);
        return (
          <article key={group.key} className="border rounded mb-3 overflow-hidden">
            <button type="button" className="btn btn-light shadow-0 w-100 text-end p-3" aria-expanded={open} onClick={() => setExpanded((previous) => ({ ...previous, [group.key]: !open }))}>
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                <div className="d-flex align-items-center gap-2">
                  <span className="rounded-circle bg-primary text-white d-inline-flex align-items-center justify-content-center" style={{ width: 44, height: 44 }}><MDBIcon icon="user" /></span>
                  <div><div className="fw-bold">{group.name}</div><small className="text-muted">شناسه: {group.id ?? "—"} · {formatNumber(group.requests.length)} درخواست</small></div>
                </div>
                <div className="d-flex flex-wrap align-items-center gap-3">
                  <div><small className="text-muted d-block">مجموع سکه</small><strong>{formatNumber(group.coins)}</strong></div>
                  <div><small className="text-muted d-block">مجموع مبلغ</small><strong>{formatNumber(group.price)}</strong></div>
                  <MDBIcon icon={open ? "chevron-up" : "chevron-down"} />
                </div>
              </div>
            </button>
            {open && (
              <MDBTable responsive align="middle" className="mb-0">
                <MDBTableHead className="bg-light">
                  <tr><th>شناسه درخواست</th><th>تعداد سکه</th><th>مبلغ</th><th>تاریخ</th><th>وضعیت</th><th>عملیات</th></tr>
                </MDBTableHead>
                <MDBTableBody>
                  {group.requests.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{formatNumber(item.count)}</td>
                      <td>{formatNumber(item.price)}</td>
                      <td>{item.createAt}</td>
                      <td>{statusLabel(item.status)}</td>
                      <td>
                        {Number(item.status) === 0 && (
                          <div className="d-flex flex-wrap gap-2">
                            <MDBBtn size="sm" color="success" disabled={paying} onClick={() => { setReq(item); setShowSubmitReqModal(true); }}>ثبت واریز مالی</MDBBtn>
                            <button type="button" className="btn btn-sm btn-outline-secondary" disabled title="سرویس رد درخواست هنوز پیاده‌سازی نشده است">رد درخواست</button>
                          </div>
                        )}
                        {Number(item.status) === 1 && <MDBBtn size="sm" color="link" onClick={() => { setReq(item); setShowDetailReqModal(true); }}>جزئیات پرداخت</MDBBtn>}
                      </td>
                    </tr>
                  ))}
                </MDBTableBody>
              </MDBTable>
            )}
          </article>
        );
      })}
      {showSubmitReqModal && req && <SubmitReqModal showModal={showSubmitReqModal} setShowModal={setShowSubmitReqModal} toggleShow={() => setShowSubmitReqModal(false)} submitReqHandler={submitReqHandler} />}
      {showDetailReqModal && req && <DetailReqModal showModal={showDetailReqModal} setShowModal={setShowDetailReqModal} toggleShow={() => setShowDetailReqModal(false)} request={req} />}
    </section>
  );
};

export default RequestsList;
