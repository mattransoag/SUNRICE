const $ = (s) => document.getElementById(s),
  money = (n) => Math.round(n).toLocaleString("vi-VN") + " ₫",
  short = (n) => +(n / 1e6).toFixed(2) + " tr",
  esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;"),
  sum = (a, f) => a.reduce((t, x) => t + f(x), 0),
  opts = (a) =>
    a.map((x, i) => `<option value="${i}">${esc(x)}</option>`).join(""),
  regions = ["An Giang", "Đồng Tháp", "Long An"],
  colors = ["#098357", "#ff9929", "#58b9b1"],
  icons = [
    '<svg\n  class="lucide lucide-layout-dashboard"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="7" height="9" x="3" y="3" rx="1" />\n  <rect width="7" height="5" x="14" y="3" rx="1" />\n  <rect width="7" height="9" x="14" y="12" rx="1" />\n  <rect width="7" height="5" x="3" y="16" rx="1" />\n</svg>',
    '<svg\n  class="lucide lucide-shopping-cart"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />\n  <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />\n  <circle cx="18" cy="20" r="2" />\n  <circle cx="8" cy="20" r="2" />\n</svg>',
    '<svg\n  class="lucide lucide-store"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" />\n  <path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" />\n  <path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" />\n</svg>',
    '<svg\n  class="lucide lucide-boxes"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3z" />\n  <path d="m7 16.5-4.74-2.85" />\n  <path d="m7 16.5 5-3" />\n  <path d="M7 16.5v5.17" />\n  <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5z" />\n  <path d="m17 16.5-5-3" />\n  <path d="m17 16.5 4.74-2.85" />\n  <path d="M17 16.5v5.17" />\n  <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0z" />\n  <path d="M12 8 7.26 5.15" />\n  <path d="m12 8 4.74-2.85" />\n  <path d="M12 13.5V8" />\n</svg>',
    '<svg\n  class="lucide lucide-wallet"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />\n  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />\n</svg>',
    '<svg\n  class="lucide lucide-clipboard-list"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />\n  <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />\n  <path d="M12 11h4" />\n  <path d="M12 16h4" />\n  <path d="M8 11h.01" />\n  <path d="M8 16h.01" />\n</svg>',
    '<svg\n  class="lucide lucide-scan-search"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M3 7V5a2 2 0 0 1 2-2h2" />\n  <path d="M17 3h2a2 2 0 0 1 2 2v2" />\n  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />\n  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />\n  <circle cx="12" cy="12" r="3" />\n  <path d="m16 16-1.9-1.9" />\n</svg>',
    '<svg\n  class="lucide lucide-chart-no-axes-combined"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 16v5" />\n  <path d="M16 14.639V21" />\n  <path d="M20 10.656V21" />\n  <path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" />\n  <path d="M4 18.463V21" />\n  <path d="M8 14.656V21" />\n</svg>',
    '<svg\n  class="lucide lucide-cloud-sun"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 2v2" />\n  <path d="m4.93 4.93 1.41 1.41" />\n  <path d="M20 12h2" />\n  <path d="m19.07 4.93-1.41 1.41" />\n  <path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" />\n  <path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6" />\n</svg>',
    '<svg\n  class="lucide lucide-files"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" />\n  <path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" />\n  <path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />\n</svg>',
    '<svg\n  class="lucide lucide-trophy"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2" />\n  <path d="M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2" />\n  <path d="M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3" />\n  <path d="M4 22h16" />\n  <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" />\n  <path d="M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3" />\n</svg>',
    '<svg\n  class="lucide lucide-users"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />\n  <path d="M16 3.128a4 4 0 0 1 0 7.744" />\n  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />\n  <circle cx="9" cy="7" r="4" />\n</svg>',
    '<svg\n  class="lucide lucide-wheat"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M2 22 16 8" />\n  <path d="M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />\n  <path d="M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />\n  <path d="M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94" />\n  <path d="M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4" />\n  <path d="M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />\n  <path d="M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />\n  <path d="M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0" />\n</svg>',
    '<svg\n  class="lucide lucide-shopping-bag"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M16 10a4 4 0 0 1-8 0" />\n  <path d="M3.103 6.034h17.794" />\n  <path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z" />\n</svg>',
    '<svg\n  class="lucide lucide-bell"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M10.268 21a2 2 0 0 0 3.464 0" />\n  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />\n</svg>',
    '<svg\n  class="lucide lucide-search"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m21 21-4.34-4.34" />\n  <circle cx="11" cy="11" r="8" />\n</svg>',
    '<svg\n  class="lucide lucide-menu"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M4 5h16" />\n  <path d="M4 12h16" />\n  <path d="M4 19h16" />\n</svg>',
    '<svg\n  class="lucide lucide-chevrons-left"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m11 17-5-5 5-5" />\n  <path d="m18 17-5-5 5-5" />\n</svg>',
    '<svg\n  class="lucide lucide-log-out"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="m16 17 5-5-5-5" />\n  <path d="M21 12H9" />\n  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />\n</svg>',
    '<svg\n  class="lucide lucide-circle-dollar-sign"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <circle cx="12" cy="12" r="10" />\n  <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />\n  <path d="M12 18V6" />\n</svg>',
    '<svg\n  class="lucide lucide-package-check"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 22V12" />\n  <path d="m16 17 2 2 4-4" />\n  <path d="M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753" />\n  <path d="M3.29 7 12 12l8.71-5" />\n  <path d="m7.5 4.27 8.997 5.148" />\n</svg>',
    '<svg\n  class="lucide lucide-arrow-up-right"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M7 7h10v10" />\n  <path d="M7 17 17 7" />\n</svg>',
    '<svg\n  class="lucide lucide-calendar-days"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M8 2v3" />\n  <path d="M16 2v3" />\n  <rect x="3" y="3" width="18" height="18" rx="2" />\n  <path d="M3 9h18" />\n  <path d="M8 13h.01" />\n  <path d="M12 13h.01" />\n  <path d="M16 13h.01" />\n  <path d="M8 17h.01" />\n  <path d="M12 17h.01" />\n  <path d="M16 17h.01" />\n</svg>',
    '<svg\n  class="lucide lucide-map-pin"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />\n  <circle cx="12" cy="10" r="3" />\n</svg>',
    '<svg\n  class="lucide lucide-badge-check"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76" />\n  <path d="m16 9-5.5 5.5L8 12" />\n</svg>',
    '<svg\n  class="lucide lucide-plus"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M5 12h14" />\n  <path d="M12 5v14" />\n</svg>',
    '<svg\n  class="lucide lucide-sun"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <circle cx="12" cy="12" r="4" />\n  <path d="M12 2v2" />\n  <path d="M12 20v2" />\n  <path d="m4.93 4.93 1.41 1.41" />\n  <path d="m17.66 17.66 1.41 1.41" />\n  <path d="M2 12h2" />\n  <path d="M20 12h2" />\n  <path d="m6.34 17.66-1.41 1.41" />\n  <path d="m19.07 4.93-1.41 1.41" />\n</svg>',
    '<svg\n  class="lucide lucide-chart-pie"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />\n  <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />\n</svg>',
    '<svg\n  class="lucide lucide-truck"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />\n  <path d="M15 18H9" />\n  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />\n  <circle cx="17" cy="18" r="2" />\n  <circle cx="7" cy="18" r="2" />\n</svg>',
    '<svg\n  class="lucide lucide-percent"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <line x1="19" x2="5" y1="5" y2="19" />\n  <circle cx="6.5" cy="6.5" r="2.5" />\n  <circle cx="17.5" cy="17.5" r="2.5" />\n</svg>',
    '<svg\n  class="lucide lucide-target"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <circle cx="12" cy="12" r="10" />\n  <circle cx="12" cy="12" r="6" />\n  <circle cx="12" cy="12" r="2" />\n</svg>',
    '<svg\n  class="lucide lucide-user-round"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <circle cx="12" cy="8" r="5" />\n  <path d="M20 21a8 8 0 0 0-16 0" />\n</svg>',
    '<svg\n  class="lucide lucide-download"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <path d="M12 15V3" />\n  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />\n  <path d="m7 10 5 5 5-5" />\n</svg>',
    '<svg\n  class="lucide lucide-qr-code"\n  xmlns="http://www.w3.org/2000/svg"\n  width="24"\n  height="24"\n  viewBox="0 0 24 24"\n  fill="none"\n  stroke="currentColor"\n  stroke-width="2"\n  stroke-linecap="round"\n  stroke-linejoin="round"\n>\n  <rect width="5" height="5" x="3" y="3" rx="1" />\n  <rect width="5" height="5" x="16" y="3" rx="1" />\n  <rect width="5" height="5" x="3" y="16" rx="1" />\n  <path d="M21 16h-3a2 2 0 0 0-2 2v3" />\n  <path d="M21 21v.01" />\n  <path d="M12 7v3a2 2 0 0 1-2 2H7" />\n  <path d="M3 12h.01" />\n  <path d="M12 3h.01" />\n  <path d="M12 16v.01" />\n  <path d="M16 12h1" />\n  <path d="M21 12v.01" />\n  <path d="M12 21v-1" />\n</svg>',
  ];
const icon = (i) => icons[i];
const now = new Date(),
  day = 86400000,
  date = (t) => new Date(t).toLocaleDateString("vi-VN"),
  age = (o) => Math.max(0, Math.floor((Date.now() - o.t) / day));
