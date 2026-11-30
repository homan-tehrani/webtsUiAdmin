import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import DetailReqModal from "../Modal/DetailReqModal";
import { ApiFinancial } from "../../Api/Api";
import axios from "axios";
import { MDBTable, MDBTableHead, MDBTableBody, MDBBtn, MDBIcon, MDBSpinner, MDBModal, MDBModalDialog, MDBModalContent, MDBModalHeader, MDBModalTitle, MDBModalBody, MDBModalFooter } from "mdb-react-ui-kit";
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
  const [selection, setSelection] = useState({});
  const [batch, setBatch] = useState(null);
  const [form, setForm] = useState({ name: "", code: "", description: "" });
  const [paymentError, setPaymentError] = useState("");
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
      if (!signal?.aborted) {
        setGroups(normalizeGroups(res.data.data));
        setSelection({});
      }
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
  }, [groups, search]);

  const requestCount = groups.reduce((total, group) => total + group.requests.length, 0);
  const totalCoins = sum(groups, "coins");
  const totalPrice = sum(groups, "price");

  const isPending = (item) => item.status != null && Number(item.status) === 0;
  const eligible = (group) => group.requests.filter(isPending);
  const selected = (group) => eligible(group).filter((item) => (selection[group.key] || []).includes(String(item.id)));
  const toggleItem = (group, item) => {
    setSelection((previous) => {
      const ids = previous[group.key] || [];
      const id = String(item.id);
      return { ...previous, [group.key]: ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id] };
    });
  };
  const openPayment = (group, items) => {
    if (paying || !items.length || !items.every(isPending)) return;
    setBatch({ name: group.name, items: [...items] });
    setForm({ name: "", code: "", description: "" });
    setPaymentError("");
    setShowSubmitReqModal(true);
  };

  const submitReqHandler = async (event) => {
    event.preventDefault();
    if (!batch?.items.length || paymentLock.current) return;
    const name = form.name.trim();
    const number = form.code.trim().replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
    if (!name || !/^\d+$/.test(number)) {
      setPaymentError("نام و شماره پیگیری عددی را وارد کنید.");
      return;
    }
    const items = batch.items.map((item) => ({ count: Number(item.count), requestMony_id: Number(item.id) }));
    if (items.some((item) => !Number.isSafeInteger(item.count) || item.count <= 0 || !Number.isSafeInteger(item.requestMony_id) || item.requestMony_id <= 0) || new Set(items.map((item) => item.requestMony_id)).size !== items.length) {
      setPaymentError("اطلاعات درخواست‌ها معتبر نیست. فهرست را بروزرسانی کنید.");
      return;
    }
    paymentLock.current = true;
    setPaying(true);
    setPaymentError("");
    try {
      const res = await axios.post(
        ApiFinancial + "v1/spend/spendRequest/spendRequestApi/payRequestMony/",
        { name, number, description: form.description, items },
        { headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" } }
      );
      if (Number(res.data?.code) === 200) {
        toast.success(res.data?.message || "واریز گروهی ثبت شد");
        setShowSubmitReqModal(false);
        setBatch(null);
        await loadRequests();
      } else {
        setPaymentError(typeof res.data?.message === "string" ? res.data.message : "ثبت واریز ناموفق بود.");
      }
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/Login");
      } else {
        setShowSubmitReqModal(false);
        setBatch(null);
        toast.error("نتیجه ثبت واریز مشخص نیست؛ قبل از تلاش مجدد وضعیت درخواست‌ها را بررسی کنید.");
        await loadRequests();
      }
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
        const pending = eligible(group);
        const chosen = selected(group);
        const allSelected = pending.length > 0 && chosen.length === pending.length;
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
              <>
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 p-3 border-top bg-light">
                <label className="d-flex align-items-center gap-2 mb-0"><input type="checkbox" className="form-check-input" checked={allSelected} disabled={paying || !pending.length} onChange={() => setSelection((previous) => ({ ...previous, [group.key]: allSelected ? [] : pending.map((item) => String(item.id)) }))} /> انتخاب همه درخواست‌های قابل پرداخت</label>
                <div className="d-flex flex-wrap align-items-center gap-3"><span className="small">{formatNumber(chosen.length)} انتخاب · {formatNumber(sum(chosen, "count"))} سکه · مبلغ {formatNumber(sum(chosen, "price"))}</span><MDBBtn color="success" size="sm" disabled={paying || !chosen.length} onClick={() => openPayment(group, chosen)}>ثبت واریز گروهی</MDBBtn></div>
              </div>
              <MDBTable responsive align="middle" className="mb-0">
                <MDBTableHead className="bg-light">
                  <tr><th>انتخاب</th><th>شناسه درخواست</th><th>تعداد سکه</th><th>مبلغ</th><th>تاریخ</th><th>وضعیت</th><th>عملیات</th></tr>
                </MDBTableHead>
                <MDBTableBody>
                  {group.requests.map((item) => (
                    <tr key={item.id}>
                      <td><input type="checkbox" className="form-check-input" aria-label={"انتخاب درخواست " + item.id} disabled={paying || !isPending(item)} checked={chosen.some((entry) => String(entry.id) === String(item.id))} onChange={() => toggleItem(group, item)} /></td>
                      <td>{item.id}</td>
                      <td>{formatNumber(item.count)}</td>
                      <td>{formatNumber(item.price)}</td>
                      <td>{item.createAt}</td>
                      <td>{statusLabel(item.status)}</td>
                      <td>
                        {Number(item.status) === 0 && (
                          <div className="d-flex flex-wrap gap-2">
                            <MDBBtn size="sm" color="success" disabled={paying} onClick={() => openPayment(group, [item])}>ثبت واریز مالی</MDBBtn>
                            <button type="button" className="btn btn-sm btn-outline-secondary" disabled title="سرویس رد درخواست هنوز پیاده‌سازی نشده است">رد درخواست</button>
                          </div>
                        )}
                        {Number(item.status) === 1 && <MDBBtn size="sm" color="link" onClick={() => { setReq(item); setShowDetailReqModal(true); }}>جزئیات پرداخت</MDBBtn>}
                      </td>
                    </tr>
                  ))}
                </MDBTableBody>
              </MDBTable>
              </>
            )}
          </article>
        );
      })}
      {showSubmitReqModal && batch && (
        <MDBModal show={showSubmitReqModal} setShow={(value) => { if (!paymentLock.current) setShowSubmitReqModal(value); }} tabIndex="-1" staticBackdrop={paying}>
          <MDBModalDialog centered>
            <MDBModalContent>
              <form onSubmit={submitReqHandler} dir="rtl">
                <MDBModalHeader>
                  <MDBModalTitle>ثبت واریز مالی</MDBModalTitle>
                  <button type="button" className="btn-close" aria-label="بستن" disabled={paying} onClick={() => setShowSubmitReqModal(false)} />
                </MDBModalHeader>
                <MDBModalBody>
                  <div className="border rounded bg-light p-3 mb-3">
                    <strong>{batch.name}</strong>
                    <div className="small mt-2">{formatNumber(batch.items.length)} درخواست · {formatNumber(sum(batch.items, "count"))} سکه</div>
                    <div className="fw-bold mt-1">مجموع مبلغ: {formatNumber(sum(batch.items, "price"))}</div>
                    <div className="small text-muted mt-2">شناسه‌ها: {batch.items.map((item) => item.id).join("، ")}</div>
                  </div>
                  {paymentError && <div className="alert alert-danger" role="alert">{paymentError}</div>}
                  <label className="form-label" htmlFor="payment-name">نام</label>
                  <input id="payment-name" className="form-control mb-3" required disabled={paying} value={form.name} onChange={(event) => setForm((previous) => ({ ...previous, name: event.target.value }))} />
                  <label className="form-label" htmlFor="payment-number">شماره پیگیری مشترک</label>
                  <input id="payment-number" className="form-control mb-3" inputMode="numeric" required disabled={paying} value={form.code} onChange={(event) => setForm((previous) => ({ ...previous, code: event.target.value }))} />
                  <label className="form-label" htmlFor="payment-description">توضیحات</label>
                  <textarea id="payment-description" className="form-control" rows={3} disabled={paying} value={form.description} onChange={(event) => setForm((previous) => ({ ...previous, description: event.target.value }))} />
                  <p className="small text-muted mt-2 mb-0">اطلاعات واردشده برای همه درخواست‌های انتخاب‌شده ثبت خواهد شد.</p>
                </MDBModalBody>
                <MDBModalFooter>
                  <MDBBtn type="submit" color="success" disabled={paying}>{paying ? "در حال ثبت..." : "تایید و ثبت واریز"}</MDBBtn>
                  <MDBBtn type="button" color="secondary" disabled={paying} onClick={() => setShowSubmitReqModal(false)}>انصراف</MDBBtn>
                </MDBModalFooter>
              </form>
            </MDBModalContent>
          </MDBModalDialog>
        </MDBModal>
      )}
      {showDetailReqModal && req && <DetailReqModal showModal={showDetailReqModal} setShowModal={setShowDetailReqModal} toggleShow={() => setShowDetailReqModal(false)} request={req} />}
    </section>
  );
};

export default RequestsList;
