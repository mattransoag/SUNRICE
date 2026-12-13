(() => {
  const staffOK = () => [0, 1, 2, 3, 5, 6].includes(R),
    oldGo = go,
    oldEnter = enter,
    oldLogin = login;
  let session,
    timer,
    epoch = 0,
    url,
    request = 0;
  const embedded = document.getElementById("guidePayload");
  function embeddedFile() {
    const data = embedded.textContent;
    return {
      slice(a, b) {
        const start = Math.floor(a / 3),
          raw = atob(data.slice(start * 4, Math.ceil(b / 3) * 4));
        const bytes = new Uint8Array(b - a);
        for (let i = 0; i < bytes.length; i++)
          bytes[i] = raw.charCodeAt(i + (a % 3));
        return new Blob([bytes]);
      },
    };
  }
  function clearImage() {
    request++;
    if (url) URL.revokeObjectURL(url);
    url = null;
  }
  let pending=null;function lock() {pending=null;
    clearTimeout(timer);
    clearImage();
    if(session&&pop.querySelector("[data-source40]")){pop.close();pop.replaceChildren()}
    session = null;
    epoch++;
    if (page === 17) app.replaceChildren();
  }
  function renew() {
    clearTimeout(timer);
    if (session)
      timer = setTimeout(() => {
        lock();
        if (page === 17) go(17);
      }, 900000);
  }
  function attach() {
    if (!staffOK() || $("guideNav")) return;
    const anchor =
      nav.querySelector('button[onclick^="go(14)"]') ||
      nav.querySelector("button");
    anchor.insertAdjacentHTML(
      "afterend",
      '<button id="guideNav" onclick="go(17);scrollTo(0,0)">' +
        icon(9) +
        "Tài liệu hướng dẫn</button>",
    );
  }
  function version() {
    document.querySelector(".logo small").textContent = "Phân phối • V4.1";
    const f = app.querySelector("footer");
    if (f) f.textContent = f.textContent.replace(/V3\.[23]/, "V4.1");
  }
  go = function (i) {
    clearImage();
    if (+i !== 17 || !staffOK()) {
      oldGo(i);
      attach();
      version();
      return;
    }
    side.classList.remove("show");
    page = 17;
    nav.querySelectorAll(".on").forEach((b) => b.classList.remove("on"));
    attach();
    $("guideNav").classList.add("on");
    app.innerHTML =
      "<div class=row><h1>Tài liệu hướng dẫn</h1>" +
      (session ? btn("Khóa tài liệu", "guideUI.lock()") : "") +
      '</div><div id="guideMain"></div>';
    if (session) list();
    else
      $("guideMain").innerHTML = box(
        "Thư viện nội bộ",
        "<p>Dành cho nhân sự SUNRISE. Dùng khóa hướng dẫn riêng, không dùng khóa đại lý.</p>" +
          (embedded
            ? ""
            : "<label>Gói tài liệu SUNRISE (.srg)<input id=gFile type=file></label>") +
          '<label>Khóa hướng dẫn (.txt)<input id=gKey type=file accept=".txt"></label><p id=gStatus role=status></p>' +
          btn("Mở tài liệu", "guideUI.open()", "primary"),
      );
  };
  enter = function (j) {
    lock();
    oldEnter(j);
    if (location.hash === "#guides" && staffOK()) go(17);
  };
  login = function () {
    lock();
    if (page === 17) go(17);
    oldLogin();
  };
  addEventListener("pagehide", () => {
    lock();
    if (page === 17) go(17);
  });
  for (const ev of ["pointerdown", "keydown", "scroll"])
    addEventListener(
      ev,
      () => {
        if (page === 17 && session) renew();
      },
      { passive: true },
    );
  async function decrypt(key, data, tag) {
    return crypto.subtle.decrypt(
      {
        name: "AES-GCM",
        iv: data.slice(0, 12),
        additionalData: new TextEncoder().encode(tag),
      },
      key,
      data.slice(12),
    );
  }
  async function openGuide() {
    if (!staffOK() || page !== 17) return;
    const status = $("gStatus"),
      id = ++epoch,
      file = $("gKey").files[0];
    status.textContent = "Đang kiểm tra…";
    try {
      if (!file || file.size > 200) throw Error();
      const hex = (await file.text()).trim();
      if (!/^[a-f0-9]{64}$/i.test(hex)) throw Error();
      const key = await crypto.subtle.importKey(
        "raw",
        Uint8Array.from(hex.match(/../g), (x) => parseInt(x, 16)),
        "AES-GCM",
        false,
        ["decrypt"],
      );
      const src = embedded ? embeddedFile() : $("gFile").files[0];
      const len = new DataView(await src.slice(0, 4).arrayBuffer()).getUint32(
        0,
        true,
      );
      if (len > 5e6) throw Error();
      const books = JSON.parse(
        new TextDecoder().decode(
          await decrypt(
            key,
            await src.slice(4, len + 4).arrayBuffer(),
            "SUNRISE-guides",
          ),
        ),
      );
      if (!staffOK() || !status.isConnected || id !== epoch) return;
      session = { key, books, src, offset: len + 4, query: "" };
      renew();
      go(17);if(pending!==null){const k=pending;pending=null;window.guideUI.product(k)}
    } catch {
      if (status.isConnected && id === epoch)
        status.textContent = "Kiểm tra lại gói tài liệu và tệp khóa hướng dẫn.";
    }
  }
  function allowed() {
    return staffOK() && page === 17 && session;
  }
  function list() {
    if (!allowed()) return;
    $("guideMain").innerHTML = box(
      "Tra cứu theo nhóm",
      "<p>" +
        session.books.length +
        " tài liệu · 4 nhóm · " +
        sum(session.books, (b) => b[1].length) +
        ' trang · Bản đọc tĩnh từ tài liệu công ty. Đối chiếu nhãn hiện hành trước khi tư vấn.</p><input type=search style="width:100%" id=gFind placeholder="Tìm tên sản phẩm, hoạt chất, nhóm…" value="' +
        esc(session.query) +
        '" oninput="guideUI.filter()"><div id=gHits style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px;margin-top:16px"></div>',
    );
    filter();
  }
  function filter() {
    if (!allowed()) return;
    session.query = $("gFind").value;
    const q = keyText(session.query);
    const sections=[[5,2,1],[4,6],[3],[7],[0]]
    $("gHits").style.display='block'
    $("gHits").innerHTML=sections.map((ids,k)=>{
      const title=families[k]||'Bảng tra cứu chung'
      const cards=ids.map(i=>{
          const [name,ps]=session.books[i]
          const all=!q||keyText(name).includes(q)||keyText(title).includes(q)
           const hits = ps
            .map((p, j) => (all || keyText(p[2]).includes(q) ? j : -1))
            .filter((j) => j >= 0);
          if (!hits.length) return "";
          return (
            '<div style="border:1px solid #d8e7de;border-radius:14px;padding:16px;background:#f8fcf9"><small style="color:#087451">' +
            (i ? "POWERPOINT" : "PDF") +
            " · " +
            ps.length +
            " trang</small><h3>" +
            (i===1?"Tài liệu bổ sung · ":"")+esc(name) +
            "</h3>" +
            (all
              ? btn("Mở tài liệu →", "guideUI.read(" + i + ",0)", "primary")
              : hits
                  .map((j) =>
                    btn(
                      "Trang " + (j + 1),
                      "guideUI.read(" + i + "," + j + ")",
                    ),
                  )
                  .join(" ")) +
            "</div>"
          );
        })
        .join("")
        return cards?'<h3 style="margin:20px 0 10px;color:#075442;font-size:15px;line-height:1.5">'+title+'</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px">'+cards+'</div>':''
      }).join("")||"<p>Không tìm thấy trang phù hợp.</p>";
  }
  async function read(i, j) {
    if (!allowed()) return;
    const [name, ps] = session.books[i];
    if (!ps[j]) return;
    clearImage();
    const token = request,
      [start, size, txt] = ps[j],
      { src, key, offset } = session;
    $("guideMain").innerHTML = box(
      (i?families[[0,0,0,2,1,0,1,3][i]]+" · ":"")+esc(name),
      "<div class=item>" +
        btn("← Thư viện", "guideUI.list()") +
        (j ? btn("Trước", "guideUI.read(" + i + "," + (j - 1) + ")") : "") +
        '<select aria-label="Trang" onchange="guideUI.read(' +
        i +
        ',+this.value)">' +
        ps
          .map(
            (_, k) =>
              '<option value="' +
              k +
              '" ' +
              (k === j ? "selected" : "") +
              ">" +
              (k + 1) +
              " / " +
              ps.length +
              "</option>",
          )
          .join("") +
        "</select>" +
        (j + 1 < ps.length
          ? btn("Sau", "guideUI.read(" + i + "," + (j + 1) + ")", "primary")
          : "") +
        btn("Phóng to / Thu nhỏ", "guideUI.zoom()") +
        '</div><div style="overflow:auto;margin:12px 0"><img id=gImage style="width:100%;display:block;max-width:none" alt="Trang ' +
        (j + 1) +
        '"></div><details><summary>Văn bản trích xuất</summary><p style="overflow-wrap:anywhere">' +
        esc(txt) +
        "</p></details>",
    );
    try {
      const bytes = await decrypt(
        key,
        await src.slice(offset + start, offset + start + size).arrayBuffer(),
        i + "-" + j,
      );
      if (token !== request || !allowed()) return;
      url = URL.createObjectURL(new Blob([bytes], { type: "image/jpeg" }));
      $("gImage").src = url;
    } catch {
      if (token === request && allowed())
        $("gImage").alt = "Trang bị lỗi. Vui lòng mở lại gói gốc.";
    }
  }
  window.guideUI = {
    profile(i){
      if(!staffOK()||!session)return ''
      const ref=db.items[i].ref
      if(!ref)return '<p>Chưa đối chiếu được hoạt chất với danh mục gốc.</p>'
      const [pg,a,al,b,bl]=source40[ref],src=session.books[0][1][pg][2]
      return '<div data-source40><p><b>Hoạt chất</b> · '+esc(src.slice(a,a+al))+'</p><p><b>Công dụng theo tài liệu</b> · '+esc(src.slice(b,b+bl))+'</p></div>'
    },
    product(i){
      if(!staffOK())return
      pop.close();go(17)
      if(!session){pending=i;return}
      const t=db.items[i]
      if(t.ref)return read(0,source40[t.ref][0])
      $("gFind").value=t.n.replace(/ SUNRISE$/i,'');filter()
    },
    open: openGuide,
    filter,
    read,
    list() {
      clearImage();
      list();
    },
    zoom() {
      const img = $("gImage");
      if (img) img.style.width = img.style.width === "100%" ? "1440px" : "100%";
    },
    lock() {
      lock();
      if (page === 17) go(17);
    },
  };
  attach();
  version();
  if (location.hash === "#guides" && staffOK()) go(17);
})();