let db = JSON.parse(
  localStorage.getItem("sunV2") || localStorage.getItem("sunV1") || "null",
) || {
  a: [
    "Tân Phú",
    "Đồng Sen",
    "Hưng Thịnh",
    "An Nông",
    "Minh Tâm",
    "Bình An",
    "Phú Lộc",
    "Hòa Bình",
    "Thành Đạt",
  ].map((n, i) => ({
    n,
    r: i % 3,
    u: "daily0" + (i + 1),
    h: ["Văn An", "Minh Châu", "Quốc Bảo"][i % 3],
    s: "09xx xxx 00" + i,
    k: [70, 90, 50, 40],
  })),
  p: [
    ["SR-01 • Bảo vệ lúa", 185000, "Chính"],
    ["SR-02 • Bảo vệ cây ăn trái", 245000, "Chính"],
    ["SR-03 • Chất hỗ trợ", 95000, "Phụ"],
    ["SR-04 • Dinh dưỡng lá", 125000, "Phụ"],
  ],
  o: Array.from({ length: 84 }, (_, i) => ({
    a: (i * 5) % 9,
    p: i % 4,
    q: 30 + ((i * 17) % 130),
    t: +now - (i * 2 + (i % 3)) * day,
    c: i % 2 ? 5 : 0,
    h: 2,
    e: 2,
    m: i % 2 ? "Đông Xuân" : "Tiêu chuẩn",
    status: i < 3 ? i % 2 : 2,
    paid: i % 4 === 3 || i > 55 ? 1 : 0,
  })),
  survey: [],
  rival: [],
  policy: [],
};
let page = 0,
  region = 0,
  period = 0,
  R,
  A,
  O,
  all,
  net = (o) => Math.round(db.p[o.p][1] * o.q * (1 - o.c / 100)),
  gross = (o) => db.p[o.p][1] * o.q,
  states = [
    "Chờ duyệt",
    "Đang giao",
    "Đã giao",
    "Chờ xuất kho",
    "Chờ ngoại lệ",
    "Đã hủy",
  ],
  timer;
function btn(t, fn, cl = "") {
  return `<button type="button" class="${cl}" onclick="${fn}">${t}</button>`;
}
function box(title, body, action = "") {
  return `<section><div class=row><h2>${title}</h2>${action}</div>${body}</section>`;
}
function table(head, rows) {
  return (
    "<div class=scroll><table><tr>" +
    head
      .split("|")
      .map((h) => "<th>" + h + "</th>")
      .join("") +
    "</tr>" +
    rows
      .map(
        (row) =>
          "<tr>" + row.map((x) => "<td>" + x + "</td>").join("") + "</tr>",
      )
      .join("") +
    "</table>" +
    (rows.length ? "" : "<p>Chưa có dữ liệu trong phạm vi này.</p>") +
    "</div>"
  );
}
function code(o) {
  return "SR-" + (1001 + db.o.length - db.o.indexOf(o));
}
function chart(items) {
  let max = Math.max(1, ...items.map((x) => x[1]));
  return (
    "<div class=bars>" +
    items
      .map(
        ([l, v], i) =>
          `<div class=bar><b>${+(v / 1e6).toFixed(1)}</b><div style="height:${(v / max) * 165}px;background:${i === items.length - 1 ? "#ff9628" : "#0a9162"}"></div><small>${l}</small></div>`,
      )
      .join("") +
    "</div>"
  );
}
function field(l, n, t = "text", v = "", min = 0, max = 999999) {
  return (
    "<label>" +
    l +
    (Array.isArray(t)
      ? '<select name="' + n + '">' + opts(t) + "</select>"
      : '<input required maxlength=140 name="' +
        n +
        '" type="' +
        t +
        '" value="' +
        esc(v) +
        '" min="' +
        min +
        '" max="' +
        max +
        '">') +
    "</label>"
  );
}
function modal(title, html, fn, txt = "Lưu") {
  pop.innerHTML =
    "<div class=row><h2>" +
    title +
    "</h2>" +
    btn("✕", "pop.close()") +
    "</div><form>" +
    html +
    (fn ? "<button class=primary>" + txt + "</button>" : "") +
    "</form>";
  pop.showModal();
  pop.scrollTop = 0;
  let f = pop.querySelector("form");
  f.onsubmit = async (e) => {
    e.preventDefault();
    if (!fn) return;
    let data = Object.fromEntries(new FormData(f));
    let ok = await fn(data);
    if (ok === false) return;
    pop.close();
    if (ok !== "skip") save();
  };
  return f;
}
const pick = () =>
  field(
    "Đại lý",
    "a",
    A.map((j) => db.a[j].n),
  );
function dealer() {
  modal(
    "Thêm đại lý",
    field("Tên đại lý", "n") +
      (R === 2 ? "" : field("Vùng", "r", regions)) +
      field("Tên đăng nhập", "u") +
      field("Họ tên", "h") +
      field("Điện thoại", "s", "tel"),
    (d) => {
      if (
        db.a.some((a) => a.u.trim().toLowerCase() === d.u.trim().toLowerCase())
      ) {
        alert("Tên đăng nhập đã tồn tại");
        return false;
      }
      region = 0;
      db.a.push({ ...d, r: +(d.r || 0), k: [0, 0, 0, 0] });
    },
  );
}
function report(s) {
  modal(
    s ? "Khảo sát thị trường" : "Đánh giá đối thủ",
    pick() +
      field(
        s ? "Tiềm năng" : "Tên đối thủ",
        "x",
        s ? ["Cao", "Vừa", "Thấp"] : "text",
      ) +
      field(s ? "Nhu cầu" : "Ưu đãi cạnh tranh", "y") +
      field(s ? "Đề xuất" : "Điểm mạnh và điểm yếu", "z"),
    (d) =>
      db[s ? "survey" : "rival"].unshift({
        a: A[d.a],
        d: date(Date.now()),
        v: [d.x, d.y, d.z],
      }),
  );
}
function policy() {
  if (R !== 1) return;
  modal(
    "Đăng chính sách",
    field("Kỳ", "k", ["Tháng", "Vụ", "Năm"]) +
      field("Nội dung", "n") +
      '<label>PDF tùy chọn, tối đa 500 KB<input type=file name=file accept="application/pdf"></label>',
    async (d) => {
      let f = "";
      if (d.file.size) {
        if (d.file.size > 500000 || d.file.type !== "application/pdf") {
          alert("Chọn PDF dưới 500 KB");
          return false;
        }
        f = await new Promise((res) => {
          let r = new FileReader();
          r.onload = () => res(r.result);
          r.readAsDataURL(d.file);
        });
      }
      db.policy.unshift({ k: ["Tháng", "Vụ", "Năm"][d.k], n: d.n, f });
    },
  );
}
function csv() {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(
      [
        "\ufeff" +
          [
            [
              "Mã",
              "Đại lý",
              "Ngày",
              "Sản phẩm",
              "Số lượng",
              "Chương trình",
              "Sau CK",
              "Giao hàng",
              "Đã thu",
            ],
            ...O.map((o) => [
              code(o),
              db.a[o.a].n,
              date(o.t),
              db.p[o.p][0],
              o.q,
              o.m,
              net(o),
              states[o.status],
              received(o),
            ]),
          ]
            .map((r) =>
              r
                .map(
                  (v) =>
                    '"' +
                    String(v)
                      .replace(/^[\\s=+@-]/, "'$&")
                      .replaceAll('"', '""') +
                    '"',
                )
                .join(","),
            )
            .join("\r\n"),
      ],
      { type: "text/csv" },
    ),
  );
  a.download = "SUNRISE.csv";
  a.click();
}

const roles = [
    "Tổng Giám đốc",
    "GĐ kinh doanh",
    "Trưởng vùng",
    "Nhân viên",
    "Đại lý",
    "Kế toán",
    "Thủ kho",
  ],
  pages = [
    "Tổng quan",
    "Đơn hàng",
    "Hồ sơ đại lý",
    "Kho & sản phẩm",
    "Công nợ",
    "Khảo sát",
    "Đối thủ",
    "Dự toán",
    "Thời tiết",
    "Chính sách",
    "Thi đua & quà tặng",
    "Đội ngũ & tuyến",
    "Mùa vụ",
    "Cổng đại lý",
    "Sản phẩm công ty",
  ],
  rights = [
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12],
    [13, 1, 3, 4, 8, 9, 10],
    [0, 1, 2, 4, 9],
    [0, 1, 3, 8],
  ],
  seasons = ["Đông Xuân", "Hè Thu", "Thu Đông"],
  staff = [
    "Minh Anh",
    "Hoàng Nam",
    "Thanh Trúc",
    "Văn Hùng",
    "Quốc Việt",
    "Ngọc Mai",
  ],
  fmt = (n) => Math.round(n).toLocaleString("vi-VN"),
  dateInput = (t) => new Date(t + 7 * 36e5).toISOString().slice(0, 10),
  today = dateInput(Date.now()),
  getDays = () => [30, 90, 365][period],
  b = (t, f) => btn(t, f, "link"),
  panel = (t, html) => modal(t, html),
  no = (t) => {
    alert(t);
    return false;
  },
  pill = (s, c = "") => `<span class="badge ${c}">${s}</span>`,
  stat = (l, v, i, t, fn, c = "") =>
    `<section tabindex=0 role=button class=kpi onclick="${fn}" onkeydown="if(event.key==='Enter')this.click()"><div class=row><b>${l}</b><i class="${c}">${icon(i)}</i></div><strong>${v}</strong><small>${t}${icon(21)}</small></section>`;
let target = 0,
  allActive,
  debts,
  rev,
  paidTotal,
  late,
  logs,
  valid,
  sales,
  rank,
  receipts;
