/* eslint-env es2020 */
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import moment from "jalali-moment";
import { MDBBtn, MDBModal, MDBModalDialog, MDBModalContent, MDBModalHeader, MDBModalBody, MDBModalFooter, MDBSpinner } from "mdb-react-ui-kit";
import Sidebar from "../../Sidebar/Sidebar";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import { ApiFinancial } from "../../Api/Api";

const route = "/admin/project-statements";
const endpoint = ApiFinancial + "v1/project/projectStatement/projectStatementApi/";
const types = { 1: "اسپرینت", 2: "پشتیبانی" };
const statuses = { 0: "پیش‌نویس", 1: "ارسال‌شده", 2: "تاییدشده", 3: "ردشده" };
const format = (n) => BigInt(n ?? 0).toLocaleString("fa-IR");
const sum = (rows, key) => rows.reduce((total, row) => total + BigInt(row[key]), 0n);
const digits = (s) => String(s ?? "").trim().replace(/[۰-۹٠-٩]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".includes(c) ? "۰۱۲۳۴۵۶۷۸۹".indexOf(c) : "٠١٢٣٤٥٦٧٨٩".indexOf(c)));
const today = () => moment().locale("fa").format("YYYY/MM/DD");
const displayDate = (date) => date ? moment.from(date, "en", "YYYY-MM-DD").locale("fa").format("YYYY/MM/DD") : "—";
const inputDate = (date) => date ? displayDate(date) : "";
function isoDate(raw) {
  const value = digits(raw);
  if (!/^\d{4}\/\d{2}\/\d{2}$/.test(value)) throw new Error("تاریخ شمسی را به صورت ۱۴۰۵/۰۹/۰۱ وارد کنید.");
  const parsed = moment.from(value, "fa", "YYYY/MM/DD");
  if (!parsed.isValid() || parsed.locale("fa").format("YYYY/MM/DD") !== value) throw new Error("تاریخ وارد شده معتبر نیست.");
  return parsed.locale("en").format("YYYY-MM-DD");
}
const groupName = (groups, id) => groups.find((g) => g.id === id)?.name || "گروه " + format(id);
const errorMessage = (err) => {
  const payload = err.response?.data;
  const status = payload?.status_code || err.response?.status;
  if (status === 403) return "حساب شما مجوز این عملیات را ندارد.";
  if (status === 404) return "رکورد یا سرویس موردنظر یافت نشد.";
  if (payload?.data && typeof payload.data === "object") return JSON.stringify(payload.data);
  if (typeof payload?.message === "string") return payload.message;
  return err.response ? "درخواست ناموفق بود." : err.message || "ارتباط با سرویس مالی برقرار نشد.";
};
const settlement = (row) => row.paymentStatus === "paid" ? "تسویه‌شده" : row.paymentStatus === "partial" ? "تسویه ناقص" : "پرداخت نشده";

export default function ProjectStatements() {
  const navigate = useNavigate();
  const token = localStorage.getItem("TOKEN");
  const [groups, setGroups] = useState([]);
  const [statements, setStatements] = useState([]);
  const [payments, setPayments] = useState([]);
  const [group, setGroup] = useState("");
  const [type, setType] = useState("");
  const [tab, setTab] = useState("statements");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editor, setEditor] = useState(null);
  const [form, setForm] = useState({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [detail, setDetail] = useState(null);
  const lock = useRef(false);
  const headers = useCallback(() => ({ Authorization: "Bearer " + token }), [token]);

  const load = useCallback(async (signal) => {
    setLoading(true);
    setError("");
    if (!token) { navigate("/Login"); return; }
    try {
      const responses = await Promise.all(["getProjectGroups", "getProjectStatements", "getProjectDeposits"].map((action) => axios.get(endpoint + action + "/", { headers: headers(), signal })));
      if (signal?.aborted) return;
      const lists = responses.map(({ data }) => {
        if (Number(data?.code) !== 200 || !Array.isArray(data.data)) throw new Error(data?.message || "پاسخ سرویس معتبر نیست.");
        return data.data;
      });
      setGroups(lists[0]); setStatements(lists[1]); setPayments(lists[2]);
    } catch (err) {
      if (signal?.aborted) return;
      setGroups([]); setStatements([]); setPayments([]);
      if (err.response?.status === 401) navigate("/Login");
      else setError(errorMessage(err));
    } finally { if (!signal?.aborted) setLoading(false); }
  }, [headers, navigate, token]);

  useEffect(() => {
    document.title = "صورت‌وضعیت‌ها و دریافتی‌ها";
    const controller = new AbortController();
    load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const visible = statements.filter((row) => (!group || String(row.projectGroupId) === group) && (!type || String(row.type) === type));
  const approved = visible.filter((row) => row.status === 2);
  const ids = new Set(visible.map((row) => row.id));
  const receipts = payments.filter((row) => (!group || String(row.projectGroupId) === group) && (!type || ids.has(row.statementId)));
  const update = (key) => (event) => {
    const value = event.target.value;
    setForm((old) => ({ ...old, [key]: value, ...(key === "projectGroupId" ? { statementId: "" } : {}) }));
  };
  const openStatement = (row) => {
    setFormError("");
    setEditor("statement");
    setForm(row ? { ...row, projectGroupId: String(row.projectGroupId), type: String(row.type), price: String(row.price), status: String(row.status), startDate: inputDate(row.startDate), endDate: inputDate(row.endDate), issueDate: inputDate(row.issueDate), dueDate: inputDate(row.dueDate), description: row.description || "" } : { projectGroupId: group || "", number: "", title: "", type: type || "1", price: "", status: "0", startDate: today(), endDate: today(), issueDate: today(), dueDate: "", description: "" });
  };
  const openPayment = (row) => {
    setFormError(""); setEditor("payment"); setDetail(null);
    setForm({ projectGroupId: row ? String(row.projectGroupId) : group || "", statementId: row ? String(row.id) : "", price: "", paymentDate: today(), trackingNumber: "", description: "" });
  };
  const close = () => { if (!lock.current) { setEditor(null); setFormError(""); } };
  const save = async (event) => {
    event.preventDefault();
    if (lock.current) return;
    setFormError("");
    let body;
    try {
      const amount = Number(digits(form.price).replace(/[,٬]/g, ""));
      if (!Number.isSafeInteger(amount) || amount <= 0 || !form.projectGroupId) throw new Error("گروه پروژه و مبلغ صحیح و مثبت را وارد کنید.");
      body = { projectGroupId: Number(form.projectGroupId), price: amount, description: form.description };
      if (editor === "statement") {
        Object.assign(body, { number: form.number, title: form.title, type: Number(form.type), status: Number(form.status), startDate: isoDate(form.startDate), endDate: isoDate(form.endDate), issueDate: isoDate(form.issueDate), dueDate: form.dueDate ? isoDate(form.dueDate) : null });
        if (form.id) body.id = form.id;
      } else {
        Object.assign(body, { statementId: form.statementId ? Number(form.statementId) : null, paymentDate: isoDate(form.paymentDate), trackingNumber: form.trackingNumber });
      }
    } catch (err) { setFormError(err.message); return; }
    lock.current = true; setSaving(true);
    try {
      const action = editor === "payment" ? "addProjectDeposit" : form.id ? "updateProjectStatement" : "addProjectStatement";
      const { data } = await axios({ method: editor === "statement" && form.id ? "put" : "post", url: endpoint + action + "/", headers: headers(), data: body });
      if (Number(data?.code) !== 200) throw new Error(data?.message || "ثبت ناموفق بود.");
      setEditor(null); await load();
    } catch (err) {
      if (err.response?.status === 401) navigate("/Login");
      else setFormError(errorMessage(err));
    } finally { lock.current = false; setSaving(false); }
  };
  const field = (key, label, required = true, placeholder = "") => <div className="col-md-6"><label className="form-label" htmlFor={"statement-" + key}>{label}</label><input id={"statement-" + key} className="form-control" value={form[key] ?? ""} onChange={update(key)} required={required} placeholder={placeholder} disabled={saving} /></div>;
  const eligible = statements.filter((row) => String(row.projectGroupId) === form.projectGroupId && row.status === 2 && row.remainingPrice > 0);
  return (
    <div className="row wrapper_page">
      <div className="col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"><Sidebar /></div>
      <div className="col-xl-10 col-lg-9 col-md-12 col-sm-12 py-2">
        <main className="rounded p-3" style={{ background: "#f5f7fb", minHeight: "100%" }}>
          <Breadcrumbs Breadcrumb={[["صورت‌وضعیت‌ها و دریافتی‌ها", route]]} />
          <section dir="rtl" className="mt-3">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <div><h4 className="mb-1">صورت‌وضعیت‌ها و دریافتی‌ها</h4><p className="small text-muted mb-0">مدیریت مطالبات و دریافتی کارفرما به تفکیک گروه پروژه</p></div>
              <div className="d-flex gap-2"><MDBBtn outline size="sm" disabled={loading} onClick={() => load()}>بروزرسانی</MDBBtn><MDBBtn size="sm" disabled={loading || !!error} onClick={() => openStatement()}>ثبت صورت‌وضعیت</MDBBtn><MDBBtn size="sm" color="success" disabled={loading || !!error} onClick={() => openPayment()}>ثبت دریافتی</MDBBtn></div>
            </div>
            {loading ? <div className="text-center p-5"><MDBSpinner size="sm" /> در حال دریافت اطلاعات</div> : error ? <div className="alert alert-danger" role="alert">{error}</div> : <>
              <div className="bg-white border rounded-3 p-3 mb-3 row g-2 mx-0">
                <div className="col-md-6"><label htmlFor="statement-group" className="form-label">گروه پروژه</label><select id="statement-group" className="form-select" value={group} onChange={(e) => setGroup(e.target.value)}><option value="">همه گروه‌های فعال</option>{groups.map((g) => <option key={g.id} value={g.id}>{groupName(groups, g.id)}</option>)}</select></div>
                <div className="col-md-6"><label htmlFor="statement-type" className="form-label">نوع صورت‌وضعیت</label><select id="statement-type" className="form-select" value={type} onChange={(e) => setType(e.target.value)}><option value="">همه انواع</option><option value="1">اسپرینت</option><option value="2">پشتیبانی</option></select></div>
              </div>
              <div className="row g-2 mb-3">
                {[["صورت‌وضعیت تاییدشده", sum(approved, "price")], ["دریافتی تخصیص‌یافته", sum(approved, "paidPrice")], ["مطالبات باقی‌مانده", sum(approved, "remainingPrice")], ["کل دریافتی ثبت‌شده", sum(receipts, "price")]].map(([label, amount], index) => <div key={label} className="col-6 col-xl-3"><div className={"rounded-3 border p-3 h-100 " + (index === 2 ? "text-white" : "bg-white")} style={index === 2 ? { background: "#173b55" } : undefined}><div className="small mb-2">{label}</div><strong className="fs-5" style={{ overflowWrap: "anywhere" }}>{format(amount)}</strong></div></div>)}
              </div>
              <div className="bg-white border rounded-3 overflow-hidden">
                <div className="d-flex gap-2 p-3 border-bottom"><MDBBtn size="sm" outline={tab !== "statements"} onClick={() => setTab("statements")}>صورت‌وضعیت‌ها</MDBBtn><MDBBtn size="sm" outline={tab !== "payments"} onClick={() => setTab("payments")}>دریافتی‌ها</MDBBtn></div>
                <div className="table-responsive">
                {tab === "statements" ? <table className="table align-middle table-hover mb-0"><thead className="table-light"><tr><th>صورت‌وضعیت / گروه</th><th>نوع / وضعیت</th><th>تاریخ صدور</th><th>مبلغ</th><th>دریافتی</th><th>مانده</th><th>عملیات</th></tr></thead><tbody>
                  {visible.map((row) => <tr key={row.id}><td><strong>{row.title}</strong><div className="small text-muted">{row.number} · {groupName(groups, row.projectGroupId)}</div></td><td>{types[row.type]}<div className="small text-muted">{statuses[row.status]} · {settlement(row)}</div></td><td className="text-nowrap">{displayDate(row.issueDate)}</td><td>{format(row.price)}</td><td>{format(row.paidPrice)}</td><td className="fw-bold">{format(row.remainingPrice)}</td><td><div className="d-flex flex-wrap gap-1"><MDBBtn outline size="sm" onClick={() => setDetail(row)}>جزئیات</MDBBtn><MDBBtn outline size="sm" onClick={() => openStatement(row)}>ویرایش</MDBBtn><MDBBtn size="sm" color="success" disabled={row.status !== 2 || row.remainingPrice <= 0} onClick={() => openPayment(row)}>دریافتی</MDBBtn></div></td></tr>)}
                  {!visible.length && <tr><td colSpan={7} className="text-center text-muted p-4">صورت‌وضعیتی یافت نشد.</td></tr>}
                </tbody></table> : <table className="table align-middle table-hover mb-0"><thead className="table-light"><tr><th>گروه پروژه</th><th>صورت‌وضعیت</th><th>تاریخ پرداخت</th><th>شماره پیگیری</th><th>مبلغ</th><th>توضیحات</th></tr></thead><tbody>{receipts.map((row) => <tr key={row.id}><td>{groupName(groups, row.projectGroupId)}</td><td>{statements.find((s) => s.id === row.statementId)?.title || "تخصیص‌نیافته"}</td><td>{displayDate(row.paymentDate)}</td><td>{row.trackingNumber || "—"}</td><td className="fw-bold">{format(row.price)}</td><td style={{ overflowWrap: "anywhere" }}>{row.description || "—"}</td></tr>)}{!receipts.length && <tr><td colSpan={6} className="text-center text-muted p-4">دریافتی ثبت نشده است.</td></tr>}</tbody></table>}
                </div>
              </div>
            </>}
            <p className="small text-muted mt-3">مطالبات فقط از صورت‌وضعیت‌های تاییدشده محاسبه می‌شوند. دریافتی‌های تخصیص‌نیافته از مطالبات کم نمی‌شوند.</p>
          </section>
        </main>
      </div>
      {editor && <MDBModal show={true} setShow={(value) => { if (!value) close(); }} tabIndex="-1"><MDBModalDialog size="lg" scrollable centered><MDBModalContent dir="rtl"><MDBModalHeader><h5 className="mb-0">{editor === "payment" ? "ثبت دریافتی کارفرما" : form.id ? "ویرایش صورت‌وضعیت" : "ثبت صورت‌وضعیت"}</h5><button type="button" className="btn-close m-0" aria-label="بستن" onClick={close} disabled={saving}/></MDBModalHeader><form onSubmit={save}><MDBModalBody><div className="row g-3">
        <div className="col-md-6"><label className="form-label" htmlFor="editor-group">گروه پروژه</label><select id="editor-group" required className="form-select" value={form.projectGroupId} onChange={update("projectGroupId")} disabled={saving || !!form.id}><option value="">انتخاب گروه</option>{groups.map((g) => <option key={g.id} value={g.id}>{groupName(groups, g.id)}</option>)}</select></div>
        {editor === "statement" ? <>{field("number", "شماره صورت‌وضعیت")}{field("title", "عنوان")}<div className="col-md-6"><label htmlFor="editor-type" className="form-label">نوع</label><select id="editor-type" className="form-select" value={form.type} onChange={update("type")} disabled={saving}><option value="1">اسپرینت</option><option value="2">پشتیبانی</option></select></div>{field("price", "مبلغ")}{field("startDate", "شروع دوره (شمسی)", true, "۱۴۰۵/۰۹/۰۱")}{field("endDate", "پایان دوره (شمسی)")}{field("issueDate", "تاریخ صدور (شمسی)")}{field("dueDate", "سررسید (اختیاری)", false)}<div className="col-md-6"><label htmlFor="editor-status" className="form-label">وضعیت تایید</label><select id="editor-status" className="form-select" value={form.status} onChange={update("status")} disabled={saving}>{Object.entries(statuses).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></div></> : <><div className="col-md-6"><label htmlFor="editor-statement" className="form-label">صورت‌وضعیت</label><select id="editor-statement" className="form-select" value={form.statementId} onChange={update("statementId")} disabled={saving}><option value="">بدون تخصیص / پیش‌دریافت</option>{eligible.map((s) => <option key={s.id} value={s.id}>{s.title} — مانده {format(s.remainingPrice)}</option>)}</select></div>{field("price", "مبلغ دریافتی")}{field("paymentDate", "تاریخ پرداخت (شمسی)")}{field("trackingNumber", "شماره پیگیری")}</>}
        <div className="col-12"><label htmlFor="editor-description" className="form-label">توضیحات</label><textarea id="editor-description" className="form-control" rows={3} value={form.description || ""} onChange={update("description")} disabled={saving}/></div>
        </div>{formError && <div role="alert" className="alert alert-danger mt-3 mb-0">{formError}</div>}</MDBModalBody><MDBModalFooter><MDBBtn type="button" outline disabled={saving} onClick={close}>انصراف</MDBBtn><MDBBtn type="submit" disabled={saving}>{saving ? "در حال ثبت..." : "ثبت اطلاعات"}</MDBBtn></MDBModalFooter></form></MDBModalContent></MDBModalDialog></MDBModal>}
      {detail && <MDBModal show={true} setShow={(value) => { if (!value) setDetail(null); }} tabIndex="-1"><MDBModalDialog size="lg" scrollable centered><MDBModalContent dir="rtl"><MDBModalHeader><h5 className="mb-0">{detail.title}</h5><button type="button" className="btn-close m-0" aria-label="بستن" onClick={() => setDetail(null)}/></MDBModalHeader><MDBModalBody><p>{groupName(groups, detail.projectGroupId)} · {types[detail.type]} · {statuses[detail.status]}</p><p>دوره: {displayDate(detail.startDate)} تا {displayDate(detail.endDate)}</p><p>صدور: {displayDate(detail.issueDate)} · سررسید: {displayDate(detail.dueDate)}</p><p style={{ whiteSpace: "pre-wrap" }}>{detail.description || "بدون توضیحات"}</p><div className="row g-2 mb-3">{[["مبلغ", detail.price], ["دریافتی", detail.paidPrice], ["مانده", detail.remainingPrice]].map(([label, value]) => <div key={label} className="col-4"><div className="border rounded p-2"><small>{label}</small><div className="fw-bold">{format(value)}</div></div></div>)}</div><div className="table-responsive"><table className="table"><thead><tr><th>تاریخ</th><th>شماره پیگیری</th><th>مبلغ</th><th>توضیحات</th></tr></thead><tbody>{payments.filter((p) => p.statementId === detail.id).map((p) => <tr key={p.id}><td>{displayDate(p.paymentDate)}</td><td>{p.trackingNumber || "—"}</td><td>{format(p.price)}</td><td>{p.description || "—"}</td></tr>)}</tbody></table></div></MDBModalBody><MDBModalFooter><MDBBtn outline onClick={() => setDetail(null)}>بستن</MDBBtn><MDBBtn color="success" disabled={detail.status !== 2 || detail.remainingPrice <= 0} onClick={() => openPayment(detail)}>ثبت دریافتی</MDBBtn></MDBModalFooter></MDBModalContent></MDBModalDialog></MDBModal>}
    </div>
  );
}
