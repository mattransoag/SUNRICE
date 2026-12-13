function priceInfo(b) {
  const [code, date, region, season, terms] = b.meta;
  return (
    "<h3>" +
    esc([code, season, region].join(" · ")) +
    "</h3><p>Từ " +
    esc(date.split("-").reverse().join("/")) +
    " · " +
    esc(terms) +
    "</p>"
  );
}
function priceFamily(n,u){
 const i=rowSku(n,u)
 return i<0?' · Chưa liên kết':'<br><small style="display:block;max-width:280px;white-space:normal">'+catCode(i)+' · '+familyName(db.items[i],i)+'</small>'
}
function priceGrid(b, edit = false) {
  return table(
    "Sản phẩm · Quy cách|" + (edit ? "Thùng|" : "") + "1T|5T|10T|20T",
    b.rows.map(([n, u, k, ...vs], i) => [
      "<b>" + esc(db.items[rowSku(n,u)]?.n||n) + "</b><br>" + esc(u) + " × " + k + priceFamily(n,u),
      ...(edit
        ? [
            '<input aria-label="' +
              esc(n + " " + u) +
              '" class=pQty type=number min=0 max=9999 placeholder="0" style="width:80px" oninput="priceCalc()">',
          ]
        : []),
      ...vs.map(money),
    ]),
  );
}
function pricePage() {
  const { active: b, draft, history = [], orders = [] } = network.pricing || {};
  if(R===3&&!nf.rep)nf.rep=network.rows[0]?.rep;const dealers = netBase();
  return box(
    "Bảng giá & báo giá",
    btn("← Đại lý", "netTab=0;go(16)") +
      (R === 1
        ? '<details><summary>Cập nhật bảng giá Excel</summary><p>Dùng mẫu .xlsx SUNRISE, giữ tiêu đề dòng 2. Dòng 1 gồm mã, ngày dạng văn bản YYYY-MM-DD, vùng, vụ và điều kiện. Mỗi quy cách một dòng, giá nguyên đồng.</p><input type=file accept=".xlsx" onchange="priceImport(this)"></details>'
        : "") +
      (draft && R < 2
        ? "<details open><summary>Chờ Tổng giám đốc duyệt</summary>" +
          priceInfo(draft) +
          priceGrid(draft) +
          (R === 0
            ? btn("Duyệt và áp dụng", "priceApprove(true)", "primary") +
              btn("Trả lại", "priceApprove(false)")
            : "") +
          "</details>"
        : "") +
      (!b
        ? "<p>Chưa có bảng giá áp dụng. Giám đốc kinh doanh nhập Excel, Tổng giám đốc duyệt trên cùng trình duyệt.</p>"
        : priceInfo(b) +
          "<p>Đơn giá từng chai hoặc gói. Tạm tính 1T = 1 thùng. Nhập tổng số thùng mỗi quy cách trong một lần nhận của cùng đại lý.</p>" +
          '<select id=pBuyer aria-label="Đại lý" style="max-width:100%" onchange="priceCalc()"><option value="">Chọn đại lý</option>' +
          dealers
            .map(
              (d, i) =>
                '<option value="' +
                i +
                '">' +
                esc(d.n + " · " + d.addr) +
                "</option>",
            )
            .join("") +
          "</select>" +
          field('Kho xuất','zone40',regions).replace('name="zone40"','id="zone40"')+
          '<div id=pSum style="position:sticky;top:65px;background:#e3f5e9;color:#105735;padding:12px;z-index:2;border-radius:10px;margin:12px 0">Nhập số thùng để xem tổng tiền</div>' +
          "<input type=search placeholder=\"Tìm sản phẩm…\" oninput=\"document.querySelectorAll('.pQty').forEach(q=>q.closest('tr').hidden=!keyText(q.getAttribute('aria-label')).includes(keyText(this.value)))\">" +
          priceGrid(b, true) +
          "<div id=pView></div>" +
          btn("Lưu báo giá", "priceSave(0)", "primary") +
          btn("Lưu đơn nội bộ", "priceSave(1)")) +
      "<h3>Chứng từ đã lưu</h3><p>Giữ nguyên giá lúc lập. Chỉ ghi doanh thu khi xác nhận giao và thu tiền.</p>" +
      orders
        .map((o, i) =>
          dealers.some((d) => d.id === o.id && d.n === o.name)
            ? "<details><summary>" +
              esc(o.title + " · " + o.name + " · "+stage40(o)) +
              " · " +
              money(o.total) +
              "</summary>" +
              priceReceipt(o) +
              actions40(o) +
              "</details>"
            : "",
        )
        .join("") +
      (R < 2
        ? history
            .map(
              (h) =>
                "<details><summary>Giá cũ · " +
                esc(h.meta[0]) +
                "</summary>" +
                priceInfo(h) +
                priceGrid(h) +
                "</details>",
            )
            .join("")
        : ""),
  );
}
function priceReceipt(o) {
  return (
    "<div><h2>SUNRISE · " +
    esc(o.title) +
    "</h2><b>" +
    esc(o.name + " · " + o.addr) +
    "</b>" +
    priceInfo(o) +
    table(
      "Sản phẩm|Thùng|SL|Đơn giá|Thành tiền",
      o.lines.map(([n, q, s, p]) => [esc(n), q, s, money(p), money(s * p)]),
    ) +
    "<h3>" +
    o.count +
    " thùng · Mức " +
    o.tier +
    "T · " +
    money(o.total) +
    "</h3>"+CS.receipt(o)+"<p>Tạm tính theo tổng thùng của một lần nhận. 1T = 1 thùng.</p></div>"
  );
}
function pricePrint(el) {
  const w = window.open("", "_blank");
  if (!w) return no("Cho phép cửa sổ in trên trình duyệt.");
  w.document.write(
    "<meta charset=utf-8><title>SUNRISE</title><style>body{font:14px Arial}table{border-collapse:collapse;width:100%}th,td{padding:7px;border:1px solid #aaa}h2,h3{color:#075442}</style>" +
      el.outerHTML,
  );
  w.document.close();
  w.print();
  w.close();
}
function priceCalc() {
  const b = network.pricing.active,
    qs = Array.from(document.querySelectorAll(".pQty"));
  $("pView").innerHTML = "";
  if (qs.some((q) => !q.validity.valid)) {
    $("pSum").textContent = "Nhập số thùng nguyên từ 0 đến 9.999";
    return;
  }
  const count = sum(qs, (q) => +q.value),
    tiers = [1, 5, 10, 20],
    i = tiers.filter((t) => count >= t).length - 1;
  if (!count) {
    $("pSum").textContent = "Chưa chọn sản phẩm";
    return;
  }
  const lines = b.rows.flatMap(([n, u, k, ...v], j) => {
    const q = +qs[j].value;
    return q ? [[n + " · " + u + " × " + k, q, q * k, v[i], v[0],rowSku(n,u)]] : [];
  });
  const total = sum(lines, (l) => l[2] * l[3]);
  $("pSum").textContent =
    count +
    " thùng · " +
    tiers[i] +
    "T · " +
    money(total) +
    " · Giảm " +
    money(sum(lines, (l) => l[2] * l[4]) - total) +
    " so với 1T" +
    (i < 3
      ? " · Thêm " + (tiers[i + 1] - count) + " thùng lên " + tiers[i + 1] + "T"
      : "");
  const d = netBase()[$("pBuyer").value];
  const o = {
    title: "Báo giá dự kiến",
    id: d?.id,
    name: d?.n || "Chưa chọn đại lý",
    addr: d?.addr || "",
    meta: b.meta,
    lines,
    count,
    total,
    tier: tiers[i],
  };
  const detail=d?CS.apply(o,d,b.meta[0]):""
  if(d)$("pSum").textContent=count+" thùng · "+tiers[i]+"T · "+money(o.total)+" · Giảm "+money(sum(lines,l=>l[2]*l[4])-o.total)+" so với 1T"+(i<3?" · Thêm "+(tiers[i+1]-count)+" thùng lên "+tiers[i+1]+"T":"")
  $("pView").innerHTML = detail+priceReceipt(o);
  if (d) return o;
}
async function priceSave(type) {
  const o = priceCalc();
  if (!o) return no("Chọn đại lý và nhập số thùng hợp lệ.");
  if (
    !confirm(
      "Xác nhận đúng vùng, điều kiện thanh toán và mức giá của lần nhận này?",
    )
  )
    return;
  if(o.lines.some(l=>l[5]<0||hiddenSku(l[5])))return no('Có sản phẩm chưa liên kết mã hoặc đang ẩn. Kiểm tra tên và quy cách.')
  o.kind=type?'sale':'quote';o.zone=regions[+$("zone40").value];o.created=Date.now()
  if(R===2&&o.zone!==regions[0])return no('Chọn kho phụ trách.')
  o.title =
    (type ? "Đơn hàng " : "Báo giá ") + new Date().toLocaleString("vi-VN");
  const p = network.pricing;
  if (
    await persistNet({
      ...network,
      pricing: { ...p, orders: [o, ...p.orders] },
    })
  ) {
    go(16);
    document.querySelector("#pView ~ details")?.scrollIntoView();
  }
}
async function priceImport(el) {
  try {
    const file = el.files[0];
    if (!file || file.size > 5e6) throw Error();
    const [m, h, ...rows] = parseOffice(
      new Uint8Array(await file.arrayBuffer()),
      "xlsx",
      true,
    )[0].rows;
    if (!el.isConnected || R !== 1 || file !== el.files[0]) return;
    const meta = m.slice(0, 5),
      seen = new Set();
    if (
      h.join("|") !== "Sản phẩm|Quy cách|SL/thùng|1T|5T|10T|20T" ||
      !rows.length ||
      meta.some((x) => !x.trim()) ||
      new Date(meta[1]).toISOString().slice(0, 10) !== meta[1]
    )
      throw Error();
    for (const r of rows) {
      const k = r.slice(0, 2).join("|").trim().toUpperCase();
      if (!r[0].trim() || !r[1].trim() || seen.has(k) || r.hiddenRow)
        throw Error();
      seen.add(k);
      for (let i = 2; i < 7; i++) {
        r[i] = Number(r[i]);
        if (
          !Number.isSafeInteger(r[i]) ||
          r[i] < 1 ||
          r[i] > (i === 2 ? 10000 : 1e9) ||
          (i > 3 && r[i] > r[i - 1])
        )
          throw Error();
      }
    }
    if (
      !confirm(
        "Trình duyệt " +
          meta[0] +
          " gồm " +
          rows.length +
          " dòng, thay bản nháp nếu có?",
      )
    )
      return;
    const p = network.pricing || { orders: [], history: [] };
    if (
      await persistNet({ ...network, pricing: { ...p, draft: { meta, rows } } })
    )
      go(16);
  } catch {
    no("Kiểm tra mẫu, ngày, dòng ẩn, quy cách trùng hoặc giá không hợp lệ.");
  }
}
async function priceApprove(ok) {
  if (R !== 0) return;
  const p = network.pricing;
  if (
    ok &&
    p.draft.meta[1] >
      new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Ho_Chi_Minh" })
  )
    return no("Chưa đến ngày áp dụng.");
  if (
    !confirm(
      ok ? "Áp dụng bảng giá này cho chứng từ mới?" : "Trả lại và bỏ bản nháp?",
    )
  )
    return;
  const next = { ...p, draft: null };
  if (ok) {
    const ids=p.draft.rows.map(r=>rowSku(...r))
    if(ids.includes(-1)||new Set(ids).size!==ids.length)return no('Kiểm tra các mã chưa liên kết hoặc bị trùng trong bảng giá. Bảng cũ vẫn được giữ.')
    if (p.active) next.history = [p.active, ...p.history];
    next.active = p.draft;
  }
  if (await persistNet({ ...network, pricing: next })) go(16);
}
const originalNetPage33=netPage,originalPersist33=persistNet
netPage=function(){
 if(!vaultKey||!network)return originalNetPage33()
 if(netTab===4)return pricePage()
 return btn("Bảng giá & báo giá","netTab=4;go(16)","primary")+originalNetPage33()
}
persistNet=function(d){
 if(network?.pricing&&!d.pricing)d={...d,pricing:network.pricing}
 return originalPersist33(d)
}
document.querySelector(".logo small").textContent="Phân phối • V4.0"