R = +(sessionStorage.getItem("sr-role") || 0);
if (!db.lots) {
  Object.assign(db, {
    lots: [],
    moves: [],
    visits: [],
    tickets: [],
    awards: [],
    crops: [],
    levels: [5, 4, 3, 1.5, 0],
    goal: 250000000,
    plans: [],
  });
  regions.forEach((r, j) => {
    db.p.forEach((p, k) =>
      db.lots.push({
        j,
        k,
        n: "L" + (101 + j * 10 + k),
        q: 95 + j * 30 + k * 65,
        made: "2026-01-10",
        expiry: dateInput(+now + (j === k ? 25 : 365 + k) * day),
      }),
    );
    db.crops.push({
      r: j,
      season: j,
      area: [1250, 980, 820][j],
      crop: ["Lúa", "Cây ăn trái", "Rau màu"][j],
      q: [680, 540, 320][j],
      p: j,
    });
    db.survey.push({
      a: j,
      d: date(now),
      v: [j === 1 ? "Vừa" : "Cao", "Bổ sung hàng đầu vụ", "Cập nhật bảng giá"],
    });
    db.rival.push({
      a: j,
      d: date(now),
      v: [
        "Nhãn " + String.fromCharCode(65 + j),
        3 + j + "%",
        "Hỗ trợ giao hàng",
      ],
    });
  });
  db.o.forEach((o) => {
    o.t = Math.min(+now, o.t);
    o.ledger = o.paid ? [{ t: o.t, n: o.received ?? net(o) }] : [];
  });
}
if (!localStorage.getItem("sunV2")) {
  try {
    localStorage.setItem("sunV2", JSON.stringify(db));
  } catch {}
}
const idx = (o) => db.o.indexOf(o),
  nameOf = (j) => esc(db.a[j].n),
  agent = (j) => db.a[j].agent ?? j % 6,
  limit = (j) => db.a[j].limit ?? 150000000,
  addDay = (t) => dateInput(t),
  received = (o) => sum(o.ledger, (x) => x.n),
  balance = (o) => (o.paid || o.status === 5 ? 0 : net(o) - received(o)),
  ageLimit = (o) => 90 + (o.extra || 0),
  daysLeft = (o) => ageLimit(o) - age(o),
  out = (j) =>
    sum(
      db.o.filter((o) => o.a === j),
      balance,
    ),
  available = (j, k) =>
    sum(
      db.lots.filter((l) => l.j === j && l.k === k && l.expiry >= today),
      (l) => l.q,
    ),
  rate = (o) =>
    age(o) > 90
      ? 0
      : o.levels
        ? o.levels[[0, 15, 30, 60, 90].findIndex((n) => age(o) <= n)]
        : age(o) <= 30
          ? o.e
          : 0,
  due = (o) => Math.round((balance(o) * (100 - rate(o))) / 100),
  com = (o) =>
    o.status === 2 && o.paid && !o.returned
      ? Math.round((received(o) * o.h) / 100)
      : 0;
function save() {
  try {
    localStorage.setItem("sunV2", JSON.stringify(db));
  } catch {
    alert("Không đủ dung lượng. Thay đổi chỉ có trong phiên này.");
    go(page);
    return;
  }
  go(page);
  note.textContent = "Đã lưu trên thiết bị";
  clearTimeout(timer);
  timer = setTimeout(() => (note.textContent = ""), 1700);
}
function menu() {
  if (innerWidth <= 1050) {
    document.body.classList.remove("compact");
    side.classList.toggle("show");
  } else document.body.classList.toggle("compact");
}
function login() {
  panel(
    "Đăng nhập demo",
    "<div class=login>" +
      document.querySelector(".logo img").outerHTML +
      "<p>Chọn vai trò để trải nghiệm • Dữ liệu mẫu lưu trên thiết bị</p>" +
      roles
        .map((x, j) =>
          btn(
            icon([0, 7, 12, 11, 2, 4, 3][j]) +
              x +
              ["", "", " • An Giang", " • Minh Anh", " • Tân Phú", "", ""][j],
            "enter(" + j + ")",
            R === j ? "on" : "",
          ),
        )
        .join("") +
      "</div>",
  );
}
function enter(j) {
  R = j;
  sessionStorage.setItem("sr-role", j);
  region = period = 0;
  pop.close();
  go(rights[j][0]);
}
function go(i) {
  if (!rights[R].includes(i)) i = rights[R][0];
  side.classList.remove("show");
  page = i;
  nav.innerHTML =
    rights[R].map(
      (j) =>
        (({
          0: "ĐIỀU HÀNH",
          5: "THỊ TRƯỜNG",
          9: "CHƯƠNG TRÌNH",
          11: "VẬN HÀNH",
        })[j]
          ? "<small>" +
            {
              0: "ĐIỀU HÀNH",
              5: "THỊ TRƯỜNG",
              9: "CHƯƠNG TRÌNH",
              11: "VẬN HÀNH",
            }[j] +
            "</small>"
          : "") +
        btn(
          icon(j === 14 ? 20 : j) + pages[j],
          "go(" + j + ");scrollTo(0,0)",
          j === i ? "on" : "",
        ),
    ).join("") + btn(icon(18) + "Đổi tài khoản", "login()");
  head.innerHTML = `<div class=item><button class=flat onclick="menu()" aria-label="Menu">${icon(16)}</button>${btn(icon(15) + "Tìm đơn hàng, đại lý…", "searchBox()", "find")}</div><div class=item>${pill("DEMO", "orange")}<button id=alerts class=flat aria-label="Thông báo" onclick="alertsBox()">${icon(14)}</button>${btn("<span class=avatar>" + ["TG", "KD", "TV", "MA", "TP", "KT", "TK"][R] + "</span>" + roles[R] + " ⌄", "login()", "flat")}</div>`;
  A = db.a
    .map((a, j) => j)
    .filter((j) =>
      R === 4
        ? j === target
        : R === 3
          ? agent(j) === 0
          : R === 2
            ? db.a[j].r === 0
            : !region || db.a[j].r === region - 1,
    );
  all = db.o.filter((o) => A.includes(o.a));
  allActive = all.filter((o) => o.status !== 5);
  valid = allActive.filter((o) => age(o) < getDays());
  O = valid;
  debts = allActive.filter(balance);
  late = debts.filter((o) => daysLeft(o) < 0);
  receipts = valid.filter((o) => o.status === 2);
  rev = sum(receipts, net);
  paidTotal = sum(allActive, (o) =>
    sum(
      o.ledger.filter((l) => Date.now() - l.t < getDays() * day),
      (l) => l.n,
    ),
  );
  sales = (j) =>
    sum(
      receipts.filter((o) => o.a === j),
      net,
    );
  rank = A.slice().sort((a, b) => sales(b) - sales(a));
  logs = (k) => db[k].filter((x) => A.includes(x.a));
  let actions =
    (R !== 2 && R !== 3 && R !== 4 && ![9, 13].includes(i)
      ? '<select aria-label="Vùng" id=reg onchange="region=+this.value;go(page)">' +
        opts(["Tất cả vùng", ...regions]) +
        "</select>"
      : "") +
    ([0, 1, 2, 7, 10, 11, 13].includes(i)
      ? '<select aria-label="Kỳ" id=per onchange="period=+this.value;go(page)">' +
        opts(["30 ngày qua", "90 ngày qua", "365 ngày qua"]) +
        "</select>"
      : "") +
    ([0, 1, 13].includes(i) && R <= 4
      ? btn(icon(25) + "Tạo đơn hàng", "order()", "primary")
      : "");
  app.innerHTML =
    "<div class=row><h1>" +
    pages[i] +
    "</h1><div class=item>" +
    actions +
    "</div></div>" +
    [
      dashboard,
      orderPage,
      crm,
      warehouse,
      finance,
      () => survey(true),
      () => survey(false),
      projection,
      weather,
      policies,
      rewards,
      team,
      crops,
      portal,
      productPage,
    ][i]() +
    "<footer>SUNRISE V2.2 PRO • Phân quyền và số liệu mô phỏng. Dữ liệu chỉ lưu tại trình duyệt này. Không nhập thông tin thật.</footer>";
  if ($("reg")) reg.value = region;
  if ($("per")) per.value = period;
  if (i === 7) calc();
}
function jump(i) {
  pop.close();
  go(i);
  scrollTo(0, 0);
}
function searchBox() {
  panel(
    "Tìm trong phạm vi hiện tại",
    '<input id=query style="width:100%" placeholder="Mã đơn, tên, số điện thoại, sản phẩm…" oninput="findNow()"><div id=hits></div>',
  );
  findNow();
  $("query").focus();
}
function findNow() {
  let q = $("query").value.toLowerCase().trim(),
    match = (x) => x.toLowerCase().includes(q);
  $("hits").innerHTML =
    rights[R].filter((i) => match(pages[i]))
      .map((i) => b(pages[i], "jump(" + i + ")"))
      .join("") +
      (rights[R].includes(2)
        ? A.filter((j) => match(db.a[j].n + db.a[j].s))
            .map((j) => b(nameOf(j), "profile(" + j + ")"))
            .join("")
        : "") +
      all
        .filter((o) => match(code(o) + db.a[o.a].n + db.p[o.p][0]))
        .slice(0, 15)
        .map((o) => b(code(o) + " • " + nameOf(o.a), "detail(" + idx(o) + ")"))
        .join("") || "<p>Không có kết quả.</p>";
}
function alertsBox() {
  panel(
    "Thông báo",
    [
      [
        1,
        allActive.filter((o) => ![2].includes(o.status)).length +
          " đơn chưa giao xong",
      ],
      [
        4,
        late.length +
          " đơn quá hạn • " +
          debts.filter((o) => daysLeft(o) >= 0 && daysLeft(o) <= 7).length +
          " sắp đến hạn",
      ],
      [
        3,
        R === 4
          ? "Kiểm tra tồn đại lý"
          : lots().filter((l) => l.expiry <= dateInput(+now + 30 * day) && l.q)
              .length + " lô cận hoặc hết hạn",
      ],
      [11, A.filter((j) => !recent(j)).length + " đại lý cần ghé thăm"],
      [
        13,
        logs("tickets").filter((x) => !x.done).length + " yêu cầu hỗ trợ mở",
      ],
    ]
      .filter(([i]) => rights[R].includes(i))
      .map(([i, t]) => b(t + " →", "jump(" + i + ")"))
      .join(""),
  );
}
function scene() {
  return `<svg viewBox="0 0 620 175" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fade"><stop stop-color="#07513e"/><stop offset="1" stop-color="#07513e" stop-opacity="0"/></linearGradient><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#76b38a"/><stop offset=".68" stop-color="#ffe2a2"/></linearGradient></defs><path fill="url(#sky)" d="M0 0H620V175H0Z"/><circle fill="#fff4bc" cx="459" cy="72" r="39"/><path fill="#6ea36e" d="M0 113Q170 0 340 86T620 51V175H0Z"/><path fill="#3e865f" d="M0 110Q160 58 300 100T620 72V175H0Z"/><path fill="#a8c963" d="M0 170Q190 15 620 158V175H0Z"/><path fill="#247b4c" d="M160 175Q390 96 620 95V175Z"/>${Array.from({ length: 12 }, (_, j) => `<path fill="${j % 2 ? "#64a848" : "#97c553"}" d="M620 ${96 + j * 4} Q${390 + j * 24} 115 ${170 + j * 45} 175h25 Q${400 + j * 24} 115 620 ${98 + j * 4}Z"/>`).join("")}<path fill="#07513e" d="M0 105Q265 76 435 175H0Z"/><path fill="url(#fade)" d="M0 0H390V175H0Z"/></svg>`;
}
function dashboard() {
  let goal = (((db.goal * getDays()) / 30) * A.length) / db.a.length,
    pct = (rev / goal) * 100,
    vals = regions.map((_, j) =>
      sum(
        receipts.filter((o) => db.a[o.a].r === j),
        net,
      ),
    ),
    deg = vals.map((v) => (360 * v) / (rev || 1)),
    days = Math.ceil(getDays() / 6);
  let hero = `<div class=hero>${scene()}<small>DOANH THU ĐÃ GIAO &nbsp; / &nbsp; ${getDays()} NGÀY</small><strong>${money(rev)}</strong><progress max="100" value="${pct}"></progress>${b(pct.toFixed(1) + "% mục tiêu • " + short(goal) + " ₫ &nbsp; →", "goalInfo()")}</div>`;
  let cards = [
    stat(
      "Đơn hàng",
      O.length,
      1,
      O.filter((o) => o.status !== 2).length + " đơn chưa giao",
      "go(1)",
    ),
    stat(
      "Đại lý",
      A.length,
      2,
      A.filter((j) => sales(j)).length + " có doanh thu",
      "go(2)",
      "blue",
    ),
    stat(
      "Đã thu",
      short(paidTotal),
      19,
      "Triệu đồng trong kỳ",
      "ledger()",
      "orange",
    ),
    stat(
      "Công nợ",
      short(sum(debts, balance)),
      4,
      late.length + " quá hạn • mọi kỳ",
      "go(4)",
      "red",
    ),
  ];
  if (R === 6)
    cards = [
      cards[0],
      stat(
        "Chờ xuất",
        all.filter((o) => o.status === 3).length,
        20,
        "Mọi kỳ",
        "go(1)",
      ),
      stat(
        "Tồn kho",
        sum(lots(), (l) => l.q),
        3,
        "Đơn vị sản phẩm",
        "go(3)",
        "blue",
      ),
      stat(
        "Lô dưới 100",
        lots().filter((l) => l.q < 100).length,
        14,
        "Kiểm tra bổ sung",
        "go(3)",
        "orange",
      ),
    ];
  let bars = chart(
    Array.from({ length: 6 }, (_, k) => {
      let d = (5 - k) * days;
      return [
        date(now - d * day)
          .split("/")
          .slice(0, 2)
          .join("/"),
        sum(
          receipts.filter((o) => age(o) >= d && age(o) < d + days),
          net,
        ),
      ];
    }),
  ).replaceAll(
    "<div class=bar>",
    '<div class=bar tabindex=0 role=button onkeydown="if(event.key===\'Enter\')this.click()" onclick="sliceChart(this)">',
  );
  return (
    hero +
    "<div class=grid>" +
    cards.join("") +
    "</div><div class=pair>" +
    box(
      "Diễn biến doanh thu",
      bars +
        "<small>Chọn cột để xem đơn • Mỗi cột tối đa " +
        days +
        " ngày theo ngày lập.</small>",
      pill("Triệu đồng"),
    ) +
    box(
      "Tỷ trọng theo vùng",
      `<div class=ring style="background:${rev ? "conic-gradient(#098357 " + deg[0] + "deg,#ff9929 0 " + (deg[0] + deg[1]) + "deg,#58b9b1 0)" : "#eee"}"><b>${short(rev)}<small>Đã giao</small></b></div>` +
        regions
          .map(
            (n, j) =>
              `<div class=row><button class=link onclick="byRegion(${j})"><span class=dot style="background:${colors[j]}"></span>${n}</button><b>${short(vals[j])} · ${(deg[j] / 3.6).toFixed(1)}%</b></div>`,
          )
          .join(""),
    ) +
    "</div>" +
    box("Đơn hàng gần đây", orders(O.slice(0, 6)), b("Tất cả →", "go(1)"))
  );
}
function sliceChart(el) {
  let d = Math.ceil(getDays() / 6),
    n = (5 - [...el.parentNode.children].indexOf(el)) * d;
  panel(
    "Đơn đã giao theo kỳ",
    orders(receipts.filter((o) => age(o) >= n && age(o) < n + d)),
  );
}
function byRegion(j) {
  panel(regions[j], orders(receipts.filter((o) => db.a[o.a].r === j)));
}
function goalInfo() {
  modal(
    "Chỉ tiêu doanh thu",
    "<p>Chỉ tiêu 30 ngày toàn hệ thống • " +
      money(db.goal) +
      ". Phân bổ đều theo số đại lý và số ngày. Doanh thu tính trên đơn đã giao, theo ngày lập, sau giảm giá bán.</p>" +
      (R === 1
        ? field("Chỉ tiêu mới (triệu đồng)", "goal", "number", db.goal / 1e6, 1)
        : ""),
    R === 1 ? (d) => (db.goal = d.goal * 1e6) : null,
  );
}

function orders(list) {
  return table(
    "Mã đơn|Đại lý|Ngày lập|Sau CK|Giao hàng|Thanh toán",
    list.map((o) => [
      b(code(o) + " →", "detail(" + idx(o) + ")"),
      nameOf(o.a),
      date(o.t),
      money(net(o)),
      pill(
        states[o.status],
        ["orange", "blue", "", "blue", "red", "red"][o.status],
      ),
      o.status === 5
        ? "—"
        : o.paid
          ? "Đã thu"
          : received(o)
            ? "Thu một phần"
            : "Chưa thu",
    ]),
  );
}
function orderPage() {
  return box(
    "Doanh số trước giảm • " + money(sum(O, gross)),
    "<p>Chọn mã đơn để xử lý, xem lịch sử hoặc in phiếu.</p>" +
      orders(all.filter((o) => age(o) < getDays())),
    btn(icon(31) + " CSV", "csv()"),
  );
}
function order(j) {
  if (!A.length) return no("Chưa có đại lý trên tuyến");
  let f = modal(
    "Tạo đơn hàng",
    pick() +
      field(
        "Sản phẩm",
        "p",
        db.p.map((p) => p[0]),
      ) +
      field("Số lượng", "q", "number", 10, 1) +
      field("Chương trình", "m", ["Tiêu chuẩn", "Đông Xuân • 5%"]) +
      (R < 2 ? field("Hoa hồng (%)", "h", "number", 2, 0, 50) : "") +
      "<div id=estimate class=chip></div>",
    (d) => {
      let a = A[d.a],
        o = {
          a,
          p: +d.p,
          q: +d.q,
          m: +d.m ? "Đông Xuân" : "Tiêu chuẩn",
          c: +d.m * 5,
          h: +(d.h ?? 2),
          t: Date.now(),
          paid: 0,
          status: 0,
          ledger: [],
          levels: [...db.levels],
          history: [],
        };
      if (out(a) + net(o) > limit(a) || available(db.a[a].r, o.p) < o.q)
        o.status = 4;
      db.o.unshift(o);
      log(o, "Tạo đơn • " + states[o.status]);
      page = 1;
      period = 0;
    },
    "Gửi đơn",
  );
  if (j !== undefined) f.p.value = j;
  f.oninput = () => {
    let a = A[f.a.value],
      p = +f.p.value,
      v = db.p[p][1] * f.q.value * (1 - f.m.value * 0.05),
      q = available(db.a[a].r, p);
    $("estimate").innerHTML =
      "Thành tiền <b>" +
      money(v) +
      "</b><br>Tồn khả dụng tại vùng • " +
      q +
      (out(a) + v > limit(a) || q < f.q.value
        ? "<p>Cần duyệt ngoại lệ do hạn mức hoặc tồn kho.</p>"
        : "");
  };
  f.oninput();
}
function log(o, s) {
  (o.history ??= []).push(date(Date.now()) + " • " + roles[R] + " • " + s);
}
function detail(j) {
  let o = db.o[j],
    a = db.a[o.a],
    s = o.status,
    exception = out(o.a) > limit(o.a) || s === 4;
  let acts =
    (s === 0 || s === 4) && R < 3
      ? btn(
          exception ? "Duyệt ngoại lệ" : "Phê duyệt",
          "advance(" + j + ")",
          "primary",
        )
      : "";
  if (s === 3 && [0, 6].includes(R))
    acts += btn("Xuất kho", "advance(" + j + ")", "primary");
  if (s === 1 && [0, 3, 4, 6].includes(R))
    acts += btn("Xác nhận đã nhận", "advance(" + j + ")", "primary");
  if (balance(o) && [0, 5].includes(R) && s === 2)
    acts += btn("Thu tiền", "pay(" + j + ")", "primary");
  if ([0, 3, 4].includes(s) && !received(o) && R < 3)
    acts += btn("Hủy đơn", "cancelOrder(" + j + ")");
  if (
    s === 2 &&
    !received(o) &&
    a.k[o.p] >= o.q &&
    [0, 6].includes(R) &&
    o.parts
  )
    acts += btn("Nhận trả toàn bộ", "returnOrder(" + j + ")");
  panel(
    "Phiếu " + code(o),
    table("Thông tin|Giá trị", [
      ["Đại lý", nameOf(o.a) + " • " + regions[a.r]],
      ["Sản phẩm", db.p[o.p][0] + " × " + o.q],
      ["Chương trình", o.m + " • " + o.c + "%"],
      ["Thành tiền", money(net(o))],
      ["Tình trạng", states[s]],
      ["Đã thu", money(received(o))],
      ["Chưa thu", money(balance(o))],
      ...(R !== 4
        ? [
            ["Hoa hồng đủ điều kiện", money(com(o))],
            ["Kho khả dụng", available(a.r, o.p)],
            ["Hạn mức", money(limit(o.a))],
          ]
        : []),
    ]) +
      (s === 4 || (exception && s === 0)
        ? "<p class=alert>Kiểm tra tồn kho và hạn mức tín dụng trước khi duyệt.</p>"
        : "") +
      "<p>" +
      (o.history || []).map(esc).join("<br>") +
      "</p><div class=item>" +
      acts +
      btn("In / PDF", "window.print()") +
      "</div>",
  );
}
function finish() {
  pop.close();
  save();
}
function advance(j) {
  let o = db.o[j],
    r = db.a[o.a].r;
  if (o.status === 0 || o.status === 4) {
    if (R > 2) return;
    if (available(r, o.p) < o.q)
      return no("Không đủ tồn khả dụng. Hãy nhập hàng trước.");
    if ((o.status === 4 || out(o.a) > limit(o.a)) && R !== 0 && R !== 1)
      return no("Cần Tổng Giám đốc hoặc GĐ kinh doanh duyệt ngoại lệ.");
    o.status = 3;
  } else if (o.status === 3) {
    if (![0, 6].includes(R)) return;
    if (available(r, o.p) < o.q) return no("Kho không đủ hàng.");
    let left = o.q;
    o.parts = [];
    for (let l of db.lots
      .filter((l) => l.j === r && l.k === o.p && l.expiry >= today && l.q)
      .sort((a, b) => a.expiry.localeCompare(b.expiry))) {
      let q = Math.min(left, l.q);
      l.q -= q;
      o.parts.push([db.lots.indexOf(l), q]);
      move(l, -q, code(o));
      left -= q;
      if (!left) break;
    }
    o.status = 1;
  } else if (o.status === 1) {
    o.status = 2;
    db.a[o.a].k[o.p] += o.q;
  } else return;
  log(o, states[o.status]);
  finish();
}
function cancelOrder(j) {
  if (confirm("Hủy đơn " + code(db.o[j]) + "?")) {
    db.o[j].status = 5;
    log(db.o[j], "Hủy đơn");
    finish();
  }
}
function returnOrder(j) {
  let o = db.o[j];
  if (!confirm("Hoàn kho toàn bộ đơn chưa thu tiền?")) return;
  for (let [k, q] of o.parts) {
    db.lots[k].q += q;
    move(db.lots[k], q, "Trả " + code(o));
  }
  db.a[o.a].k[o.p] -= o.q;
  o.returned = true;
  o.status = 5;
  log(o, "Đã trả hàng");
  finish();
}
function finance() {
  return (
    box(
      "Công nợ • " + money(sum(debts, balance)),
      "<p>Gồm cả đơn đang xử lý. Chỉ thu khi đã giao. Hạn chuẩn 90 ngày, giảm sớm khi tất toán phần còn lại.</p>" +
        table(
          "Mã đơn|Đại lý|Hạn trả|Dư nợ|Tất toán|Thao tác",
          debts
            .slice()
            .sort((a, b) => daysLeft(a) - daysLeft(b))
            .map((o) => [
              b(code(o), "detail(" + idx(o) + ")"),
              nameOf(o.a),
              pill(
                date(o.t + ageLimit(o) * day),
                daysLeft(o) < 0 ? "red" : daysLeft(o) <= 7 ? "orange" : "",
              ),
              money(balance(o)),
              money(due(o)) + " (-" + rate(o) + "%)",
              (o.status === 2 && [0, 5].includes(R)
                ? b("Thu tiền", "pay(" + idx(o) + ")")
                : "") +
                (o.extra
                  ? "Đã gia hạn"
                  : o.request
                    ? R < 2
                      ? b("Duyệt +15 ngày", "extend(" + idx(o) + ")")
                      : "Đã đề nghị"
                    : b("Xin gia hạn", "extend(" + idx(o) + ")")),
            ]),
        ),
      btn("Sổ thu", "ledger()"),
    ) +
    box(
      "Dòng tiền theo hạn • trước giảm",
      table("Quá hạn|0–7 ngày|8–30 ngày|Trên 30 ngày", [
        [
          ...[
            [-Infinity, -1],
            [0, 7],
            [8, 30],
            [31, Infinity],
          ].map(([a, b]) =>
            money(
              sum(
                debts.filter((o) => daysLeft(o) >= a && daysLeft(o) <= b),
                balance,
              ),
            ),
          ),
        ],
      ]),
      btn("In đối chiếu", "window.print()"),
    )
  );
}
function ledger() {
  panel(
    "Sổ thu tiền",
    table(
      "Ngày|Đơn|Thanh toán|Giảm khi tất toán",
      all.flatMap((o) =>
        o.ledger.map((l) => [
          date(l.t),
          code(o),
          money(l.n),
          money(l.discount || 0),
        ]),
      ),
    ),
  );
}
function extend(j) {
  let o = db.o[j];
  if (o.request && R < 2) {
    o.extra = 15;
    log(o, "Gia hạn 15 ngày");
  } else {
    o.request = true;
    log(o, "Đề nghị gia hạn");
  }
  save();
}
function pay(j) {
  let o = db.o[j];
  modal(
    "Thu tiền • " + code(o),
    "<p>Dư nợ " +
      money(balance(o)) +
      " • Tất toán hôm nay " +
      money(due(o)) +
      " (giảm " +
      rate(o) +
      "%). Thu ít hơn sẽ ghi nhận trả một phần, không giảm trên khoản trả trước.</p>" +
      field("Số tiền (đồng)", "amount", "number", due(o), 1, due(o)),
    (d) => {
      let n = +d.amount,
        full = n === due(o);
      o.ledger.push({ t: Date.now(), n, discount: full ? balance(o) - n : 0 });
      o.paid = +full;
      o.received = received(o);
      log(o, "Thu " + money(n));
    },
    "Xác nhận thu",
  );
}
function recent(j) {
  return db.visits.find(
    (x) => x.a === j && x.end && Date.now() - x.end < 30 * day,
  );
}
const tierNames = ["VIP", "A", "B", "C", "D"];
function dealerTier(v) {
  if (v > 500e6) return "VIP";
  if (v > 100e6 && v < 500e6) return "A";
  if (v > 50e6 && v < 100e6) return "B";
  if (v > 10e6 && v < 50e6) return "C";
  return "D";
}
function dealerVolume(j) {
  return sum(
    receipts.filter((o) => o.a === j && !o.returned),
    gross,
  );
}
function tierBadge(t) {
  return pill(
    t === "VIP" ? t : "Loại " + t,
    t === "VIP" ? "orange" : t === "A" ? "" : "blue",
  );
}
function tierSummary(j) {
  let v = dealerVolume(j);
  return (
    '<div class="row chip">' +
    tierBadge(dealerTier(v)) +
    "<b>" +
    money(v) +
    "</b><small>Doanh số trước chiết khấu • " +
    getDays() +
    " ngày • đơn đã giao theo ngày lập</small></div>"
  );
}
function tierRules() {
  panel(
    "Quy tắc phân loại",
    table("Loại|Doanh số trong kỳ (triệu đồng)", [
      ["VIP", "Trên 500"],
      ["A", "Trên 100 và dưới 500"],
      ["B", "Trên 50 và dưới 100"],
      ["C", "Trên 10 và dưới 50"],
      ["D", "Từ 10 trở xuống hoặc đúng 50, 100, 500"],
    ]) +
      "<p>Tính theo giá trước chiết khấu của đơn đã giao, theo ngày lập. Loại trừ đơn hủy, trả lại. Nợ quá hạn được cảnh báo riêng.</p>",
  );
}
function crm(filter = "") {
  let rows = A.map((j) => {
    let v = dealerVolume(j);
    return { j, v, t: dealerTier(v) };
  }).sort((a, b) => b.v - a.v);
  let tabs = ["", ...tierNames]
    .map((t) =>
      btn(
        (t || "Tất cả") + " · " + rows.filter((x) => !t || x.t === t).length,
        "showTier('" + t + "')",
        filter === t ? "on" : "",
      ),
    )
    .join("");
  return (
    '<div id="dealerList">' +
    box(
      "Phân loại đại lý",
      '<div class=item style="margin:14px 0">' +
        tabs +
        "</div><p>Doanh số trước chiết khấu • Đơn đã giao theo ngày lập trong " +
        getDays() +
        " ngày qua.</p>" +
        table(
          "Đại lý|Phân loại|Doanh số|Doanh thu|Vùng|Nhân viên|Dư nợ|Chăm sóc",
          rows
            .filter((x) => !filter || x.t === filter)
            .map(({ j, v, t }) => [
              b(nameOf(j), "profile(" + j + ")"),
              tierBadge(t),
              money(v),
              money(sales(j)),
              regions[db.a[j].r],
              staff[agent(j)],
              money(out(j)) +
                (late.some((o) => o.a === j)
                  ? "<br>" + pill("Quá hạn", "red")
                  : ""),
              recent(j) ? "Đã ghé" : pill("Cần ghé", "orange"),
            ]),
        ),
      "<div class=item>" +
        b("Xem quy tắc", "tierRules()") +
        (R < 3 ? btn("＋ Thêm đại lý", "dealer()", "primary") : "") +
        "</div>",
    ) +
    "</div>"
  );
}
function showTier(t) {
  $("dealerList").outerHTML = crm(t);
}
function profile(j) {
  let a = db.a[j];
  panel(
    nameOf(j),
    tierSummary(j) +
      "<p>" +
      [a.h, a.s, a.u, a.addr || regions[a.r]].map(esc).join(" • ") +
      "</p>" +
      photo(a) +
      "<p>Phụ trách • " +
      staff[agent(j)] +
      "<br>Hạn mức • " +
      money(limit(j)) +
      "<br>Dư nợ • " +
      money(out(j)) +
      "</p><div class=item>" +
      (R < 2 ? btn("Sửa hồ sơ", "editDealer(" + j + ")") : "") +
      btn("QR đại lý", "qr(" + j + ")") +
      "</div>" +
      table(
        "Lần ghé|Kết quả",
        db.visits
          .filter((x) => x.a === j)
          .map((x) => [date(x.t), esc(x.result || "Đang ghé")]),
      ) +
      table(
        "Tiềm năng|Đề xuất",
        db.survey
          .filter((x) => x.a === j)
          .map((x) => [esc(x.v[0]), esc(x.v[2])]),
      ) +
      orders(all.filter((o) => o.a === j)),
  );
}
const imageField =
    '<label>Ảnh minh họa (tùy chọn, tối đa 200 KB)<input name="photo" type=file accept="image/jpeg,image/png,image/webp"></label>',
  photo = (x) =>
    x.photo ? '<img alt="Minh chứng" src="' + x.photo + '">' : "";
async function readPhoto(d) {
  if (!d.photo.size) return "";
  if (
    d.photo.size > 200000 ||
    !["image/jpeg", "image/webp", "image/png"].includes(d.photo.type)
  )
    return no("Chọn ảnh JPG, PNG hoặc WebP dưới 200 KB");
  return new Promise((res) => {
    let f = new FileReader();
    f.onload = () => res(f.result);
    f.readAsDataURL(d.photo);
  });
}
function editDealer(j) {
  let a = db.a[j],
    f = modal(
      "Cập nhật " + nameOf(j),
      field("Địa chỉ", "addr", "text", a.addr || regions[a.r]) +
        field("Điện thoại", "s", "tel", a.s) +
        field("Hạn mức (triệu đồng)", "limit", "number", limit(j) / 1e6) +
        field("Phụ trách", "agent", staff) +
        imageField,
      async (d) => {
        let p = await readPhoto(d);
        if (p === false) return false;
        Object.assign(a, {
          addr: d.addr,
          s: d.s,
          limit: d.limit * 1e6,
          agent: +d.agent,
          photo: p || a.photo,
        });
      },
    );
  f.agent.value = agent(j);
}
function lots() {
  return db.lots.filter((l) =>
    R === 3
      ? A.some((j) => db.a[j].r === l.j)
      : R === 2
        ? l.j === 0
        : !region || region === l.j + 1,
  );
}
function move(l, q, why) {
  db.moves.unshift({ j: l.j, t: Date.now(), n: l.n, k: l.k, q, why });
}
function warehouse() {
  return (
    (R === 4
      ? ""
      : box(
          "Kho vùng • ưu tiên lô hết hạn trước",
          table(
            "Kho|Sản phẩm|Số lô|Sản xuất|Hết hạn|Tồn|",
            lots().map((l) => [
              regions[l.j],
              db.p[l.k][0],
              esc(l.n),
              l.made,
              pill(
                l.expiry,
                l.expiry < today
                  ? "red"
                  : l.expiry <= dateInput(+now + 30 * day)
                    ? "orange"
                    : "",
              ),
              l.q < 100 ? pill(l.q + " • thấp", "orange") : l.q,
              [0, 6].includes(R)
                ? b("Xử lý", "lotEdit(" + db.lots.indexOf(l) + ")")
                : "",
            ]),
          ),
          [0, 6].includes(R) ? btn("＋ Nhập lô", "newLot()", "primary") : "",
        ) +
        box(
          "Nhật ký kho",
          table(
            "Ngày|Vùng|Lô|SL|Nội dung",
            db.moves
              .filter((x) => lots().some((l) => x.j === l.j))
              .map((x) => [date(x.t), regions[x.j], esc(x.n), x.q, esc(x.why)]),
          ),
        )) +
    box(
      "Kiểm kê đại lý",
      table(
        "Đại lý|SR-01|SR-02|SR-03|SR-04|",
        A.map((j) => [
          nameOf(j),
          ...db.a[j].k,
          btn("Kiểm kê", "stock(" + j + ")"),
        ]),
      ),
    ) +
    catalog()
  );
}
const groups = ["Phổ thông", "Chiến lược"];
db.productGroups ??= db.p.map((_, i) => (i < 2 ? 1 : 0));
rights.forEach((list) => list.splice(list.indexOf(1) + 1, 0, 14));
const monthKey = today.slice(0, 7);
function cropRange(s, y) {
  const start = [11, 3, 7][s],
    end = [2, 6, 10][s];
  return [
    y + "-" + String(start).padStart(2, "0") + "-01",
    new Date(Date.UTC(y + (s === 0 ? 1 : 0), end, 0))
      .toISOString()
      .slice(0, 10),
  ];
}
const currentMonth = +monthKey.slice(5),
  currentYear = +monthKey.slice(0, 4);
let productPeriod = 0,
  groupFilter = 0,
  chosenMonth = monthKey,
  chosenYear = currentYear,
  cropYear = currentYear - (currentMonth <= 2 ? 1 : 0),
  cropIndex =
    currentMonth >= 11 || currentMonth <= 2 ? 0 : currentMonth <= 6 ? 1 : 2,
  windowDates = cropRange(cropIndex, cropYear);
function changeCrop(i, y) {
  cropIndex = i;
  cropYear = y;
  windowDates = cropRange(i, y);
  go(14);
}
function soldProducts() {
  const eligible = all.filter((o) => {
    if (o.status !== 2 || o.returned) return false;
    const d = dateInput(o.t);
    return productPeriod === 0
      ? d.startsWith(chosenMonth)
      : productPeriod === 2
        ? d.startsWith(String(chosenYear))
        : d >= windowDates[0] && d <= windowDates[1];
  });
  return db.p
    .map(([n], i) => {
      let list = eligible.filter((o) => o.p === i);
      return {
        i,
        n,
        list,
        units: sum(list, (o) => o.q),
        value: sum(list, net),
      };
    })
    .filter(
      (x) =>
        x.units && (!groupFilter || db.productGroups[x.i] === groupFilter - 1),
    )
    .sort((x, y) => y.units - x.units || y.value - x.value);
}
function productPage() {
  const filters = ["Tháng", "Vụ", "Năm"]
    .map((n, i) =>
      btn(n, "productPeriod=" + i + ";go(14)", i === productPeriod ? "on" : ""),
    )
    .join("");
  const years = Array.from(
    new Set([
      currentYear,
      currentYear - 1,
      cropYear,
      ...db.o.map((o) => +dateInput(o.t).slice(0, 4)),
      ...db.o.map((o) => +dateInput(o.t).slice(0, 4) - 1),
    ]),
  ).sort((a, b) => b - a);
  const select = (label, values, selected, fn) =>
    '<select aria-label="' +
    label +
    '" onchange="' +
    fn +
    '">' +
    values
      .map(
        ([v, t]) =>
          '<option value="' +
          v +
          '" ' +
          (selected === v ? "selected" : "") +
          ">" +
          t +
          "</option>",
      )
      .join("") +
    "</select>";
  const range =
    productPeriod === 0
      ? '<input aria-label="Tháng bán hàng" type=month value="' +
        chosenMonth +
        '" onchange="if(this.value)chosenMonth=this.value;go(14)">'
      : productPeriod === 2
        ? select(
            "Năm",
            years.map((y) => [y, y]),
            chosenYear,
            "chosenYear=+this.value;go(14)",
          )
        : select(
            "Mùa vụ",
            seasons.map((s, i) => [i, s]),
            cropIndex,
            "changeCrop(+this.value,cropYear)",
          ) +
          select(
            "Năm bắt đầu",
            years.map((y) => [y, cropIndex === 0 ? y + "–" + (y + 1) : y]),
            cropYear,
            "changeCrop(cropIndex,+this.value)",
          ) +
          windowDates
            .map(
              (d, i) =>
                "<label>" +
                (i ? "Đến ngày" : "Từ ngày") +
                '<input type=date value="' +
                d +
                '" onchange="if(this.value)windowDates[' +
                i +
                ']=this.value;go(14)"></label>',
            )
            .join("");
  const rows = soldProducts(),
    top = rows.filter((x) => x.units === rows[0].units),
    total = sum(rows, (x) => x.units);
  const summary =
    productPeriod === 1 && windowDates[0] > windowDates[1]
      ? "<p class=alert>Ngày kết thúc phải từ ngày bắt đầu trở đi.</p>"
      : !top.length
        ? "<p class=alert>Chưa có sản phẩm đã giao trong phạm vi này. Thử đổi kỳ hoặc nhóm sản phẩm.</p>"
        : "<div class=hero>" +
          scene() +
          "<small>" +
          (top.length > 1 ? "ĐỒNG HẠNG NHẤT" : "BÁN CHẠY NHẤT") +
          '</small><strong style="font-size:clamp(19px,2vw,28px)">' +
          top.map((x) => esc(x.n)).join("<br>") +
          "</strong><p>" +
          fmt(top[0].units) +
          " sản phẩm" +
          (top.length > 1
            ? " mỗi mã"
            : " • " +
              money(top[0].value) +
              " • " +
              groups[db.productGroups[top[0].i]]) +
          "</p></div>" +
          table(
            "Hạng|Sản phẩm|Phân nhóm|Số lượng|Tỷ trọng|Doanh thu|Đơn đã giao",
            rows.map((x) => [
              pill(
                "#" + (rows.findIndex((y) => y.units === x.units) + 1),
                x.units === top[0].units ? "orange" : "",
              ),
              esc(x.n),
              groupTag(x.i),
              fmt(x.units),
              '<progress max="' +
                total +
                '" value="' +
                x.units +
                '"></progress>' +
                ((100 * x.units) / total).toFixed(1) +
                "%",
              money(x.value),
              b(x.list.length + " đơn →", "productOrders(" + x.i + ")"),
            ]),
          );
  return (
    box(
      "Sản phẩm bán chạy",
      '<div class=item style="margin:14px 0">' +
        range +
        select(
          "Nhóm sản phẩm",
          ["Tất cả nhóm", ...groups].map((g, i) => [i, g]),
          groupFilter,
          "groupFilter=+this.value;go(14)",
        ) +
        "</div><p>Xếp theo số lượng trên đơn đã giao, tính theo ngày lập (giờ Việt Nam). Doanh thu sau chiết khấu bán hàng." +
        (productPeriod === 1
          ? " Lịch vụ mẫu, có thể đổi ngày cho lần xem này."
          : "") +
        "</p>" +
        summary,
      "<div class=item>" + filters + "</div>",
    ) + catalog()
  );
}
function productOrders(i) {
  let row = soldProducts().find((x) => x.i === i);
  if (row) panel(esc(row.n), orders(row.list));
}
function groupTag(i) {
  return pill(
    groups[db.productGroups[i]],
    db.productGroups[i] ? "orange" : "blue",
  );
}
function classify() {
  if (R > 1) return;
  let form = modal(
    "Phân nhóm sản phẩm",
    db.p.map(([n], i) => field(esc(n), "group" + i, groups)).join(""),
    (d) => {
      db.productGroups = db.p.map((_, i) => +d["group" + i]);
      groupFilter = 0;
    },
  );
  db.productGroups.forEach((v, i) => (form.elements["group" + i].value = v));
}
function catalog() {
  return box(
    "Danh mục sản phẩm",
    table(
      "Mặt hàng|Loại|Phân nhóm|Đơn giá|Mã",
      db.p.map(([n, v, g], i) => [
        esc(n),
        g,
        groupTag(i),
        money(v),
        b("QR", "qr(" + i + ",true)"),
      ]),
    ),
    page === 14
      ? R < 2
        ? btn("Phân nhóm", "classify()", "primary")
        : ""
      : btn("Xem bán chạy →", "go(14)"),
  );
}
function stock(j) {
  modal(
    "Kiểm kê • " + nameOf(j),
    db.p.map(([n], k) => field(n, "k" + k, "number", db.a[j].k[k])).join(""),
    (d) => (db.a[j].k = Object.values(d).map(Number)),
  );
}
function newLot() {
  let f = modal(
    "Nhập lô",
    field("Kho", "j", regions) +
      field(
        "Sản phẩm",
        "k",
        db.p.map((x) => x[0]),
      ) +
      field("Mã lô", "n") +
      field("Số lượng", "q", "number", 100, 1) +
      field("Sản xuất", "made", "date", today, "2000-01-01", today) +
      field(
        "Hết hạn",
        "expiry",
        "date",
        dateInput(+now + 365 * day),
        today,
        "2100-01-01",
      ),
    (d) => {
      if (db.lots.some((l) => l.n === d.n)) return no("Mã lô đã có");
      let l = { ...d, j: +d.j, k: +d.k, q: +d.q };
      db.lots.push(l);
      move(l, l.q, "Nhập hàng");
      region = 0;
    },
  );
  f.j.value = region ? region - 1 : 0;
}
function lotEdit(i) {
  let l = db.lots[i],
    other = regions.map((_, k) => k).filter((k) => k !== l.j);
  modal(
    "Lô " + esc(l.n) + " • Tồn " + l.q,
    field("Nghiệp vụ", "type", [
      "Kiểm kê • nhập tồn thực tế",
      ...other.map((k) => "Chuyển đến " + regions[k]),
    ]) + field("Số lượng", "q", "number", l.q),
    (d) => {
      let q = +d.q;
      if (+d.type === 0) {
        move(l, q - l.q, "Kiểm kê");
        l.q = q;
        return;
      }
      if (q > l.q || !q) return no("Kiểm tra số lượng");
      let j = other[d.type - 1],
        dest = db.lots.find((x) => x.n === l.n && x.j === j);
      if (!dest) {
        dest = { ...l, j, q: 0 };
        db.lots.push(dest);
      }
      dest.q += q;
      l.q -= q;
      move(l, -q, "Chuyển đến " + regions[j]);
      move(dest, q, "Nhận từ " + regions[l.j]);
    },
  );
}

function qr(j, product = false) {
  let q = qrcode(0, "M");
  q.addData(
    location.href.split("#")[0] +
      "#" +
      (product ? "product-" : j < 0 ? "survey" : "visit-") +
      (j < 0 ? "" : j),
  );
  q.make();
  panel(
    product ? db.p[j][0] : j < 0 ? "QR khảo sát" : nameOf(j),
    "<div class=qr>" +
      q.createSvgTag(5, 20) +
      "</div><p>Quét bằng camera điện thoại. Chỉ các đại lý mẫu có sẵn trên thiết bị mới. Phiếu và lượt ghé lưu tại thiết bị quét.</p>" +
      btn("In QR", "window.print()"),
  );
}
function survey(s) {
  return box(
    s ? "Khảo sát công việc" : "So sánh cạnh tranh",
    table(
      "Ngày|Đại lý|" +
        (s ? "Tiềm năng|Nhu cầu|Đề xuất" : "Thương hiệu|Ưu đãi|Đánh giá") +
        "|Minh chứng",
      logs(s ? "survey" : "rival").map((x) => [
        x.d,
        nameOf(x.a),
        ...x.v.map(esc),
        x.photo ? photo(x) : "—",
      ]),
    ),
    "<div class=item>" +
      (s ? btn("QR", "qr(-1)") : "") +
      btn("＋ Ghi nhận", "recordSurvey(" + s + ")", "primary") +
      "</div>",
  );
}
function recordSurvey(s) {
  if (!A.length) return no("Chưa có đại lý trên tuyến");
  modal(
    s ? "Khảo sát thị trường" : "Thông tin đối thủ",
    pick() +
      field(
        s ? "Tiềm năng" : "Thương hiệu",
        "x",
        s ? ["Cao", "Vừa", "Thấp"] : "text",
      ) +
      field(s ? "Nhu cầu" : "Chiết khấu, quà tặng, công nợ", "y") +
      field(s ? "Đề xuất" : "Điểm mạnh, hạn chế và phản hồi", "z") +
      (s
        ? ""
        : field("Sản phẩm", "product") +
          field("Giá bán", "price", "number", 100000, 0, 1e9)) +
      imageField,
    async (d) => {
      let p = await readPhoto(d);
      if (p === false) return false;
      db[s ? "survey" : "rival"].unshift({
        a: A[d.a],
        d: date(Date.now()),
        photo: p,
        v: [
          d.x + (s ? "" : " • " + d.product + " • " + money(+d.price)),
          d.y,
          d.z,
        ],
      });
    },
  );
}
function policies() {
  let h = new Set(
      logs("survey")
        .filter((x) => x.v[0] === "Cao")
        .map((x) => x.a),
    ).size,
    c = logs("rival").length;
  return (
    box(
      "Mức giảm khi tất toán",
      "<p>Mức minh họa áp dụng cho đơn mới. Đơn V1 giữ nguyên điều kiện 30 ngày.</p>" +
        table("Trong ngày|≤ 15 ngày|≤ 30 ngày|≤ 60 ngày|≤ 90 ngày", [
          db.levels.map((x) => x + "%"),
        ]),
      R === 1 ? btn("Điều chỉnh", "rates()") : "",
    ) +
    box(
      "Thông báo chính sách",
      "<p>Chỉ tài khoản GĐ kinh doanh đăng được trong giao diện demo.</p>" +
        table(
          "Kỳ|Nội dung|Tệp",
          db.policy.map((x) => [
            x.k,
            esc(x.n),
            x.f
              ? '<a download="chinh-sach.pdf" href="' + x.f + '">Tải PDF</a>'
              : "—",
          ]),
        ),
      R === 1 ? btn("＋ Đăng chính sách", "policy()", "primary") : "",
    ) +
    (R === 4
      ? ""
      : box(
          "Gợi ý từ khảo sát",
          table("Kỳ|Đề xuất", [
            [
              "Tháng",
              c
                ? "Đối chiếu " + c + " ghi nhận cạnh tranh trước khi duyệt giá"
                : "Khảo sát chương trình đối thủ",
            ],
            [
              "Vụ",
              "Ưu tiên xác minh nhu cầu tại " + h + " đại lý tiềm năng cao",
            ],
            [
              "Năm",
              "Kiểm tra hạn mức của " +
                new Set(late.map((o) => o.a)).size +
                " đại lý quá hạn",
            ],
          ]),
        ))
  );
}
function rates() {
  modal(
    "Mức giảm cho đơn mới",
    [0, 15, 30, 60, 90]
      .map((x, j) =>
        field(
          "Trong " + x + " ngày (%)",
          "n" + j,
          "number",
          db.levels[j],
          0,
          99,
        ).replace('type="number"', 'type="number" step="0.1"'),
      )
      .join(""),
    (d) => {
      let a = Object.values(d).map(Number);
      if (a.some((v, j) => j && v > a[j - 1]))
        return no("Mức giảm cần giảm dần hoặc bằng nhau");
      db.levels = a;
    },
  );
}
function projection() {
  return box(
    "Dự toán 30 ngày tới",
    "<p>Dùng sản lượng đã giao bình quân trong kỳ theo ngày lập. Giả định giá vốn trên giá niêm yết. Chưa gồm thuế và lãi vay.</p><div class=two>" +
      [
        ["growth", "Tăng sản lượng (%)", 10, -100, 500],
        ["price", "Điều chỉnh giá (%)", 0, -100, 500],
        ["discount", "Chiết khấu (%)", 5, 0, 100],
        ["cost", "Giá vốn (%)", 60, 0, 200],
        ["fee", "Chi phí cố định (triệu đồng)", 5, 0, 10000],
      ]
        .map(([id, l, v, m, x]) =>
          field(l, id, "number", v, m, x).replace(
            "<input",
            '<input id="' + id + '" oninput="calc()"',
          ),
        )
        .join("") +
      "</div><div id=forecast></div>",
    "<div class=item>" +
      [-10, 0, 20, 50]
        .map((v, j) =>
          btn(
            ["Thận trọng", "Cơ sở", "Tích cực", "Đột phá"][j],
            "$('growth').value=" + v + ";calc()",
          ),
        )
        .join("") +
      "</div>",
  );
}
function calc() {
  let ids = ["growth", "price", "discount", "cost", "fee"];
  if (ids.some((n) => !$(n).checkValidity())) {
    $("forecast").innerHTML = "Kiểm tra giới hạn tham số";
    return;
  }
  let [g, p, d, c, f] = ids.map((n) => +$(n).value),
    base = 0,
    total = 0,
    rows = db.p.map(([n, v], j) => {
      let q = Math.round(
          ((sum(
            receipts.filter((o) => o.p === j),
            (o) => o.q,
          ) *
            30) /
            getDays()) *
            (1 + g / 100),
        ),
        val = q * v * (1 + p / 100) * (1 - d / 100);
      total += val;
      base += q * v;
      return [n, q, money(val)];
    });
  $("forecast").innerHTML =
    "<div class=two>" +
    box("Doanh thu dự kiến", "<b class=money>" + money(total) + "</b>") +
    box(
      "Lợi nhuận dự kiến",
      "<b class=money>" + money(total - (base * c) / 100 - f * 1e6) + "</b>",
    ) +
    "</div>" +
    table("Phân bổ sản phẩm|SL|Doanh thu", rows);
}
function visibleRegion(j) {
  return R === 4
    ? j === db.a[target].r
    : R === 2 || R === 3
      ? j === 0
      : !region || j === region - 1;
}
function weather() {
  return box(
    "Thời tiết 7 ngày • mô phỏng",
    "<p class=alert>Không phải bản tin thực tế. Các ngày mưa chỉ minh họa cảnh báo lịch giao.</p>" +
      table(
        "Vùng|" +
          Array.from({ length: 7 }, (_, k) =>
            date(+now + k * day)
              .split("/")
              .slice(0, 2)
              .join("/"),
          ).join("|"),
        regions
          .map((n, j) => [
            n,
            ...Array.from(
              { length: 7 },
              (_, k) =>
                ["☀ Nắng", "☁ Nhiều mây", "☂ Mưa"][(j + k) % 3] +
                " • " +
                (32 - ((k + j) % 4)) +
                "°C • Ẩm " +
                (70 + ((k + j) % 5) * 4) +
                "% • " +
                [0, 0, 12][(k + j) % 3] +
                " mm",
            ),
          ])
          .filter((_, j) => visibleRegion(j)),
      ),
  );
}
function crops() {
  let a = db.crops.filter((x) => visibleRegion(x.r));
  return (
    box(
      "Kế hoạch theo mùa vụ",
      table(
        "Vùng|Vụ|Cây trồng|Diện tích|Sản phẩm|Phân bổ|Giá niêm yết dự kiến",
        a.map((x) => [
          regions[x.r],
          seasons[x.season],
          esc(x.crop),
          x.area + " ha",
          db.p[x.p][0],
          x.q,
          money(x.q * db.p[x.p][1]),
        ]),
      ),
      R < 3 ? btn("＋ Kế hoạch", "cropPlan()", "primary") : "",
    ) +
    box(
      "Nhu cầu theo vụ",
      seasons
        .map((n, i) => {
          let q = sum(
            a.filter((x) => x.season === i),
            (x) => x.q,
          );
          return (
            "<div class=row>" +
            n +
            "<b>" +
            q +
            ' sản phẩm</b></div><progress max="' +
            Math.max(
              1,
              sum(a, (x) => x.q),
            ) +
            '" value="' +
            q +
            '"></progress>'
          );
        })
        .join(""),
    )
  );
}
function cropPlan() {
  modal(
    "Kế hoạch mùa vụ",
    (R === 2 ? "" : field("Vùng", "r", regions)) +
      field("Vụ", "season", seasons) +
      field("Cây trồng", "crop") +
      field("Diện tích (ha)", "area", "number", 100, 1) +
      field(
        "Sản phẩm",
        "p",
        db.p.map((x) => x[0]),
      ) +
      field("Phân bổ", "q", "number", 100, 1),
    (d) => {
      region = 0;
      db.crops.unshift({
        r: +(d.r || 0),
        season: +d.season,
        crop: d.crop,
        area: +d.area,
        p: +d.p,
        q: +d.q,
      });
    },
  );
}
function team() {
  let ids = [...new Set(A.map(agent))],
    list = ids
      .map((i) => {
        let a = receipts.filter((o) => agent(o.a) === i),
          n = sum(a, net),
          goal =
            (((db.goal * getDays()) / 30) *
              db.a.filter((_, j) => agent(j) === i).length) /
            db.a.length;
        return [
          staff[i],
          a.length,
          n,
          ((n / goal) * 100).toFixed(1) + "%",
          money(sum(a, com)),
        ];
      })
      .sort((a, b) => b[2] - a[2]);
  return (
    box(
      "Hiệu suất theo đơn trong kỳ",
      table(
        "Nhân viên|Đơn giao|Doanh thu|KPI|Hoa hồng đã đủ điều kiện",
        list.map((x) => x.map((v, j) => (j === 2 ? money(v) : v))),
      ),
    ) +
    box(
      "Lịch tuyến • mọi kỳ",
      table(
        "Ngày|Đại lý|Phụ trách|Công việc",
        logs("plans").map((x) => [
          x.d,
          nameOf(x.a),
          staff[agent(x.a)],
          esc(x.task),
        ]),
      ),
      btn("＋ Lập lịch", "plan()", "primary"),
    ) +
    box(
      "Chăm sóc đại lý",
      table(
        "Đại lý|Trong 30 ngày|QR|Ghi nhận",
        A.map((j) => [
          nameOf(j),
          recent(j) ? "Đã ghé" : "Cần ghé",
          b("Mã QR", "qr(" + j + ")"),
          btn(current(j) ? "Kết thúc" : "Bắt đầu", "visit(" + j + ")"),
        ]),
      ),
    ) +
    box(
      "Nhật ký thực địa",
      table(
        "Đại lý|Bắt đầu|Kết thúc|Kết quả|Ảnh",
        logs("visits").map((x) => [
          nameOf(x.a),
          new Date(x.t).toLocaleString("vi-VN"),
          x.end ? new Date(x.end).toLocaleString("vi-VN") : "—",
          esc(x.result || ""),
          photo(x),
        ]),
      ),
    )
  );
}
function plan() {
  if (!A.length) return no("Chưa có đại lý trên tuyến");
  modal(
    "Lịch công tác",
    pick() +
      field("Ngày", "d", "date", today, today, "2100-01-01") +
      field("Nhiệm vụ", "task"),
    (d) => db.plans.unshift({ a: A[d.a], d: d.d, task: d.task }),
  );
}
function current(j) {
  return db.visits.find((x) => x.a === j && !x.end);
}
function visit(j) {
  let x = current(j);
  modal(
    nameOf(j),
    x
      ? field("Kết quả ghé thăm", "result") + imageField
      : "<p>Ghi nhận giờ bắt đầu tại đại lý này?</p>",
    async (d) => {
      if (x) {
        let p = await readPhoto(d);
        if (p === false) return false;
        Object.assign(x, { end: Date.now(), result: d.result, photo: p });
      } else db.visits.unshift({ a: j, t: Date.now() });
    },
    x ? "Kết thúc" : "Bắt đầu",
  );
}
function rewards() {
  return (
    box(
      "Thi đua theo kỳ",
      "<p>Đông Xuân giảm 5% • 1 điểm mỗi triệu đồng doanh thu đã giao. Đạt 50 điểm nhận áo, 100 điểm nhận bộ quà. Quay mẫu trong nhóm đạt 50 điểm.</p>" +
        table(
          "Hạng trong phạm vi|Đại lý|Điểm|Tiến độ 100|Quà",
          rank.map((j, k) => {
            let p = Math.floor(sales(j) / 1e6);
            return [
              k + 1,
              nameOf(j),
              p,
              '<progress max="100" value="' + p + '"></progress>',
              p >= 100 ? "Bộ quà" : p >= 50 ? "Áo SUNRISE" : "Chưa đạt",
            ];
          }),
        ),
      R < 2 ? btn("Quay thưởng mẫu", "draw()", "primary") : "",
    ) +
    box(
      "Kết quả quay thưởng",
      table(
        "Ngày|Đại lý|Quà|Trạng thái",
        logs("awards").map((x) => [
          x.d,
          nameOf(x.a),
          "Bình giữ nhiệt",
          x.done
            ? "Đã trao"
            : R < 2
              ? btn("Trao quà", "award(" + db.awards.indexOf(x) + ")")
              : "Chờ trao",
        ]),
      ),
    )
  );
}
function draw() {
  let a = A.filter((j) => sales(j) >= 5e7);
  if (!a.length) return no("Chưa có đại lý đạt mốc. Hãy mở rộng kỳ báo cáo.");
  let j = a[Math.floor(Math.random() * a.length)];
  db.awards.unshift({ a: j, d: today });
  save();
  panel(
    "Kết quả quay mẫu",
    "<p>Chúc mừng " + nameOf(j) + " nhận bình giữ nhiệt!</p>",
  );
}
function award(i) {
  db.awards[i].done = true;
  save();
}
function portal() {
  return (
    (R === 4
      ? box(
          nameOf(target),
          tierSummary(target) +
            "<p>Đông Xuân giảm 5% • " +
            Math.floor(sales(target) / 1e6) +
            " điểm trong kỳ</p><h2>Dư nợ " +
            money(out(target)) +
            "</h2>" +
            b("Xem chi tiết công nợ →", "go(4)"),
        ) +
        box(
          "Đặt hàng",
          table(
            "Sản phẩm|Giá|Tồn tại đại lý|",
            db.p.map(([n, v], j) => [
              n,
              money(v),
              db.a[target].k[j],
              btn("Đặt hàng", "order(" + j + ")"),
            ]),
          ),
        ) +
        box("Theo dõi đơn", orders(O))
      : box(
          "Trải nghiệm cổng đại lý",
          "<p>Tài khoản Tân Phú chỉ xem hồ sơ của mình trong bản demo.</p>",
          btn("Vào vai đại lý", "enter(4)"),
        )) +
    box(
      "Yêu cầu hỗ trợ",
      table(
        "Ngày|Đại lý|Nội dung|Trạng thái",
        logs("tickets").map((x) => [
          x.d,
          nameOf(x.a),
          esc(x.t),
          x.done
            ? "Đã xử lý"
            : R < 2
              ? btn(
                  "Hoàn thành",
                  "resolveTicket(" + db.tickets.indexOf(x) + ")",
                )
              : "Đã gửi",
        ]),
      ),
      R === 4 ? btn("＋ Gửi yêu cầu", "ticket()") : "",
    )
  );
}
function ticket() {
  modal("Gửi yêu cầu", field("Nội dung", "t"), (d) =>
    db.tickets.unshift({ a: target, d: today, t: d.t }),
  );
}
function resolveTicket(i) {
  db.tickets[i].done = true;
  save();
}
function start() {
  let hash = location.hash.slice(1),
    j = +hash.split("-")[1];
  if (hash === "survey") {
    if (rights[R].includes(5)) {
      go(5);
      recordSurvey(true);
    } else login();
  } else if (hash.startsWith("visit-") && db.a[j]) {
    if (!rights[R].includes(11)) {
      login();
      return;
    }
    go(11);
    if (A.includes(j)) visit(j);
    else panel("Ngoài tuyến", "<p>Vui lòng kiểm tra tuyến được giao.</p>");
  } else if (hash.startsWith("product-") && db.p[j]) {
    go(3);
    panel(db.p[j][0], "<p>" + money(db.p[j][1]) + "</p>");
  } else {
    go(rights[R][0]);
    if (!sessionStorage.getItem("sr-role")) login();
  }
}
start();
window.onhashchange = start;
if ("serviceWorker" in navigator && location.protocol === "https:")
  navigator.serviceWorker.register("./sw.js").catch(() => {});
