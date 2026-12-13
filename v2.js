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
  localStorage.getItem("sunV4") || localStorage.getItem("sunV2") || localStorage.getItem("sunV1") || "null",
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
    k: [],
  })),
  p: [],o: [],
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
  pop.style.width="";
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
  if (![0,1,2].includes(R)) return;
  const regional=R===2;
  const normalize=s=>s.normalize("NFC").trim().replace(/\s+/g," ").toLocaleLowerCase("vi");
  let serial=db.a.length+1;
  const used=v=>db.a.some(a=>normalize(a.u)===normalize(v));
  while(used("daily"+String(serial).padStart(2,"0")))serial++;
  const automatic="daily"+String(serial).padStart(2,"0");
  const form=modal("Thêm đại lý",
    (regional?'<p>Vùng phụ trách • <b>'+esc(regions[0])+'</b></p>':'')+
    field("Tên đại lý","n")+
    (regional?'<p>Chỉ cần nhập tên. Mã đề xuất <b>'+automatic+'</b></p>':field("Vùng","r",regions))+
    field(regional?"Mã đại lý (tự tạo nếu để trống)":"Tên đăng nhập","u")+
    field(regional?"Người liên hệ (tùy chọn)":"Họ tên","h")+
    field(regional?"Điện thoại (tùy chọn)":"Điện thoại","s","tel"),
    d=>{
      if(![0,1,2].includes(R))return false;
      const n=d.n.trim().replace(/\s+/g," "),r=R===2?0:+d.r,u=d.u.trim()||(regional?automatic:"");
      if(!n||!u)return no("Vui lòng nhập đầy đủ thông tin bắt buộc.");
      if(used(u))return no("Mã đại lý đã tồn tại.");
      if(regional&&db.a.some(a=>a.r===r&&normalize(a.n)===normalize(n)))return no("Tên đại lý đã có trong vùng. Vui lòng kiểm tra lại.");
      region=0;
      db.a.push({n,r,u,h:d.h.trim(),s:d.s.trim(),k:db.p.map(()=>0)});
      if(regional)page=2;
    },"Lưu đại lý");
  if(regional)for(const key of ["u","h","s"])form.elements[key].required=false;
}
function report(s) {
  modal(
    s ? "Khảo sát thị trường" : "Đánh giá đối thủ",
    pick()+field("Sản phẩm SUNRISE","sku",db.p.map(p=>p[0])) +
      field(
        s ? "Tiềm năng" : "Tên đối thủ",
        "x",
        s ? ["Cao", "Vừa", "Thấp"] : "text",
      ) +
      field(s ? "Nhu cầu" : "Ưu đãi cạnh tranh", "y") +
      field(s ? "Đề xuất" : "Điểm mạnh và điểm yếu", "z"),
    (d) =>
      db[s ? "survey" : "rival"].unshift({sku:+d.sku,
        a: A[d.a],
        d: date(Date.now()),
        v: [d.x, d.y, d.z],
      }),
  );
}
const policyTypes = [
  "Bán hàng phổ thông",
  "Hàng chiến lược",
  "Chính sách khuyến mãi",
];
let policyTab = 0,
  publications = [],
  policyLoadError = "",
  policyDraft = null,
  readSerial = 0;
function policyDB(method, arg) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("SUNRICE.policy", 1);
    request.onupgradeneeded = () =>
      request.result.createObjectStore("docs", {
        keyPath: "id",
        autoIncrement: true,
      });
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      let conn = request.result,
        tx = conn.transaction(
          "docs",
          method === "getAll" ? "readonly" : "readwrite",
        );
      let store = tx.objectStore("docs"),
        job = method === "getAll" ? store.getAll() : store[method](arg);
      tx.oncomplete = () => {
        conn.close();
        resolve(job.result);
      };
      tx.onabort = () => {
        conn.close();
        reject(tx.error);
      };
    };
  });
}
async function readPolicies() {
  try {
    publications = (await policyDB("getAll")).reverse();
    policyLoadError = "";
  } catch {
    policyLoadError =
      "Không đọc được tài liệu. Hãy kiểm tra quyền lưu trữ của trình duyệt.";
  }
  if (page === 9 && $("policyHub")) $("policyHub").outerHTML = policyHub();
}
function selectPolicy(k) {
  policyTab = k;
  $("policyHub").outerHTML = policyHub();
}
function policyHub() {
  let data = publications.filter((d) => d.type === policyTab);
  let nav = policyTypes
    .map((t, k) =>
      btn(
        t + " · " + publications.filter((d) => d.type === k).length,
        "selectPolicy(" + k + ")",
        k === policyTab ? "on" : "",
      ),
    )
    .join("");
  let body = data
    .map(
      (d, i) =>
        `<details class=chip ${i ? "" : "open"}><summary style="cursor:pointer;overflow-wrap:anywhere"><strong>${esc(d.title)}</strong> ${pill(d.ext === "docx" ? "Word" : "Excel", d.ext === "docx" ? "blue" : "")}<p>${esc(d.term)} • ${d.sku!=null?esc(label40(d.sku)):"Theo nhóm"} • ${new Date(d.time).toLocaleString("vi-VN")} • GĐ kinh doanh</p></summary>${policyContent(d)}<div class=item>${btn("Tải tệp gốc", "getOriginal(" + d.id + ")")}${R === 1 ? btn("Gỡ chính sách", "removeDoc(" + d.id + ")") : ""}</div></details>`,
    )
    .join("");
  return (
    "<div id=policyHub>" +
    box(
      "Chính sách kinh doanh",
      '<div class=item style="margin:16px 0">' +
        nav +
        "</div><p>Chỉ Giám đốc kinh doanh được đăng. Dữ liệu demo chỉ có trên trình duyệt này.</p>" +
        (policyLoadError
          ? "<p class=alert>" + policyLoadError + "</p>"
          : body ||
            "<div class=chip>Chưa có tài liệu trong nhóm " +
              policyTypes[policyTab] +
              ".</div>"),
      R === 1 ? btn("＋ Tải Word / Excel", "uploadPolicy()", "primary") : "",
    ) +
    "</div>"
  );
}
function getOriginal(id) {
  const d = publications.find((x) => x.id === id);
  if (!d) return;
  let a = document.createElement("a");
  a.href = URL.createObjectURL(d.file);
  a.download = d.file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
async function removeDoc(id) {
  if (R !== 1 || !confirm("Gỡ tài liệu này khỏi bản demo trên thiết bị?"))
    return;
  try {
    await policyDB("delete", id);
    await readPolicies();
  } catch {
    no("Không thể gỡ tệp.");
  }
}
function policyContent(d) {
  return (
    '<div style="overflow-wrap:anywhere;line-height:1.65;margin:16px 0">' +
    d.parts
      .map((p) => {
        if (p.rows)
          return (
            (p.title ? "<h3>" + esc(p.title) + "</h3>" : "") +
            '<div class=scroll><table style="margin:6px 0 16px">' +
            p.rows
              .map(
                (row, i) =>
                  "<tr>" +
                  row
                    .map(
                      (v) =>
                        '<td style="min-width:110px;white-space:pre-wrap;vertical-align:top;' +
                        (i ? "" : "background:#e9f5ee;font-weight:600") +
                        '">' +
                        esc(v) +
                        "</td>",
                    )
                    .join("") +
                  "</tr>",
              )
              .join("") +
            "</table></div>"
          );
        return (
          '<div style="white-space:pre-wrap;margin:6px 0;' +
          (p.bold ? "font-weight:700;color:#076344;" : "") +
          '">' +
          esc(p.text) +
          "</div>"
        );
      })
      .join("") +
    "<small>Hiển thị văn bản và bảng. Xem tệp gốc để đối chiếu hình ảnh, bố cục và giá trị công thức.</small></div>"
  );
}
function uploadPolicy() {
  if (R !== 1) return;
  policyDraft = null;
  readSerial++;
  let f = modal(
    "Đăng chính sách",
    field("Nhóm chính sách", "type", policyTypes) +field("Phạm vi sản phẩm","sku",["Theo nhóm chính sách",...db.p.map(p=>p[0])])+
      field("Kỳ áp dụng", "term", ["Tháng", "Vụ", "Năm", "Theo thông báo"]) +
      '<label>Chọn Word hoặc Excel • tối đa 5 MB<input type=file name=upload accept=".docx,.xlsx" required></label>' +
      field("Tiêu đề", "title") +
      "<div id=docPreview><p>Chọn tệp để xem trước. Dùng .docx hoặc .xlsx, không dùng tài liệu mật.</p></div>",
    async (d) => {
      if (R !== 1 || !policyDraft || !d.title.trim() || !f.isConnected)
        return false;
      const doc = {
        ...policyDraft,sku:+d.sku?+d.sku-1:null,
        title: d.title.trim(),
        term: f.elements.term.selectedOptions[0].textContent,
        type: +d.type,
        time: Date.now(),
      };
      submit.disabled = true;
      try {
        await policyDB("add", doc);
      } catch {
        submit.disabled = false;
        return no("Chưa lưu được tài liệu. Kiểm tra dung lượng trình duyệt.");
      }
      policyDraft = null;
      policyTab = doc.type;
      await readPolicies();
      if (page === 9) go(9);
      note.textContent = "Đã đăng • " + policyTypes[doc.type];
      clearTimeout(timer);
      timer = setTimeout(() => (note.textContent = ""), 3000);
      return "skip";
    },
    "Đăng chính sách",
  );
  pop.style.width = "min(94vw,860px)";
  f.elements.type.value = policyTab;
  const submit = f.querySelector(".primary");
  submit.disabled = true;
  f.elements.upload.onchange = async () => {
    const serial = ++readSerial,
      file = f.elements.upload.files[0],
      preview = $("docPreview");
    policyDraft = null;
    submit.disabled = true;
    preview.textContent = "Đang đọc tệp…";
    if (!file) {
      preview.textContent = "Chưa chọn tệp";
      return;
    }
    let ext = file.name.split(".").pop().toLowerCase();
    f.elements.title.value = file.name.replace(/\.[^.]+$/, "").slice(0, 140);
    try {
      if (!["xlsx", "docx"].includes(ext) || file.size > 5242880)
        throw Error(
          "Chọn .docx hoặc .xlsx tối đa 5 MB. Với tệp .doc, .xls, hãy lưu lại ở định dạng mới.",
        );
      let parts = parseOffice(new Uint8Array(await file.arrayBuffer()), ext);
      if (!f.isConnected || serial !== readSerial) return;
      if (!parts.length)
        throw Error("Không tìm thấy văn bản hoặc bảng đọc được.");
      policyDraft = { file, ext, parts };
      preview.innerHTML = "<h2>Xem trước</h2>" + policyContent(policyDraft);
      submit.disabled = false;
    } catch (e) {
      if (serial === readSerial)
        preview.textContent =
          e.message.startsWith("Chọn") ||
          e.message.startsWith("Không tìm") ||
          e.message.startsWith("Bảng")
            ? e.message
            : "Không đọc được tệp. Kiểm tra định dạng, dung lượng hoặc mật khẩu bảo vệ.";
    }
  };
}

function parseOffice(data, ext,networkMode=false) {
  let size = 0;
  const files = officeLib.unzipSync(data, {
    filter: (f) => {
      if (
        !(ext === "docx"
          ? f.name === "word/document.xml"
          : /^xl\/(workbook\.xml|_rels\/workbook\.xml.rels|sharedStrings\.xml|styles\.xml|worksheets\/sheet\d+\.xml)$/.test(
              f.name,
            ))
      )
        return false;
      size += f.originalSize;
      if (size > 15000000)
        throw Error("Bảng quá lớn. Hãy chia thành các tệp nhỏ.");
      return true;
    },
  });
  function xml(key) {
    if (!files[key]) return null;
    const src = new TextDecoder().decode(files[key]);
    if (/<!DOCTYPE/i.test(src)) throw Error();
    const doc = new DOMParser().parseFromString(src, "application/xml");
    if (doc.getElementsByTagName("parsererror").length) throw Error();
    return doc.documentElement;
  }
  const allTags = (x, n) => Array.from(x?.getElementsByTagNameNS("*", n) || []),
    one = (x, n) => allTags(x, n)[0],
    runs = (x) =>
      allTags(x, "t")
        .map((t) => t.textContent)
        .join("");
  let parts = [];
  if (ext === "docx") {
    const body = one(xml("word/document.xml"), "body");
    const para = (x) =>
      Array.from(x.getElementsByTagNameNS("*", "*"))
        .map(
          (t) =>
            ({ t: t.textContent, tab: "\t", br: "\n", cr: "\n" })[
              t.localName
            ] || "",
        )
        .join("");
    function walk(parent) {
      for (const x of parent.children) {
        if (x.localName === "p") {
          let text = para(x);
          if (text.trim())
            parts.push({
              text,
              bold:
                !!one(x, "b") ||
                /heading|title/i.test(
                  one(x, "pStyle")?.getAttribute("w:val") || "",
                ),
            });
        } else if (x.localName === "tbl") {
          let rows = allTags(x, "tr").map((tr) =>
            Array.from(tr.children)
              .filter((t) => t.localName === "tc")
              .map((c) => allTags(c, "p").map(para).join("\n")),
          );
          if (rows.length) parts.push({ rows });
        } else if (["sdt", "sdtContent", "customXml"].includes(x.localName))
          walk(x);
      }
    }
    walk(body);
  } else {
    let wb = xml("xl/workbook.xml"),
      links = allTags(xml("xl/_rels/workbook.xml.rels"), "Relationship"),
      styles = xml("xl/styles.xml"),
      ss = allTags(xml("xl/sharedStrings.xml"), "si").map(runs),
      formats = Object.fromEntries(
        allTags(styles, "numFmt").map((t) => [
          t.getAttribute("numFmtId"),
          t.getAttribute("formatCode"),
        ]),
      ),
      xf = allTags(one(styles, "cellXfs"), "xf").map(
        (x) => +x.getAttribute("numFmtId"),
      ),
      date1904 = ["1", "true"].includes(
        one(wb, "workbookPr")?.getAttribute("date1904"),
      );
    let count = 0;
    for (let sheet of allTags(wb, "sheet")) {
      if (["hidden", "veryHidden"].includes(sheet.getAttribute("state")))
        continue;
      let rid = Array.from(sheet.attributes).find(
          (a) => a.localName === "id",
        )?.value,
        path = links
          .find((t) => t.getAttribute("Id") === rid)
          ?.getAttribute("Target");
      if (!path) throw Error();
      let sheetDoc = xml(path.startsWith("/") ? path.slice(1) : "xl/" + path);
      if (!sheetDoc) {
        if (path.includes("chartsheets")) continue;
        throw Error();
      }
      let rows = [],
        width = 0;
      for (let tr of allTags(sheetDoc, "row")) {
        if (!networkMode&&tr.getAttribute("hidden") === "1") continue;
        let row = [];
        for (let cell of allTags(tr, "c")) {
          let ref = cell.getAttribute("r") || "",
            col =
              Array.from(ref.match(/^[A-Z]+/)?.[0] || "").reduce(
                (a, c) => 26 * a + c.charCodeAt(0) - 64,
                0,
              ) - 1;
          let val = one(cell, "v")?.textContent || "",
            type = cell.getAttribute("t"),
            id = xf[+cell.getAttribute("s")] || 0;
          if (type === "s") val = ss[+val] ?? "";
          else if (type === "inlineStr") val = runs(cell);
          else if (type === "b") val = val === "1" ? "Có" : "Không";
          else if (!val && one(cell, "f")) val = "[Công thức chưa lưu kết quả]";
          else if (!networkMode && val && (!type || type === "n") && Number.isFinite(+val)) {
            if (id === 14)
              val = officeLib.format("dd/mm/yyyy", +val, { date1904 });
            else if (id)
              try {
                val = officeLib.format(formats[id] || id, +val, { date1904 });
              } catch {}
          }
          if (!val) continue;
          if (col < 0 || col >= 100)
            throw Error("Bảng vượt quá 100 cột. Hãy chia nhỏ trước khi đăng.");
          row[col] = val;
        }
        if (row.length) {
          row.hiddenRow=tr.getAttribute("hidden")==="1";rows.push(row);
          width = Math.max(width, row.length);
        }
      }
      count += width * rows.length;
      if (count > 25000)
        throw Error("Bảng vượt 25.000 ô. Hãy chia nhỏ trước khi đăng.");
      if (rows.length)
        parts.push({
          title: sheet.getAttribute("name"),
          rows: rows.map((row) =>
            Object.assign(Array.from({ length: width }, (_, k) => row[k] ?? ""),{hiddenRow:row.hiddenRow}),
          ),
        });
    }
  }
  return parts;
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
    "Đại lý demo",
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
    [0, 1, 3, 8, 9],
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
  bootProducts()
  const notice = recordChanges();
  try {
    localStorage.setItem("sunV4", JSON.stringify(db));
  } catch {
    alert("Không đủ dung lượng. Thay đổi chỉ có trong phiên này.");
    go(page);
    return;
  }
  go(page);
  note.textContent = notice || "Đã lưu trên thiết bị";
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
  CS.reset();
  pop.replaceChildren();
  if(vaultKey&&[4,6].includes(j))vaultLock();netTab=0;nf={};deskFilter=-1;R = j;catPick=[];ready40=false;catType=-1;catQuery="";catHidden=false;
  sessionStorage.setItem("sr-role", j);
  region = period = 0;
  pop.close();
  go((location.hash==="#network"||(!location.hash&&j<2))&&rights[j].includes(16)?16:location.hash==="#reports"&&j<2?15:rights[j][0]);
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
          icon(j===16?2:j===15?9:j === 14 ? 20 : j) + (j===15?(R?"Báo cáo & trình duyệt":"Hộp thư duyệt"):pages[j]),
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
    (R !== 2 && R !== 3 && R !== 4 && ![9, 13, 15,16].includes(i)
      ? '<select aria-label="Vùng" id=reg onchange="region=+this.value;go(page)">' +
        opts(["Tất cả vùng", ...regions]) +
        "</select>"
      : "") +
    ([0, 1, 7, 10, 11, 13].includes(i)
      ? '<select aria-label="Kỳ" id=per onchange="period=+this.value;go(page)">' +
        opts(["30 ngày qua", "90 ngày qua", "365 ngày qua"]) +
        "</select>"
      : "") +
    ([0, 1, 13].includes(i) && R <= 4
      ? btn(icon(25) + "Tạo đơn hàng", "order()", "primary")
      : "");
  if(i===0&&rights[R].includes(16))actions+=btn("Đại lý chính","go(16)");
  if(R===2&&i===0)actions+=btn("＋ Thêm đại lý","dealer()");
  if(i===15)actions+=pill(vaultKey?"Hộp thư nội bộ":"Hộp thư demo");
  if(vaultKey)actions=btn("Khóa dữ liệu","vaultLock()")+actions;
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
      desk,netPage,
    ][i]() +
    "<footer>SUNRISE V4.1 PRO • Phân quyền và số liệu mô phỏng. Dữ liệu chỉ lưu tại trình duyệt này. Không nhập thông tin thật.</footer>";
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
    deskNotice()+tierNotices() +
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
            : lots().filter(
                (l) => l.expiry <= dateInput(+now + 30 * day) && l.q,
              ).length + " lô cận hoặc hết hạn",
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
 if(book40())return productSummary40()+galleryLink()+orderLog40()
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
    hero + galleryLink()+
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
 if(book40())return orderLog40()+requests40()
 return requests40()+(R!==4&&R!==6?box('Bán hàng nội bộ','<p>Mở danh sách chính để lập đơn theo giá công ty.</p>',btn('Mở dữ liệu','go(16)')):'')+box(
    "Doanh số trước giảm • " + money(sum(O, gross)),
    "<p>Chọn mã đơn để xử lý, xem lịch sử hoặc in phiếu.</p>" +
      orders(all.filter((o) => age(o) < getDays())),
    btn(icon(31) + " CSV", "csv()"),
  );
}
function order(j) {
 if(book40())return j!=null&&!row40(j)?no('Mã này chưa có trong bảng giá hiện hành.'):openQuote40(j)
 if(j==null||!db.p[j][1])return inquire40(j)
 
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
      field("Chương trình", "m", ["Tiêu chuẩn · đơn thử"]) +
      (R < 2 ? field("Hoa hồng (%)", "h", "number", 0, 0, 50) : "") +
      "<div id=estimate class=chip></div>",
    (d) => {
      if(!db.p[d.p]?.[1])return no("Chưa có giá");
      let a = A[d.a],
        o = {
          a,
          p: +d.p,
          q: +d.q,
          m: +d.m ? "Đông Xuân" : "Tiêu chuẩn",
          c: 0,
          h: +(d.h ?? 0),
          t: Date.now(),
          paid: 0,
          status: 0,
          ledger: [],
          levels: [0,0,0,0,0],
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
  Array.from(f.p.options).forEach((o,k)=>o.disabled=hiddenSku(k)||!db.p[k][1]);if(j!==undefined)f.p.value=j;
  f.oninput = () => {
    let a = A[f.a.value],
      p = +f.p.value,
      v = db.p[p][1] * f.q.value,
      q = available(db.a[a].r, p);
    $("estimate").innerHTML =
      packFor(p,90)+"Thành tiền <b>" +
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
 if(book40())return box('Thanh toán tiền mặt','<p>Chứng từ đã giao được ghi nhận đã thu đủ. Không phát sinh nợ từ các đơn này.</p>')+orderLog40()
 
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

db.accounts ??= {};
db.tierLog ??= [];
const thresholds = [500e6+1, 100e6, 50e6, 10e6+1, 0];
function dealerTier(v) {
  return tierNames[thresholds.findIndex((n) => v >= n)];
}
function tierBadge(t) {
  return pill(
    t === "VIP" ? t : "Loại " + t,
    t === "VIP" ? "orange" : t === "A" ? "" : "blue",
  );
}
let viewYear = +today.slice(0, 4),
  viewMode = 0,
  viewMonth = +today.slice(5, 7),
  viewQuarter = Math.ceil(viewMonth / 3),
  viewCrop = 0;
const yearNow = +today.slice(0, 4),
  monthNow = +today.slice(5, 7);
function monthsOf(y) {
  return Array.from(
    { length: y === yearNow ? monthNow : 12 },
    (_, k) => y + "-" + String(k + 1).padStart(2, "0"),
  );
}
function selectedMonths() {
  const m = monthsOf(viewYear);
  if (viewMode === 1) return m.slice(viewMonth - 1, viewMonth);
  if (viewMode === 2) return m.slice((viewQuarter - 1) * 3, viewQuarter * 3);
  if (viewMode === 3) {
    let [a, z] = cropRange(viewCrop, viewYear);
    return [...m, ...(viewYear < yearNow ? monthsOf(viewYear + 1) : [])].filter(
      (d) => d >= a.slice(0, 7) && d <= z.slice(0, 7),
    );
  }
  return m;
}
function yearKey(j, y) {
  return j + "-" + y;
}
function monthSales(j, m, book = db.accounts) {
  const row = book[yearKey(j, m.slice(0, 4))];
  return row
    ? (row[m] ?? 0)
    : sum(
        db.o.filter(
          (o) =>
            o.a === j &&
            o.status === 2 &&
            !o.returned &&
            dateInput(o.t).startsWith(m),
        ),
        gross,
      );
}
function volume(j, ms, book = db.accounts) {
  return sum(ms, (m) => monthSales(j, m, book));
}
function dealerVolume(j, y = yearNow) {
  return volume(j, monthsOf(y));
}
function progressTier(v) {
  let k = tierNames.indexOf(dealerTier(v));
  return k
    ? '<progress max="' +
        thresholds[k - 1] +
        '" value="' +
        v +
        '"></progress><small>Còn ' +
        money(thresholds[k - 1] - v) +
        " để lên " +
        tierNames[k - 1] +
        "</small>"
    : pill("Đã đạt VIP", "orange");
}
function tierSummary(j, y = yearNow) {
  let v = dealerVolume(j, y);
  return (
    "<div class=chip><div class=row>" +
    tierBadge(dealerTier(v)) +
    "<b>" +
    money(v) +
    "</b></div><p>Lũy kế năm " +
    y +
    " • " +
    (db.accounts[yearKey(j, y)] ? "Kế toán" : "Đơn đã giao") +
    "</p>" +
    progressTier(v) +
    b("Lịch sử theo tháng →", "tierHistory(" + j + "," + y + ")") +
    "</div>"
  );
}
function tierHistory(j, y) {
  let cum = 0,
    rows = monthsOf(y).map((m) => {
      let n = monthSales(j, m);
      cum += n;
      return [m, money(n), money(cum), tierBadge(dealerTier(cum))];
    });
  panel(
    nameOf(j) + " • " + y,
    table("Tháng|Phát sinh|Lũy kế|Hạng", rows) + logTable(j, y),
  );
}
function logTable(j, y) {
  let list = db.tierLog.filter(
    (x) => (j === null ? A.includes(x.a) : x.a === j) && (!y || x.y === y),
  );
  return list.length
    ? "<h2>Nhật ký xét hạng</h2>" +
        table(
          "Ghi nhận|Đại lý|Trước → Sau|Nguồn",
          list.map((x) => [
            new Date(x.t).toLocaleString("vi-VN"),
            nameOf(x.a) + " • " + x.y,
            x.from +
              " → " +
              x.to +
              "<br>" +
              money(x.before) +
              " → " +
              money(x.after),
            esc(x.src),
          ]),
        )
    : "<p>Chưa có thay đổi được ghi nhận.</p>";
}
function tierRules() {
  panel(
    "Xét hạng theo năm",
    table("Loại|Doanh số lũy kế (triệu đồng)", [
      ["VIP", "Trên 500"],
      ["A", "Từ 100 đến 500"],
      ["B", "Từ 50 đến dưới 100"],
      ["C", "Trên 10 đến dưới 50"],
      ["D", "Đến 10"],
    ]) +
      "<p>Tính lại từ 01/01 hằng năm. Khi chưa có báo cáo kế toán, dùng đơn đã giao theo ngày lập trước giảm giá. Khi kế toán nhập số, chỉ cộng các tháng đã nhập của đại lý trong năm. Báo cáo tháng, quý, vụ dùng để so sánh, không đổi hạng năm.</p>",
  );
}
function tierControls() {
  let sel = (title, key, values, chosen) =>
    "<label>" +
    title +
    '<select onchange="' +
    key +
    '=+this.value;go(2)">' +
    values
      .map(
        ([k, t]) =>
          '<option value="' +
          k +
          '" ' +
          (chosen === k ? "selected" : "") +
          ">" +
          t +
          "</option>",
      )
      .join("") +
    "</select></label>";
  let options = (arr) => arr.map((s, i) => [i, s]);
  let years = Array.from(
    new Set([
      yearNow,
      yearNow - 1,
      yearNow - 2,
      ...Object.keys(db.accounts).map((k) => +k.split("-")[1]),
      ...db.o.map((o) => +dateInput(o.t).slice(0, 4)),
    ]),
  ).sort((a, b) => b - a);
  return (
    "<div class=item>" +
    sel(
      "Năm xét hạng",
      "viewYear",
      years.map((y) => [y, y]),
      viewYear,
    ) +
    sel(
      "Phân tích",
      "viewMode",
      options(["Cả năm", "Tháng", "Quý", "Vụ"]),
      viewMode,
    ) +
    (viewMode === 1
      ? sel(
          "Tháng",
          "viewMonth",
          Array.from({ length: 12 }, (_, i) => [i + 1, i + 1]),
          viewMonth,
        )
      : viewMode === 2
        ? sel(
            "Quý",
            "viewQuarter",
            [
              [1, "I"],
              [2, "II"],
              [3, "III"],
              [4, "IV"],
            ],
            viewQuarter,
          )
        : viewMode === 3
          ? sel("Vụ bắt đầu trong năm", "viewCrop", options(seasons), viewCrop)
          : "") +
    "</div>"
  );
}
function crm(filter = "") {
  let ms = selectedMonths(),
    rows = A.map((j) => {
      let v = dealerVolume(j, viewYear);
      return { j, v, t: dealerTier(v), p: volume(j, ms) };
    }).sort((x, y) => y.v - x.v);
  let tabs = ["", ...tierNames]
    .map((t) =>
      btn(
        (t || "Tất cả") + " · " + rows.filter((x) => !t || x.t === t).length,
        "showTier('" + t + "')",
        filter === t ? "on" : "",
      ),
    )
    .join("");
  let tools =
    R === 5
      ? btn("＋ Nhập doanh số", "accountForm()", "primary") +
        btn("Nhập Excel", "excelForm()")
      : R < 3
        ? btn("＋ Thêm đại lý", "dealer()", "primary")
        : "";
  return (
    "<div id=dealerList>" +(book40()?rewards40():"")+box("Đại lý chính","<p>Mở hồ sơ chính để xem báo giá và đơn hàng. Phân loại thử nghiệm bên dưới được lưu riêng.</p>",btn("Đại lý chính →","go(16)"))+
    box(
      "Phân loại đại lý",
      tierControls() +
        "<div class=item>" +
        tabs +
        '</div><p style="margin-top:10px">Hạng năm theo doanh số từ tháng 1. ' +
        (viewMode
          ? ms.length
            ? "So sánh " +
              ms[0] +
              " đến " +
              ms.at(-1) +
              ". Hạng kỳ chỉ để tham khảo."
            : "Kỳ này chưa diễn ra."
          : "Chọn đại lý để xem tiến độ và lịch sử.") +
        "</p>" +
        table(
          "Đại lý|Hạng năm|Lũy kế " +
            viewYear +
            (viewMode ? "|Doanh số kỳ|Hạng kỳ" : "") +
            "|Nguồn năm|Vùng|Nhân viên|Dư nợ|Chăm sóc",
          rows
            .filter((x) => !filter || x.t === filter)
            .map(({ j, v, t, p }) => [
              b(nameOf(j), "profile(" + j + ")") +
                "<br><small>" +
                esc(db.a[j].u) +
                "</small>",
              tierBadge(t),
              money(v) + "<br>" + progressTier(v),
              ...(viewMode
                ? [
                    ms.length ? money(p) : "—",
                    ms.length ? tierBadge(dealerTier(p)) : "—",
                  ]
                : []),
              (db.accounts[yearKey(j, viewYear)]
                ? "Kế toán • " +
                  Object.keys(db.accounts[yearKey(j, viewYear)]).length +
                  " tháng"
                : "Đơn đã giao") +
                (R === 5 ? b("Nhập / sửa", "accountForm(" + j + ")") : ""),
              regions[db.a[j].r],
              staff[agent(j)],
              money(out(j)) +
                (late.some((o) => o.a === j)
                  ? "<br>" + pill("Quá hạn", "red")
                  : ""),
              recent(j) ? "Đã ghé" : pill("Cần ghé", "orange"),
            ]),
        ),
      "<div class=item>" + b("Xem quy tắc", "tierRules()") + tools + "</div>",
    ) +
    box("Biến động năm " + viewYear, logTable(null, viewYear)) +
    "</div>"
  );
}
function accountForm(j = A[0]) {
  if (R !== 5 || !A.includes(j)) return;
  panel(
    "Doanh số kế toán",
    pick() +
      field(
        "Tháng phát sinh",
        "month",
        "month",
        viewYear +
          "-" +
          String(viewYear === yearNow ? monthNow : 12).padStart(2, "0"),
        "2000-01",
        today.slice(0, 7),
      ) +
      field(
        "Tổng phát sinh trong tháng (đồng)",
        "amount",
        "number",
        "",
        0,
        9999999999999,
      ) +
      "<p id=prior></p>" +
      btn("Xem trước", "previewManual()", "primary"),
  );
  let f = pop.querySelector("form");
  f.a.value = A.indexOf(j);
  function fill() {
    let m = f.month.value,
      v = db.accounts[yearKey(A[f.a.value], m.slice(0, 4))]?.[m];
    f.amount.value = v ?? "";
    $("prior").textContent =
      v === undefined
        ? "Nhập số của riêng tháng, không nhập lũy kế."
        : "Số đã ghi " + money(v) + ". Nhập lại để thay thế.";
  }
  f.a.onchange = f.month.onchange = fill;
  fill();
}
function previewManual() {
  let f = pop.querySelector("form");
  if (f.reportValidity())
    previewAccounts(
      [[A[f.a.value], f.month.value, +f.amount.value]],
      "Nhập tay",
    );
}
function excelForm() {
  if (R !== 5) return;
  panel(
    "Nhập doanh số từ Excel",
    '<p>Một dòng cho mỗi đại lý và tháng. Mã đại lý nằm dưới tên trong danh sách. Giữ nguyên tiêu đề, nhập tháng dạng YYYY-MM và tiền đồng nguyên. Tối đa 300 dòng.</p><a download="SUNRISE-doanh-so.xlsx" href="data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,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">Tải mẫu Excel</a><label>Tệp .xlsx (tối đa 1 MB)<input id=sheetInput type=file accept=".xlsx"></label>' +
      btn("Kiểm tra và xem trước", "parseSales()", "primary") +
      "<p id=sheetError></p>",
  );
}
async function parseSales() {
  let input = $("sheetInput"),
    file = input.files[0];
  if (!file || file.size > 1e6 || !file.name.toLowerCase().endsWith(".xlsx"))
    return no("Chọn tệp .xlsx tối đa 1 MB");
  try {
    let [h, ...rows] = await readSRExcel(file);
    if (input !== $("sheetInput") || !pop.open) return;
    if (h?.slice(0, 3).join("|") !== "Mã đại lý|Tháng|Doanh số (đồng)")
      throw Error("Tiêu đề không khớp mẫu");
    previewAccounts(
      rows.map(([u, m, n]) => [
        A.find(
          (j) =>
            db.a[j].u.trim().toLowerCase() === String(u).trim().toLowerCase(),
        ),
        String(m).trim(),
        typeof n === "number" ? n : /^[0-9]+$/.test(n) ? Number(n) : NaN,
      ]),
      "Excel",
    );
  } catch (e) {
    if ($("sheetError"))
      $("sheetError").textContent =
        "Không đọc được bảng. Kiểm tra đúng mẫu Excel và trang đầu tiên.";
  }
}

function previewAccounts(entries, src) {
  if (R !== 5) return;
  if (!entries.length || entries.length > 300)
    return no("Cần từ 1 đến 300 dòng dữ liệu.");
  const seen = new Set(),
    next = structuredClone(db.accounts),
    changed = new Map(),
    details = [];
  for (let [i, [j, m, v]] of entries.entries()) {
    let id = j + "-" + m,
      y = +m.slice(0, 4),
      key = yearKey(j, y);
    if (
      !A.includes(j) ||
      !/^20[0-9]{2}-(0[1-9]|1[0-2])$/.test(m) ||
      m > today.slice(0, 7) ||
      !Number.isSafeInteger(v) ||
      v < 0 ||
      v > 9999999999999 ||
      seen.has(id)
    )
      return no(
        "Dòng " +
          (i + 2) +
          " không hợp lệ. Kiểm tra mã đại lý trong vùng, tháng, số tiền và dòng trùng.",
      );
    seen.add(id);
    let row = (next[key] ??= {});
    if (row[m] === v) continue;
    details.push([
      nameOf(j),
      m,
      row[m] === undefined ? "—" : money(row[m]),
      money(v),
    ]);
    row[m] = v;
    changed.set(key, [j, y]);
  }
  if (!details.length) return no("Số liệu đã có, không cần nhập lại.");
  const totals = [...changed.values()].map(([j, y]) => {
    let before = dealerVolume(j, y),
      after = volume(j, monthsOf(y), next);
    return [
      nameOf(j),
      y,
      money(before) + " → " + money(after),
      dealerTier(before) + " → " + dealerTier(after),
    ];
  });
  modal(
    "Xác nhận doanh số",
    "<p class=alert>Chỉ dùng số kế toán của đại lý trong năm đã nhập. Tháng chưa nhập tính 0. Dòng cùng tháng sẽ thay thế số cũ. Không thay đổi đơn hàng hay công nợ.</p>" +
      table("Đại lý|Năm|Lũy kế|Hạng", totals) +
      table("Đại lý|Tháng|Cũ|Mới", details),
    () => {
      if (R !== 5) return false;
      viewYear = Math.max(...[...changed.values()].map((x) => x[1]));
      viewMode = 0;
      db.accounts = next;
      changeSource = src;
    },
    "Lưu " + details.length + " dòng",
  );
}
function snapshot() {
  let map = new Map();
  db.a.forEach((a, j) => {
    let years = new Set([
      yearNow,
      ...Object.keys(db.accounts)
        .filter((k) => k.startsWith(j + "-"))
        .map((k) => +k.split("-")[1]),
      ...db.o.filter((o) => o.a === j).map((o) => +dateInput(o.t).slice(0, 4)),
    ]);
    for (let y of years)
      map.set(yearKey(j, y), { a: j, y, v: dealerVolume(j, y) });
  });
  return map;
}
function recordChanges() {
  let after = snapshot(),
    events = [];
  for (let [key, { a, y, v }] of after) {
    let before = baseline.get(key)?.v ?? 0;
    if (before === v) continue;
    events.push({
      a,
      y,
      before,
      after: v,
      from: dealerTier(before),
      to: dealerTier(v),
      t: Date.now(),
      src: changeSource,
    });
  }
  db.tierLog.unshift(...events);
  baseline = after;
  changeSource = "Đơn hàng";
  let shifts = events.filter((x) => x.from !== x.to);
  return shifts.length
    ? nameOf(shifts[0].a) +
        " • " +
        shifts[0].from +
        " → " +
        shifts[0].to +
        (shifts.length > 1
          ? " và " + (shifts.length - 1) + " thay đổi khác"
          : "")
    : "";
}
function tierNotices() {
  if (!rights[R].includes(2) && R !== 4) return "";
  return db.tierLog
    .filter((x) => A.includes(x.a) && x.from !== x.to)
    .slice(0, 5)
    .map((x) =>
      b(
        nameOf(x.a) + " • " + x.y + " • " + x.from + " → " + x.to,
        "tierHistory(" + x.a + "," + x.y + ")",
      ),
    )
    .join("");
}

function showTier(t) {
  $("dealerList").outerHTML = crm(t);
}
function profile(j) {
  let a = db.a[j];
  panel(
    nameOf(j),
    tierSummary(j, page === 2 ? viewYear : yearNow) +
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
 if(book40())return stock40()+catalog()
  return (
    (R === 4
      ? ""
      : box(
          "Kho vùng • ưu tiên lô hết hạn trước",
          table(
            "Kho|Sản phẩm|Số lô|Sản xuất|Hết hạn|Tồn|",
            lots().map((l) => [
              regions[l.j],
              packFor(l.k)+esc(db.p[l.k][0]),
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
        "Đại lý|"+db.p.map(p=>p[0].split(" • ")[0]).join("|")+"|",
        A.map((j) => [
          nameOf(j),
          ...db.a[j].k.map(v=>v??"—"),
          btn("Kiểm kê", "stock(" + j + ")"),
        ]),
      ),
    ) +
    galleryLink()+catalog()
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
  const eligible = (book40()?lines40(region):all).filter((o) => {
    if (!book40()&&(o.status !== 2 || o.returned)) return false;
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
        value: sum(list, book40()?l=>l.value:net),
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
              (groups[db.productGroups[top[0].i]]||"Chờ cập nhật")) +
          "</p></div>" +
          table(
            "Hạng|Sản phẩm|Phân nhóm|Số lượng|Tỷ trọng|Doanh thu|Đơn đã giao",
            rows.map((x) => [
              pill(
                "#" + (rows.findIndex((y) => y.units === x.units) + 1),
                x.units === top[0].units ? "orange" : "",
              ),
              esc(x.n)+familyForSku(x.i),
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
    gallery()+'<div id="ranking" style="scroll-margin-top:90px"></div>'+box(
      "Sản phẩm bán chạy",
      '<div class=item style="margin:14px 0">' +
        range +
        select(
          "Nhóm sản phẩm",
          ["Tất cả nhóm", ...groups].map((g, i) => [i, g]),
          groupFilter,
          "groupFilter=+this.value;go(14)",
        ) +
        "</div><p>Xếp theo số lượng trên đơn đã giao, theo ngày giao nội bộ hoặc ngày lập đơn thử. Doanh thu sau chiết khấu bán hàng." +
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
  if (row) panel(esc(row.n), book40()?table("Ngày giao|Đại lý|Số lượng|Thành tiền",row.list.map(l=>[date(l.t),esc(l.o.name),l.q,money(l.value)])):orders(row.list));
}
function groupTag(i) {
  return pill(
    groups[db.productGroups[i]]||"Chờ cập nhật",
    db.productGroups[i] ? "orange" : "blue",
  );
}
function classify() {
  if (R > 1) return;
  let form = modal(
    "Phân nhóm sản phẩm",
    db.p.map(([n], i) => field(esc(n), "group" + i, ["Chờ cập nhật",...groups])).join(""),
    (d) => {
      db.productGroups = db.p.map((_, i) => +d["group" + i]-1);db.items.forEach(t=>{if(t.sku!=null)t.group=db.productGroups[t.sku]})
      groupFilter = 0;
    },
  );
  db.productGroups.forEach((v, i) => (form.elements["group" + i].value = v+1));
}
function catalog() {
  return box(
    "Danh mục mã hàng và đơn giá",
    table(
      "Mặt hàng|Loại|Phân nhóm|Đơn giá|Mã",
      db.p.map(([n, v, g], i) => [
        packFor(i)+esc(n),
        g,
        groupTag(i),
        price40(i),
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
    db.p.map(([n], k) => field(n, "k" + k, "number", db.a[j].k[k]??"").replace("required","")).join(""),
    (d) => (db.a[j].k = Object.values(d).map(v=>v===""?null:+v)),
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
      "Ngày|Đại lý|Sản phẩm SUNRISE|" +
        (s ? "Tiềm năng|Nhu cầu|Đề xuất" : "Thương hiệu|Ưu đãi|Đánh giá") +
        "|Minh chứng",
      logs(s ? "survey" : "rival").map((x) => [
        x.d,
        nameOf(x.a),
        x.sku==null?"—":esc(label40(x.sku)),...x.v.map(esc),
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
    pick()+field("Sản phẩm SUNRISE","sku",db.p.map(p=>p[0])) +
      field(
        s ? "Tiềm năng" : "Thương hiệu",
        "x",
        s ? ["Cao", "Vừa", "Thấp"] : "text",
      ) +
      field(s ? "Nhu cầu" : "Chiết khấu, quà tặng, công nợ", "y") +
      field(s ? "Đề xuất" : "Điểm mạnh, hạn chế và phản hồi", "z") +
      (s
        ? ""
        : field("Sản phẩm đối thủ", "product") +
          field("Giá bán", "price", "number", 100000, 0, 1e9)) +
      imageField,
    async (d) => {
      let p = await readPhoto(d);
      if (p === false) return false;
      db[s ? "survey" : "rival"].unshift({sku:+d.sku,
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
function policies(){return CS.render()}
function projection() {
  return box(
    "Dự toán 30 ngày tới",
    "<p>Dùng sản lượng đã giao trong kỳ và giá bán bình quân. Mã thiếu giá không tính vào tổng. Chưa gồm thuế và lãi vay.</p><div class=two>" +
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
  const past=book40()?lines40(region).filter(l=>age(l)<getDays()):receipts;
  let [g, p, d, c, f] = ids.map((n) => +$(n).value),
    base = 0,
    total = 0,
    rows = db.p.map(([n, v], j) => {
      const hist=past.filter(l=>l.p===j);if(book40())v=hist.length?sum(hist,l=>l.value)/sum(hist,l=>l.q):row40(j)?.[3];
      if(!v)return [n,"—","Chờ cập nhật"];
      let q = Math.round(
          ((sum(
            past.filter((o) => o.p === j),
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
    box("Tài liệu cây lúa",'<button style="width:100%;padding:0;overflow:hidden;margin-top:12px" onclick="artPanel(3)"><img alt="Xem quy trình chăm sóc cây lúa" style="width:100%" src="./catalog/page3.webp"></button>',b("Xem lớn","artPanel(3)"))+box(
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
          row40(x.p)?money(x.q*row40(x.p)[3])+" · 1T":db.p[x.p][1]?money(x.q*db.p[x.p][1]):"Chờ cập nhật",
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
 if(book40())return rewards40()
  return (
    box(
      "Thi đua theo kỳ",
      "<p>Minh họa thi đua • 1 điểm mỗi triệu đồng doanh thu đã giao. Đạt 50 điểm nhận áo, 100 điểm nhận bộ quà. Quay mẫu trong nhóm đạt 50 điểm.</p>" +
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
            "<p>Minh họa thi đua • " +
            Math.floor(sales(target) / 1e6) +
            " điểm trong kỳ</p><h2>Dư nợ " +
            money(out(target)) +
            "</h2>" +
            b("Xem chi tiết công nợ →", "go(4)"),
        ) +
        galleryLink()+box(
          "Đặt hàng",
          table(
            "Sản phẩm|Giá|Tồn tại đại lý|",
            db.p.map(([n, v], j) => [
              packFor(j)+esc(n),
              price40(j),
              db.a[target].k[j]??"—",
              hiddenSku(j)?"Tạm ngừng":btn("Yêu cầu giá", "order(" + j + ")"),
            ]),
          ),
        ) +
        requests40()+box("Theo dõi đơn", orders(O))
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
  if(hash==="network"){if(!rights[R].includes(16))R=1;go(16);if(!sessionStorage.getItem("sr-role"))login()}else if(hash==="reports"){go(15);if(!sessionStorage.getItem("sr-role"))login()}else if(hash==="policies"){go(9)}else if(hash==="catalog"||hash.startsWith("catalog-")){go(14);if(db.items[j])showPack(j)}else if (hash === "survey") {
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
    showPack(j);
  } else {
    go(R<2?16:rights[R][0]);
    if (!sessionStorage.getItem("sr-role")) login();
  }
}

document.querySelector(".logo small").textContent="Phân phối • V4.1";
const families=["A. NHÓM THUỐC TRỪ CHUỘT - NGÂM GIỐNG - CỎ", "B. NHÓM THUỐC TRỪ SÂU - RẦY - RỆP - NHỆN -- BỌ TRĨ - MUỖI HÀNH", "C. NHÓM THUỐC TRỪ BỆNH", "D. NHÓM THUỐC ĐIỀU HÒA SINH TRƯỞNG - KÍCH THÍCH TĂNG TRƯỞNG - SIÊU LƯU DẪN"]
const books=['Trang 1 · C, D','Trang 2 · B','Trang 3 · A, B','Quy trình chăm sóc cây lúa'],sizes=[[1812,1146],[1826,454],[1838,806],[2048,795]]
const originalProducts=[
[0,'VIL100 SUNRISE','1 L',62,133,126,294],
[0,'HEXA SUNRISE 50','1 L',488,135,98,292],
[0,'HEXA SUNRISE 110','1 L',588,135,99,292],
[0,'SUPER VIL','1 L',937,135,99,292],
[0,'SUNRISE VIL50','1 L',1037,135,104,292],
[0,'Đạo ôn sữa SUNRISE','240 ml',1400,135,131,292],
[0,'Vua Đạo Ôn','33 g',42,487,198,281],
[0,'SUNRISE Extra','250 ml',492,480,145,295],
[0,'SUNRISE Aproash','250 ml',943,480,139,295],
[0,'HEPL480 SUNRISE','240 ml',1404,480,123,295],
[0,'Đạo Ôn – Khuẩn','20 g',42,835,198,281],
[0,'FENO-SUNRISE','240 ml',502,828,122,294],
[0,'Siêu Đa Năng','100 ml',940,828,145,294],
[0,'Tre Rừng SUNRISE','250 ml',1394,828,139,294],
[1,'Sạch Sâu Bọ Trĩ','50 g',59,132,189,281],
[1,'RAM800 SUNRISE','30 g',512,131,183,282],
[1,'PERAN SUNRISE','450 ml',968,125,121,295],
[1,'CHECKSAU SUNRISE','450 ml',1420,125,125,295],
[2,'Cháy Khô','900 ml',70,103,145,297],
[2,'GLUFEN – SUNRISE','1 L',510,103,141,297],
[2,'Cháy Cỏ Thế Hệ Mới','900 ml',966,103,133,297],
[2,'GLU SUNRISE','900 ml',1417,103,134,297],
[2,'Cỏ Kháng','240 ml',73,454,139,295],
[2,'Siêu Diệt Cỏ','450 ml',508,454,146,295],
[2,'Sạch Cỏ SUNRISE','250 ml',964,454,137,295],
[2,'Thần Sấm SUNRISE','450 ml',1418,454,131,295]
]
db.items??=originalProducts.map(([c,n,size])=>({c,n,size,group:-1}))
function categoryOf(t,i){
 if(Number.isInteger(t.family))return t.family
 if(i===12||i===13)return 3
 if(i===25)return 1
 return [2,1,0][t.c]??0
}
function familyName(t,i){return families[categoryOf(t,i)]}
function familyForSku(k){
 const i=db.items.findIndex(t=>t.sku===k)
 return i<0?'':'<br><small style="white-space:normal">'+familyName(db.items[i],i)+'</small>'
}
const catCode=i=>'CAT-'+String(i+1).padStart(2,'0'),sheetUrl=c=>'./catalog/page'+c+'.webp'
let catType=-1,catQuery='',catPick=[],catView=[],catHidden=false
function pack(i,h=145){
 const item=db.items[i]
 if(!item)return ''
 if(!item.img&&!originalProducts[i])return '<div style="display:grid;place-content:center;text-align:center;color:#417565;background:#eef7f1;height:'+h+'px;border-radius:10px"><b>'+catCode(i)+'</b><small>Chờ ảnh</small></div>'
 if(item.img)return `<img alt="${esc(item.n)}" style="object-fit:contain;height:${h}px;width:100%;margin:auto" src="${item.img}">`
 let [c,,,x,y,w,l]=originalProducts[i], [W,H]=sizes[c]
 return `<div style="margin:auto;height:${h}px;max-width:100%;display:grid;place-items:center"><div role=img aria-label="${esc(item.n)}" style="width:${Math.round(h*w/l)}px;max-width:100%;aspect-ratio:${w}/${l};background:url('${sheetUrl(c)}') ${100*x/(W-w)}% ${100*y/(H-l)}% / ${100*W/w}% ${100*H/l}% no-repeat;border-radius:5px"></div></div>`
}
function packFor(j,h=48){return pack(db.items.findIndex(t=>t.sku===j),h)}
function artPanel(c){
 panel(books[c],`<p>Trang gốc do công ty cung cấp • Chọn ảnh để xem kích thước đầy đủ.</p><a target="_blank" rel="noopener" href="${sheetUrl(c)}"><img style="width:100%;height:auto" alt="${books[c]}" src="${sheetUrl(c)}"></a><p>Thông tin từ catalogue chưa được đối chiếu với nhãn hiện hành.</p>`)
 pop.style.width='min(96vw,1280px)'
}
function galleryLink(){return `<div class="row chip" style="background:#fff"><div class=item>${pack(0,56)}${pack(15,56)}${pack(20,56)}<div><b>Catalogue SUNRISE</b><p>${db.items.filter(t=>!t.hidden).length} mã và quy cách • 4 nhóm</p></div></div>${btn('Xem sản phẩm →','go(14);scrollTo(0,0)','primary')}</div>`}
function foldText(x){return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')}
let ready40=false;function catList(){
 catView=db.items.map((t,i)=>i).filter(i=>{let t=db.items[i];return (!ready40||!book40()||!!row40(i))&&(!t.hidden||R<2&&catHidden)&&(catType<0||categoryOf(t,i)===catType)&&foldText(t.n+' '+t.size+' '+catCode(i)+' '+familyName(t,i)).includes(foldText(catQuery.trim()))})
 return catView.map(i=>{let t=db.items[i],yes=catPick.includes(i)
 return `<div style="background:white;border:1px solid #dde9e1;padding:12px;border-radius:14px;display:flex;flex-direction:column;gap:8px;min-width:0">
 <button style="background:#f4f8f5;padding:10px 0;border:none" onclick="showPack(${i})">${pack(i)}</button><small>${catCode(i)} · ${esc(t.size)}</small>
 <b style="flex:1;overflow-wrap:anywhere">${esc(t.n)}</b><div>${t.hidden?pill('Đã ẩn','red'):t.group>=0?pill(groups[t.group],t.group?'orange':'blue'):''}<small style=display:block>${familyName(t,i)}</small></div>
 <div class=item>${b('Chi tiết','showPack('+i+')')}${btn(yes?'✓ Đã chọn':'+ So sánh','togglePack('+i+')',yes?'on':'flat')}</div></div>`}).join('')||'<p>Không có sản phẩm phù hợp.</p>'
}
function refreshCat(){const sel=document.querySelector('select[aria-label="Danh mục"]');if(sel)sel.value=catType;document.querySelectorAll('.famChoice').forEach((el,k)=>el.classList.toggle('on',k===catType));$('cards').innerHTML=catList();$('compare').innerHTML=catPick.length?btn('So sánh ('+catPick.length+'/2)','comparePacks()','primary')+b('Bỏ chọn','catPick=[];refreshCat()'):''}
function gallery(){
 catPick=catPick.filter(i=>!db.items[i].hidden)
 return box('Catalogue SUNRISE',`<p>${db.items.filter(t=>!t.hidden).length} mã và quy cách · ${book40()?db.items.filter((t,i)=>!t.hidden&&row40(i)).length+' mã có giá trong '+esc(book40().meta[0]):'Chọn mã để xem hồ sơ sản phẩm'}</p>
 ${book40()?'<label class=item><input type=checkbox style="width:auto" '+(ready40?'checked':'')+' onchange="ready40=this.checked;refreshCat()">Chỉ hiện mã có giá</label>':(rights[R].includes(16)?btn('Mở bảng giá nội bộ','openQuote40()'):'')}
 <div class=item style="margin:14px 0"><input type=search aria-label="Tìm sản phẩm" placeholder="Tên, mã, quy cách…" value="${esc(catQuery)}" oninput="catQuery=this.value;refreshCat()"><select style="max-width:100%;min-width:0" aria-label="Danh mục" onchange="catType=+this.value;refreshCat()">${['Tất cả sản phẩm',...families].map((n,i)=>'<option value="'+(i-1)+'" '+(catType===i-1?'selected':'')+'>'+n+'</option>').join('')}</select>
 ${R<2?'<label class=item><input style="width:auto" type=checkbox '+(catHidden?'checked':'')+' onchange="catHidden=this.checked;refreshCat()">Hiện cả mẫu đã ẩn</label>':''}<div class=item id=compare>${catPick.length?btn('So sánh','comparePacks()'):''}</div></div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:8px;margin-bottom:14px">${families.map((n,k)=>'<button class="famChoice '+(catType===k?'on':'')+'" style="font-size:12px;white-space:normal;text-align:left;line-height:1.5" onclick="catType=catType==='+k+'?-1:'+k+';refreshCat()">'+n+'</button>').join('')}</div>
 <div id=cards style="display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(145px,100%),1fr))">${catList()}</div>
 <h2 style="margin-top:22px">Tài liệu gốc</h2><div class=item>${books.map((n,i)=>b(n,'artPanel('+i+')')).join('')}</div>`,'<div class=item>'+b('Xếp hạng bán chạy ↓',"document.getElementById('ranking').scrollIntoView()")+(R<2?btn('＋ Thêm mẫu','editPack(-1)','primary'):'')+'</div>')
}
function togglePack(i){
 if(catPick.includes(i))catPick=catPick.filter(k=>k!==i)
 else if(catPick.length<2)catPick.push(i)
 else return no('Chọn tối đa hai mẫu. Bỏ một mẫu trước khi chọn thêm.')
 refreshCat()
}
function comparePacks(){
 if(catPick.length!==2)return no('Chọn hai mẫu để so sánh.')
 panel('So sánh bao bì','<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'+catPick.map(i=>{let t=db.items[i];return '<div>'+pack(i,185)+'<h3>'+esc(t.n)+'</h3><p>'+familyName(t,i)+'</p><b>'+esc(t.size)+'</b><p>'+(groups[t.group]||'Chờ cập nhật')+'</p></div>'}).join('')+'</div>')
}


function showPack(i){
 const t=db.items[i]
 if(!t||t.hidden&&R>1)return no('Mẫu này hiện không có trong catalogue.')
 const sku=t.sku
 panel(esc(t.n),'<div class=row>'+b('← Trước','flipPack('+i+',-1)')+pill(catCode(i))+b('Tiếp →','flipPack('+i+',1)')+'</div><div id=packTouch>'+pack(i,278)+'</div><p>'+familyName(t,i)+' • '+esc(t.size)+'</p><div class=row><b>'+price40(i)+'</b>'+pill(groups[t.group]||'Chờ cập nhật')+'</div>'+linked40(i)+(sku!=null&&!book40()&&R!==4?'<p>Tồn kho thử nghiệm • '+sum(regions.map((_,k)=>k).filter(visibleRegion),k=>available(k,sku))+'</p>':'')+'<div class=item style="margin-top:14px">'+(sku!=null&&R<=4&&!t.hidden?btn(book40()?'Lập đơn':'Yêu cầu giá','order('+sku+')','primary'):'')+(R<2?btn('Chỉnh sửa','editPack('+i+')'):'')+(originalProducts[i]?btn('Trang gốc','artPanel('+originalProducts[i][0]+')')+btn('Mã QR','packQR('+i+')'):'')+'</div>')
 let x=0,area=$('packTouch')
 area.ontouchstart=e=>x=e.touches[0].clientX
 area.ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>60)flipPack(i,Math.sign(d))}
}
function flipPack(i,dir){if(!catView.includes(i))catView=db.items.map((_,k)=>k).filter(k=>!db.items[k].hidden);showPack(catView[(catView.indexOf(i)+dir+catView.length)%catView.length])}
function packQR(i){let q=qrcode(0,'M');q.addData(location.href.split('#')[0]+'#catalog-'+i);q.make();panel(esc(db.items[i].n),'<div class=qr>'+q.createSvgTag(5,20)+'</div><p>Mở mẫu gốc trên thiết bị khác. Giá và chỉnh sửa chỉ lưu tại trình duyệt.</p>'+btn('In QR','window.print()'))}
function editPack(i){
 if(R>1)return
 const t=db.items[i]||{n:'',c:0,size:'',group:-1}
 const f=modal(i<0?'Thêm mẫu bao bì':esc(t.n),field('Tên sản phẩm','n','text',t.n)+field('Quy cách','size','text',t.size)+field('Nhóm thuốc','c',families)+field('Nhóm kinh doanh','g',['Chờ cập nhật',...groups])+field('Hiển thị','hide',['Hiện trong catalogue','Ẩn mẫu'])+imageField+(t.sku==null?'<label>Giá demo (đồng) • bỏ trống nếu chưa bán<input type=number name=price min=1 max=999999999></label><p>Nhập giá và chọn nhóm để tạo mã bán mới. Giá sẽ được cố định để bảo toàn lịch sử đơn hàng. Tồn kho ban đầu bằng 0.</p>':'<p>Giá hiện hành • '+price40(t.sku)+'</p>'),async d=>{
 let img=await readPhoto(d);if(img===false)return false
 if(db.items.some((x,k)=>k!==i&&priceKey(x.n,x.size)===priceKey(d.n,d.size))&&priceKey(t.n,t.size)!==priceKey(d.n,d.size))return no('Mã hàng và quy cách đã tồn tại.')
 if(!d.n.trim()||!d.size.trim()||/[<>&|]/.test(d.n+d.size))return no('Kiểm tra tên và quy cách.')
 if(d.price&&!+d.g)return no('Vui lòng chọn nhóm bán.')
 if(i<0){i=db.items.length;db.items.push(t)}else if(t.n!==d.n.trim()&&t.ref&& !confirm('Tên mới vẫn thuộc cùng sản phẩm và tài liệu cũ?'))return false
 Object.assign(t,{n:d.n.trim(),size:d.size.trim(),group:+d.g-1,family:+d.c,hidden:!!+d.hide,img:img||t.img})
 if(t.sku==null){t.sku=i;db.a.forEach(a=>a.k.push(null))}
 if(d.price)t.localPrice=+d.price
  catQuery='';catType=-1;catPick=[]
 })
 f.elements.c.value=categoryOf(t,i);f.elements.g.value=t.group+1;f.elements.hide.value=+!!t.hidden
}
function hiddenSku(k){return db.items.some(t=>t.sku===k&&t.hidden)}


const reportTitles = [
  "Kết quả kinh doanh",
  "Tình hình đại lý",
  "Công nợ và thu hồi",
  "Hiệu quả sản phẩm",
  "Thị trường và mùa vụ",
  "Phân tích đối thủ",
  "Hiệu suất nhân sự",
  "Tồn kho và hạn sử dụng",
  "Dự báo kinh doanh",
  "Tổng hợp điều hành",
];
const proposals = [
  [
    "Chính sách bán hàng phổ thông",
    3,
    "Sản phẩm phổ thông và đối tượng áp dụng",
    "Giá bán, chiết khấu và thời gian áp dụng",
  ],
  [
    "Chính sách hàng chiến lược",
    3,
    "Sản phẩm chiến lược và chỉ tiêu",
    "Cơ chế hỗ trợ và mức thưởng",
  ],
  [
    "Chương trình khuyến mãi",
    0,
    "Đối tượng, thời gian và phạm vi",
    "Điều kiện nhận ưu đãi và nguồn kinh phí",
  ],
  [
    "Thi đua đại lý",
    1,
    "Đại lý tham gia và kỳ xét",
    "Tiêu chí xếp hạng, cơ cấu giải thưởng",
  ],
  [
    "Điều chỉnh hạn mức công nợ",
    2,
    "Đại lý và hạn mức hiện tại",
    "Hạn mức mới và biện pháp kiểm soát",
  ],
  [
    "Gia hạn công nợ",
    2,
    "Đại lý, mã đơn, số nợ và hạn hiện tại",
    "Hạn mới và kế hoạch thu hồi",
  ],
  [
    "Mở mới đại lý",
    4,
    "Tên đại lý, địa bàn và tiềm năng",
    "Điều kiện hợp tác và người phụ trách",
  ],
  [
    "Phân bổ sản phẩm",
    7,
    "Sản phẩm, lượng hàng và kho nguồn",
    "Khu vực nhận, số lượng, lịch giao",
  ],
  [
    "Kế hoạch kinh doanh",
    0,
    "Mục tiêu doanh thu, sản lượng và thời hạn",
    "Chỉ tiêu từng vùng và nguồn lực",
  ],
  [
    "Ngân sách kinh doanh",
    8,
    "Hoạt động, thời gian và dự toán chi tiết",
    "Nguồn ngân sách và hiệu quả dự kiến",
  ],
  [
    "Khen thưởng nhân viên",
    6,
    "Nhân viên và thành tích",
    "Mức thưởng và tiêu chí xét",
  ],
  [
    "Điều chỉnh giá bán",
    5,
    "Sản phẩm, giá hiện tại và căn cứ thị trường",
    "Giá đề xuất và ngày hiệu lực",
  ],
  [
    "Phát triển sản phẩm mới",
    4,
    "Nhu cầu và khách hàng mục tiêu",
    "Kế hoạch thử nghiệm và doanh thu dự kiến",
  ],
  [
    "Hỗ trợ đại lý đặc biệt",
    1,
    "Tên đại lý, khó khăn và nhu cầu",
    "Hình thức hỗ trợ và điều kiện thực hiện",
  ],
  [
    "Xử lý hàng tồn kho",
    7,
    "Kho, mã lô và số lượng",
    "Phương án xử lý, chi phí và thời hạn",
  ],
];
const docStates = [
    "Bản nháp",
    "Chờ duyệt",
    "Cần bổ sung",
    "Đã duyệt",
    "Từ chối",
  ],
  kinds = ["Ngày", "Tuần", "Tháng", "Quý", "Vụ", "Năm"];
const deskKey = "sunrice.reports.v3",
  deskRead = () => vaultKey?structuredClone(vaultDocs):JSON.parse(localStorage.getItem(deskKey) || "[]");
let deskFilter = -1;
function interval(kind, d) {
  let t = Date.parse(d),
    [y, m] = d.split("-").map(Number),
    p = (mon) => new Date(Date.UTC(y, mon - 1, 1)).toISOString().slice(0, 10),
    shift = (n) => new Date(t + n * day).toISOString().slice(0, 10);
  if (kind === 0) return [d, d];
  if (kind === 1) {
    let n = (new Date(t).getUTCDay() + 6) % 7;
    return [shift(-n), shift(6 - n)];
  }
  if (kind === 4)
    return cropRange(
      m >= 11 || m <= 2 ? 0 : m <= 6 ? 1 : 2,
      y - (m <= 2 ? 1 : 0),
    );
  let width = kind === 2 ? 1 : kind === 3 ? 3 : 12,
    first = 1 + Math.floor((m - 1) / width) * width;
  return [
    p(first),
    new Date(Date.parse(p(first + width)) - day).toISOString().slice(0, 10),
  ];
}
const vnDate = (s) => s.split("-").reverse().join("/"),
  dateAt = (t) =>
    new Date(t).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" }),
  dayISO = (t) => new Date(t).toISOString().slice(0, 10);
function periodFor(kind, d) {
  const [a, end] = interval(kind, d),
    z = end > today ? today : end;
  const [pa, pEnd] = interval(kind, dayISO(Date.parse(a) - day)),
    pz =
      z < end
        ? dayISO(
            Math.min(
              Date.parse(pEnd),
              Date.parse(pa) + Date.parse(z) - Date.parse(a),
            ),
          )
        : pEnd;
  return { a, z, pa, pz };
}
function reportData(type, kind, d, r, scenario) {
  const { a, z, pa, pz } = periodFor(kind, d),
    days = (Date.parse(z) - Date.parse(a)) / day + 1,
    scope = (j) => !r || r === j + 1,
    ids = db.a.map((_, i) => i).filter((i) => scope(db.a[i].r)),
    pool = db.o.filter(
      (o) => ids.includes(o.a) && o.status !== 5 && !o.returned,
    ),
    sold = pool.filter((o) => o.status === 2),
    during = (o, x = a, y = z) => dateInput(o.t) >= x && dateInput(o.t) <= y,
    os = sold.filter((o) => during(o)),
    prev = sold.filter((o) => during(o, pa, pz)),
    rev = sum(os, net),
    old = sum(prev, net),
    goal = Math.round(
      (((db.goal * days) / 30) * ids.length) / Math.max(1, db.a.length),
    ),
    pct = goal ? ((rev * 100) / goal).toFixed(1) + "%" : "—",
    change = old
      ? (((rev - old) * 100) / old).toFixed(1) + "%"
      : "Chưa có kỳ gốc",
    debt = pool.filter(balance),
    over = debt.filter((o) => daysLeft(o) < 0),
    stock = db.lots.filter((l) => scope(l.j)),
    soon = stock.filter(
      (l) => l.q && l.expiry <= dateInput(Date.now() + day * 30),
    ),
    list = [],
    push = (title, headers, rows, info = "") =>
      list.push({
        title,
        headers: headers.split("|"),
        rows: rows.length
          ? rows
          : [
              [
                "Chưa có dữ liệu",
                ...Array(headers.split("|").length - 1).fill("—"),
              ],
            ],
        info,
      }),
    use = type < 10 ? type : proposals[type - 10][1],
    full = use === 9,
    byAgent = (j) => os.filter((o) => o.a === j),
    selected = regions.map((n, j) => [n, j]).filter(([, j]) => scope(j)),
    notes = [],
    bars = (label, items) => ({ label, items });
  let graph = bars(
    "Doanh thu theo vùng",
    selected.map(([n, j]) => [
      n,
      sum(
        os.filter((o) => db.a[o.a].r === j),
        net,
      ),
    ]),
  );
  const ranking = book40()?report40(a,z,r):db.p
    .map(([n], j) => {
      let x = os.filter((o) => o.p === j);
      return [
        n,
        groups[db.productGroups[j]] || "—",
        sum(x, (o) => o.q),
        sum(x, net),
      ];
    })
    .sort((x, y) => y[2] - x[2]);
  if (use === 0 || full || use === 8) {
    push(
      "Kết quả kinh doanh",
      "Chỉ tiêu|Kỳ báo cáo|Kỳ trước",
      [
        ["Số đơn đã giao", os.length, prev.length],
        ["Doanh số trước giảm", money(sum(os, gross)), money(sum(prev, gross))],
        ["Doanh thu sau giảm", money(rev), money(old)],
        [
          "Tiền đã thu theo ngày thu",
          money(
            sum(pool, (o) =>
              sum(
                o.ledger.filter((l) => during(l)),
                (l) => l.n,
              ),
            ),
          ),
          money(
            sum(pool, (o) =>
              sum(
                o.ledger.filter((l) => during(l, pa, pz)),
                (l) => l.n,
              ),
            ),
          ),
        ],
      ],
      "KPI " +
        pct +
        " trên mục tiêu " +
        money(goal) +
        " phân bổ theo số ngày và số đại lý. Biến động doanh thu • " +
        change +
        ".",
    );
    if (rev < goal)
      notes.push("Doanh thu còn thiếu " + money(goal) + " so với chỉ tiêu.");
  }
  if (use === 1 || full) {
    const tiers = ids.map((j) => {
      let v = dealerVolume(j, +z.slice(0, 4));
      return [db.a[j].n, dealerTier(v), money(v), money(sum(byAgent(j), net))];
    });
    push(
      "Đại lý và phân hạng",
      "Đại lý|Hạng|Lũy kế năm|Doanh thu kỳ",
      tiers,
      "Hạng theo dữ liệu hiện có của năm " +
        z.slice(0, 4) +
        ", ưu tiên số kế toán. " +
        tiers.filter((x) => x[1] === "VIP").length +
        " VIP trên " +
        ids.length +
        " đại lý.",
    );
    const shifts = db.tierLog.filter(
      (x) => ids.includes(x.a) && during(x) && x.from !== x.to,
    );
    push(
      "Biến động hạng",
      "Đại lý|Ngày|Thay đổi",
      shifts.map((x) => [db.a[x.a].n, date(x.t), x.from + " → " + x.to]),
    );
  }
  if (use === 2 || full) {
    let lines = ids
      .map((j) => {
        let debtOf = debt.filter((o) => o.a === j);
        return [
          db.a[j].n,
          limit(j),
          sum(debtOf, balance),
          sum(
            debtOf.filter((o) => daysLeft(o) < 0),
            balance,
          ),
        ];
      })
      .sort((x, y) => y[2] - x[2]);
    push(
      "Công nợ tại ngày lập báo cáo",
      "Đại lý|Hạn mức|Dư nợ|Quá hạn",
      lines.map(([n, ...nums]) => [n, ...nums.map(money)]),
      "Mọi kỳ, gồm đơn đang xử lý. Phải thu " + money(sum(debt, balance)) + ".",
    );
    if (use === 2)
      graph = bars(
        "Dư nợ cao nhất",
        lines.slice(0, 5).map((x) => [x[0], x[2]]),
      );
    if (over.length)
      notes.push(
        over.length + " đơn quá hạn, tổng " + money(sum(over, balance)) + ".",
      );
  }
  if (use === 3 || full) {
    let products = ranking.filter((x) =>
      type === 10
        ? x[1] === groups[0]
        : type === 11
          ? x[1] === groups[1]
          : true,
    );
    push(
      "Sản phẩm theo lượng bán",
      "Sản phẩm|Nhóm|Số lượng|Doanh thu",
      products.map(([n, g, q, v]) => [n, g, fmt(q), money(v)]),
      "Bảng nội bộ chỉ tính đơn đã xác nhận giao trong kỳ.",
    );
    if (use === 3)
      graph = bars(
        "Doanh thu các mã dẫn đầu sản lượng",
        products.slice(0, 5).map((x) => [x[0], x[3]]),
      );
  }
  if (use === 4 || full)
    push(
      "Kế hoạch mùa vụ hiện có",
      "Vùng|Vụ|Cây trồng|Diện tích|Sản phẩm|Phân bổ",
      db.crops
        .filter((x) => scope(x.r))
        .map((x) => [
          regions[x.r],
          seasons[x.season],
          x.crop,
          x.area + " ha",
          label40(x.p),x.q,
        ]),
    );
  for (let n of [4, 5])
    if (use === n || full) {
      let rows = db[n === 4 ? "survey" : "rival"].filter((x) => {
        let [dd, mm, yy] = x.d.split("/"),
          key = yy + "-" + mm?.padStart(2, "0") + "-" + dd?.padStart(2, "0");
        return ids.includes(x.a) && key >= a && key <= z;
      });
      push(
        n === 4 ? "Khảo sát thị trường" : "Phân tích đối thủ",
        n === 4
          ? "Đại lý|Tiềm năng|Nhu cầu|Đề xuất"
          : "Đại lý|Đối thủ|Ưu đãi|Đánh giá",
        rows.map((x) => [db.a[x.a].n+(x.sku!=null?" · "+label40(x.sku):""), ...x.v]),
      );
    }
  if (use === 6 || full)
    push(
      "Hiệu suất nhân viên",
      "Nhân viên|Đơn giao|Doanh thu|KPI|Hoa hồng",
      [...new Set(ids.map(agent))].map((j) => {
        let x = os.filter((o) => agent(o.a) === j),
          v = sum(x, net),
          g = (goal * ids.filter((k) => agent(k) === j).length) / ids.length;
        return [
          staff[j],
          x.length,
          money(v),
          g ? ((100 * v) / g).toFixed(1) + "%" : "—",
          money(sum(x, com)),
        ];
      }),
      "Theo phân công hiện tại. Hoa hồng tính trên đơn đã giao và thanh toán đủ.",
    );
  if (use === 7 || full) {
    push(
      "Tồn kho tại ngày lập báo cáo",
      "Kho|Mã lô|Sản phẩm|Tồn|Hạn dùng",
      stock.map((l) => [
        regions[l.j],
        l.n,
        db.p[l.k][0],
        l.q,
        vnDate(l.expiry),
      ]),
    );
    if (soon.length)
      notes.push(
        soon.length + " lô còn tồn đã hết hạn hoặc còn tối đa 30 ngày.",
      );
  }
  if (use === 8 || full) {
    const [growth, cost, fixed] = scenario,
      forecast = ((rev * 30) / days) * (1 + growth / 100);
    push(
      "Dự báo 30 ngày tiếp theo",
      "Tăng trưởng|Doanh thu dự kiến|Lợi nhuận ước tính",
      [
        [
          growth + "%",
          money(forecast),
          money(forecast * (1 - cost / 100) - fixed),
        ],
      ],
      "Theo bình quân ngày. Giả định giá vốn " +
        cost +
        "% doanh thu và chi phí cố định " +
        money(fixed) +
        ". Chưa tính thuế và lãi vay.",
    );
  }
  if(book40()&&[0,1,2,3,6,7,8,9].includes(use)){
 const ls=lines40(r).filter(l=>dateInput(l.t)>=a&&dateInput(l.t)<=z)
 const rows=report40(a,z,r)
 if(use===0||use===1||use===9)list.length=0
 if([2,6,7,8].includes(use))list.length=0
 if(use!==3){
 push("Kinh doanh nội bộ","Đơn đã giao|Số lượng|Đã thu",[[new Set(ls.map(l=>l.o)).size,sum(ls,l=>l.q),money(sum(ls,l=>l.value))]])
 push("Sản phẩm theo lượng bán","Sản phẩm|Nhóm|SL|Doanh thu",rows.map(([n,g,q,v])=>[n,g,q,money(v)]))
 if([1,6,9].includes(use)){
 const grouped=new Map()
 for(const l of ls){
 const id=use===6?network.rows.find(d=>d.id===l.o.id)?.rep||'Chưa gán':l.o.name+' · '+l.o.id
 const a=grouped.get(id)||[id,0,0];a[1]+=l.q;a[2]+=l.value;grouped.set(id,a)
 }
 push(use===6?'Theo nhân viên':'Theo đại lý','Tên|SL|Doanh thu',[...grouped.values()].map(([n,q,v])=>[n,q,money(v)]))
 }
 if(use===2)push('Đơn tiền mặt','Nợ phát sinh từ đơn đã thu',[[money(0)]])
 if(use===7||use===9)push('Tồn kho nội bộ hiện tại','Kho|Sản phẩm|Tồn',Object.entries(network.pricing.stock||{}).flatMap(([key,q])=>{const [j,k]=key.split('-').map(Number);return scope(j)?[[regions[j],label40(k),q]]:[]}))
 if(use===8||use===9){
 const [growth,cost,fixed]=scenario,factor=30/days*(1+growth/100)
 push("Dự báo 30 ngày theo bình quân kỳ","Mã hàng|SL dự kiến|Doanh thu",rows.map(([n,g,q,v])=>[n,Math.round(q*factor),money(v*factor)]),"Lợi nhuận dự kiến "+money(sum(ls,l=>l.value)*factor*(1-cost/100)-fixed))
 }
 graph=bars("Doanh thu theo sản lượng dẫn đầu",rows.slice(0,5).map(x=>[x[0],x[3]]))
 notes.length=0;notes.push("Chỉ tính chứng từ nội bộ đã giao và thu tiền, theo ngày giao.")
 }
 }
 return { a, z, pa, pz, graph, notes, list };
}

const allTitles = [...reportTitles, ...proposals.map((p) => p[0])],
  docTitle = (t) => (t < 10 ? "Báo cáo " : "Tờ trình • ") + allTitles[t],
  editable = (x) => R === 1 && [0, 2].includes(x.status),
  visibleDocs = () =>
    deskRead().filter((x) => R === 1 || (R === 0 && x.status !== 0));
function deskNotice() {
  if (R > 1) return "";
  let n = visibleDocs().filter((x) => x.status === (R ? 2 : 1)).length;
  return b(
    n + " hồ sơ " + (R ? "cần bổ sung" : "chờ duyệt") + " →",
    "jump(15)",
  );
}
function desk() {
  if (R > 1) return "";
  let docs = visibleDocs(),
    shown = docs.filter((x) => deskFilter < 0 || x.status === deskFilter);
  let tabs = [-1, 0, 1, 2, 3, 4]
    .filter((s) => R || s !== 0)
    .map((s) =>
      btn(
        (docStates[s] || "Tất cả") +
          " · " +
          docs.filter((x) => s < 0 || x.status === s).length,
        "deskFilter=" + s + ";go(15)",
        s === deskFilter ? "on" : "",
      ),
    )
    .join("");
  return (
    box(
      R ? "Hồ sơ trình Tổng Giám đốc" : "Hộp thư Tổng Giám đốc",
      '<p style="margin:12px 0">Hộp thư dữ liệu chính và hộp thư demo tách riêng. Chưa có chữ ký số.</p><div class=item>' +
        tabs +
        "</div>" +
        table(
          "Số hồ sơ|Tên hồ sơ|Phạm vi|Hạn xử lý|Trạng thái|Thao tác",
          shown.map((x) => [
            b(x.code, "openDoc(" + x.id + ")"),
            esc(docTitle(x.type)),
            esc(x.scope),
            x.deadline < today && [1, 2].includes(x.status)
              ? pill("Quá hạn", "red") + " " + vnDate(x.deadline)
              : vnDate(x.deadline),
            pill(
              docStates[x.status],
              ["blue", "orange", "orange", "", "red"][x.status],
            ),
            b("Xem", "openDoc(" + x.id + ")") +
              b("Tải PDF", "pdfDoc(" + x.id + ")"),
          ]),
        ),
      "<div class=item>" +
        (R
          ? btn("＋ Báo cáo", "formDoc(0)", "primary") +
            btn("＋ Tờ trình", "formDoc(10)")
          : "") +
        btn("Làm mới", "go(15)") +
        "</div>",
    ) +
    (R
      ? "<div class=two>" +
        [reportTitles, allTitles.slice(10)]
          .map((arr, k) =>
            box(
              k ? "15 mẫu tờ trình" : "10 mẫu báo cáo",
              arr
                .map(
                  (s, i) =>
                    "<div class=line>" +
                    b(i + 1 + ". " + s, "formDoc(" + (i + 10 * k) + ")") +
                    "</div>",
                )
                .join(""),
            ),
          )
          .join("") +
        "</div>"
      : "")
  );
}
function docField(label, key, val = "", required = false) {
  return (
    "<label>" +
    esc(label) +
    '<textarea rows=3 maxlength=1200 name="' +
    key +
    '" ' +
    (required ? "required" : "") +
    ">" +
    esc(val) +
    "</textarea></label>"
  );
}
function extraFields(t, x) {
  let q = proposals[t - 10],
    html = q
      ? docField(q[2], "subject", x?.subject, true) +
        docField(q[3], "plan", x?.plan, true) +
        field(
          "Kinh phí đề nghị (đồng, nhập 0 nếu không có)",
          "budget",
          "number",
          x?.budget || 0,
          0,
          1e13,
        ) +
        field(
          "Đơn vị hoặc người thực hiện",
          "owner",
          "text",
          x?.owner || "Phòng Kinh doanh",
        )
      : "";
  if ([8, 9, 19].includes(t))
    html +=
      "<div class=chip><b>Giả định dự báo 30 ngày</b>" +
      field(
        "Tăng trưởng (%)",
        "growth",
        "number",
        x?.scenario[0] ?? 0,
        -100,
        500,
      ) +
      field(
        "Tỷ lệ giá vốn (%)",
        "cost",
        "number",
        x?.scenario[1] ?? 60,
        0,
        150,
      ) +
      field(
        "Chi phí cố định (đồng)",
        "fixed",
        "number",
        x?.scenario[2] ?? 0,
        0,
        1e13,
      ) +
      "</div>";
  return html;
}
function formDoc(t, id = 0) {
  if (R !== 1) return;
  const x = deskRead().find((r) => r.id === id);
  if (id && (!x || !editable(x))) return; if(x?.network)return netReport(x);
  let f = modal(
    id ? "Chỉnh sửa " + x.code : t < 10 ? "Lập báo cáo" : "Lập tờ trình",
    (id
      ? "<h3>" + esc(docTitle(t)) + "</h3>"
      : field(
          "Chọn mẫu",
          "type",
          allTitles.map((s, i) => docTitle(i)),
        )) +
      "<div class=two>" +
      field("Kỳ báo cáo", "kind", kinds) +
      field(
        "Ngày thuộc kỳ",
        "anchor",
        "date",
        x?.anchor || today,
        "2000-01-01",
        today,
      ) +
      field("Địa bàn", "area", ["Tất cả vùng", ...regions]) +
      field(
        "Hạn xử lý",
        "deadline",
        "date",
        x?.deadline || dateInput(Date.now() + 3 * day),
        "2000-01-01",
        "2100-12-31",
      ) +
      "</div><p id=periodNote></p><div id=specific>" +
      extraFields(t, x) +
      "</div>" +
      docField("Nhận xét và căn cứ thực tế", "comment", x?.comment) +
      docField("Kiến nghị Tổng Giám đốc", "request", x?.request) +
      field("Người lập", "writer", "text", x?.writer || "Giám đốc kinh doanh") +
      "<p>Lưu sẽ chốt số liệu hiện có và mở bản xem trước. Chỉ khi bấm Trình Tổng Giám đốc, hồ sơ mới vào hộp thư Tổng Giám đốc.</p><br>",
    async (d) => {
      if (R !== 1) return false;
      let docs = deskRead(),
        prev = docs.find((r) => r.id === id);
      if (id && (!prev || !editable(prev) || prev.stamp !== x.stamp))
        return no("Hồ sơ đã thay đổi. Vui lòng mở lại.");
      let num = id || Math.max(0, ...docs.map((v) => v.id)) + 1,
        time = Date.now(),
        scenario = [+d.growth || 0, +(d.cost ?? 60), +d.fixed || 0];
      let rec = {
        id: num,
        code:
          x?.code ||
          (t < 10 ? "BC" : "TTr") +
            "-" +
            yearNow +
            "-" +
            String(num).padStart(3, "0"),
        type: t,
        kind: +d.kind,
        anchor: d.anchor,
        deadline: d.deadline,
        area: +d.area,
        scope: ["Tất cả vùng", ...regions][d.area],
        subject: d.subject?.trim(),
        plan: d.plan?.trim(),
        owner: d.owner?.trim(),
        budget: +d.budget || 0,
        writer: d.writer.trim(),
        comment: d.comment.trim(),
        request: d.request.trim(),
        scenario,
        status: x?.status ?? 0,
        stamp: time,
        created: time,
        history: prev?.history || [],
        data: reportData(t, +d.kind, d.anchor, +d.area, scenario),
      };
      rec.history.push([
        time,
        roles[R],
        id ? "Cập nhật số liệu" : "Lưu nháp",
        "",
      ]);
      if (!await storeDesk([rec, ...docs.filter((v) => v.id !== id)])) return false;
      setTimeout(() => openDoc(num), 0);
      return "skip";
    },
    "Lưu và xem trước",
  );
  pop.style.width = "min(94vw,760px)";
  if (!id) {
    f.elements.type.value = t;
    f.elements.type.onchange = () => {
      t = +f.elements.type.value;
      $("specific").innerHTML = extraFields(t);
    };
  }
  f.elements.area.value = x?.area ?? region;
  f.elements.kind.value = x?.kind ?? 2;
  function showDates() {
    if (!f.elements.anchor.value) return;
    let p = periodFor(+f.elements.kind.value, f.elements.anchor.value);
    $("periodNote").textContent =
      "Từ " +
      vnDate(p.a) +
      " đến " +
      vnDate(p.z) +
      " • So sánh " +
      vnDate(p.pa) +
      " – " +
      vnDate(p.pz);
  }
  f.elements.kind.onchange = f.elements.anchor.onchange = showDates;
  showDates();
}
async function storeDesk(docs) {
  if(vaultKey){if(!await commitVault(network,docs))return false;deskFilter=-1;go(15);return true}
  if(docs.some(x=>x.network))return no("Mở dữ liệu đại lý trước khi lưu.");
  try {
    localStorage.setItem(deskKey, JSON.stringify(docs));
  } catch {
    return no("Không đủ bộ nhớ. Hồ sơ chưa lưu.");
  }
  deskFilter = -1;
  go(15);
  return true;
}
function docMeta(x) {
  let p = x.data;
  return [
    x.code + " • " + docStates[x.status] + " • " + x.scope,
    x.network?"Phân loại theo số liệu nhập từ Excel":kinds[x.kind] +
      " • " +
      vnDate(p.a) +
      " – " +
      vnDate(p.z) +
      " • Kỳ trước " +
      vnDate(p.pa) +
      " – " +
      vnDate(p.pz),
    "Chốt số liệu " + dateAt(x.created) + " • Hạn xử lý " + vnDate(x.deadline),
    "Người lập • " + x.writer,
  ];
}
function docText(x) {
  const q = proposals[x.type - 10];
  return [
    ...(q
      ? [
          [q[2], x.subject],
          [q[3], x.plan],
          ["Kinh phí đề nghị", money(x.budget)],
          ["Thực hiện", x.owner],
        ]
      : []),
    ["Nhận xét và căn cứ", x.comment],
    ["Kiến nghị", x.request],
    ...x.data.notes.map((n) => ["Cần lưu ý", n]),
  ].filter((a) => a[1]);
}
function openDoc(id) {
  const x = visibleDocs().find((v) => v.id === id);
  if (!x) return;
  const graph = x.data.graph,
    max = Math.max(1, ...graph.items.map((a) => a[1]));
  let actions =
    btn("Tải PDF", "pdfDoc(" + id + ")") +
    (editable(x)
      ? btn("Chỉnh sửa", "formDoc(" + x.type + "," + id + ")") +
        btn("Trình Tổng Giám đốc", "actDoc(" + id + ",1)", "primary")
      : "");
  let review =
    R === 0 && x.status === 1
      ? docField("Ý kiến Tổng Giám đốc", "opinion") +
        "<div class=item>" +
        [3, 2, 4]
          .map((k) =>
            btn(
              { 3: "Phê duyệt", 2: "Yêu cầu bổ sung", 4: "Từ chối" }[k],
              "actDoc(" + id + "," + k + ")",
              k === 3 ? "primary" : "",
            ),
          )
          .join("") +
        "</div>"
      : "";
  panel(
    x.code,
    "<div class=item>" +
      actions +
      '</div><h2 style="margin-top:16px">' +
      esc(docTitle(x.type)) +
      "</h2><p>" +
      docMeta(x).map(esc).join("<br>") +
      "</p>" +
      docText(x)
        .map(
          ([l, t]) =>
            "<div class=chip><b>" +
            esc(l) +
            '</b><p style="white-space:pre-wrap">' +
            esc(t) +
            "</p></div>",
        )
        .join("") +
      box(
        graph.label,
        graph.items
          .map(
            ([n, v]) =>
              "<div class=row>" +
              esc(n) +
              "<b>" +
              money(v) +
              '</b></div><progress max="' +
              max +
              '" value="' +
              v +
              '"></progress>',
          )
          .join(""),
      ) +
      x.data.list
        .map((z) =>
          box(
            z.title,
            "<p>" +
              esc(z.info) +
              "</p>" +
              table(
                z.headers.join("|"),
                z.rows.map((row) => row.map(esc)),
              ),
          ),
        )
        .join("") +
      box(
        "Lịch sử xử lý",
        table(
          "Thời điểm|Vai trò|Thao tác|Ý kiến",
          x.history.map(([t, r, a, n]) => [dateAt(t), r, a, esc(n)]),
        ),
      ) +
      review,
  );
  pop.dataset.stamp = x.stamp;
  pop.style.width = "min(96vw,940px)";
}
async function actDoc(id, k) {
  let docs = deskRead(),
    x = docs.find((v) => v.id === id);
  if (!x || String(x.stamp) !== pop.dataset.stamp)
    return no("Hồ sơ đã cập nhật. Hãy mở lại.");
  if (k === 1) {
    if (!editable(x)) return;
    if (
      !x.writer ||
      !x.request ||
      (x.type >= 10 && (!x.subject || !x.plan || !x.owner))
    )
      return no(
        "Vui lòng chọn Chỉnh sửa để bổ sung người lập, nội dung và kiến nghị trước khi trình.",
      );
    if (x.deadline < today) return no("Cần cập nhật hạn xử lý.");
  } else if (R !== 0 || x.status !== 1 || ![2, 3, 4].includes(k)) return;
  let comment = pop.querySelector("textarea")?.value.trim() || "";
  if ([2, 4].includes(k) && !comment)
    return no("Vui lòng ghi rõ lý do hoặc yêu cầu bổ sung.");
  x.stamp = Date.now();
  x.status = k;
  x.history.push([
    x.stamp,
    roles[R],
    k === 1 ? "Trình duyệt" : docStates[k],
    comment,
  ]);
  if (await storeDesk(docs)) openDoc(id);
}

let loadingPDF;
async function pdfDoc(id,custom=null) {
  const x = custom||visibleDocs().find((d) => d.id === id);
  if (!x) return;
  try {
    if (!window.jspdf)
      await (loadingPDF ??= new Promise((ok, bad) => {
        let s = document.createElement("script");
        s.src = "./pdf-engine.js";
        s.onload = ok;
        s.onerror = bad;
        document.head.append(s);
      }));
    const p = new window.jspdf.jsPDF({
      unit: "mm",
      format: "a4",
      compress: true,
      putOnlyUsedFonts: true,
    });
    ["normal", "bold"].forEach((style, i) => {
      let n = "SR" + i + ".ttf";
      p.addFileToVFS(n, i ? "AAEAAAAOAIAAAwBgR0RFRkkwTFIAALKcAAAAykdQT1OQEYgVAACzaAAAI25HU1VCCfgGjAAA1tgAAATET1MvMm1mM9cAAK+MAAAAVmNtYXCUlT3kAACv5AAAAIxnYXNwAAcABwAAspAAAAAMZ2x5ZiVDlh4AAADsAACYZmhlYWQoakw8AACgtAAAADZoaGVhDq8LEAAAr2gAAAAkaG10eIPcJQAAAKDsAAAOfGxvY2Grc9IEAACZdAAAB0BtYXhwA98DywAAmVQAAAAgbmFtZSwMQXIAALBwAAAB/nBvc3T/2wBaAACycAAAACAAAgEfAAAChwXVAAUACQAAASERAyEDESERIQEfAWgz/v4zAWj+mAXV/cP+XgGi/cz+nAACAMMDqgNoBdUAAwAHAAABESMRIxEjEQNo7cvtBdX91QIr/dUCKwAAAgCLAAAGKQW+ABsAHwAAAQMhEzMDIRUhAyEVIQMjEyEDIxMhNSETITUhEwEhAyEDj2ABCGHdYQEV/rZFARz+sGDdYP74YN9g/ukBSEb+5QFSYAFQ/vhGAQgFvv5/AYH+f9X+7tf+gQF//oEBf9cBEtUBgf2q/u4AAwCg/tMFBgYUACMAKgAxAAABIwMuAScRHgEXEScuATU0Nj8BMxUeARcVLgEnERceARUUBgcDEQ4BFRQWExE+ATU0JgMbogF96m9z63kh78n14wGiZMhlZMhlIP7N9PeiR1VO8FdXUP7TAS0FLikBBjs/BAE3Biq0qbPJCefjCCIb/iovBf7hBii7t7jFDgNCAQUERTU7Q/6x/uoBQkJEQwAABQBC/+MHwwXwAAsAFwAbACcAMwAAASIGFRQWMzI2NTQmJzIWFRQGIyImNTQ2ASMBMyEyFhUUBiMiJjU0NhciBhUUFjMyNjU0JgYzR05NSEhMTUe61ta6utfX/SXdA6Xe+4261dW6utXVukhOTkhITU4CaHtyc3t7c3J7qNi9vdvbvbzZ/NMGDdm9vdravb3ZqHxyc319c3J8AAIAe//jBqQF8AAmADAAAAkBPgE3IQYCBwEhJw4BIyAANTQ2Ny4BNTQ2MzIWFxEuASMiBhUUFgMOARUUFjMyNjcDHwGZNTcFATcPb2MBJf5YYmnogv75/ruPoioo/tNbxWteqFBNVTGXQUKqd0N0MgPf/j5Grm62/uRr/r5tRkQBFduS4Wo1ajqjxB0d/uowLjs2Ilf+0y93R3OiKSkAAQDDA6oBsAXVAAMAAAERIxEBsO0F1f3VAisAAAEAsP7yAwQGEgANAAABISYCNTQSNyEGAhUUEgME/teZkpOYASmAgH/+8vcBvdvbAcH17f473d3+OgABAKT+8gL4BhIADQAAEzYSNTQCJyEWEhUUAgekgICAgAEpmJOSmf7y7gHG3d0Bxe31/j/b2/5D9wAAAQApAjkEBgXwABEAAAENAQclESMRBSctATcFETMRJQQG/rYBSkz+s6r+skwBTv6yTAFOqgFNBMGtro24/qgBWLiNrq2NtgFY/qi2AAEA2QAABdsFBAALAAABESEVIREjESE1IRED0QIK/fbu/fYCCgUE/fTs/fQCDOwCDAAAAQBt/t0COQGDAAUAABMhEQMjE9EBaPfVZAGD/s/+iwF1AAEAbwG8AuMC3wADAAATIREhbwJ0/YwC3/7dAAABANEAAAI5AYMAAwAAEyERIdEBaP6YAYP+fQAAAQAA/0IC7AXVAAMAAAEzASMCDt798d0F1fltAAIAYv/jBS8F8AALABcAAAEQJiMiBhEQFjMyNgEQACEgABEQACEgAAOuaXx8amp8e2oBgf7A/tr+2f7AAUABJwEmAUAC7AEY5eX+6P7l6OgBGP6N/m0BkwFzAXQBk/5tAAEA5wAABQQF1QAKAAATIREFESUhESERIfABVP6jAVsBbgFU++wBCgPFSAEGSPs1/vYAAQCiAAAE3wXwABgAAAEhESERAT4BNTQmIyIGBxE+ATMgBBUUBgcCTgKR+8MCIUlGjXVa1nqC/noBDAEpfsoBG/7lARsB4UJ+RGmATUwBSCst7NN607EAAAEAif/jBO4F8AAoAAABHgEVFAQhIiYnER4BMzI2NTQmKwE1MzI2NTQmIyIGBxE+ATMgBBUUBgO6l53+rP66c+dxbNVnmaOno5qikY6Kfl2+XnLgbAEjASGKAyUnwZXe5yUlASk2N2pjZmn4W11WXiopARogIL/Ag6cAAgBcAAAFMwXVAAIADQAACQEhAyERMxEjESERIREC8v5aAaZAAazV1f6U/WoEmP2PA678Uv7p/vABEAFKAAABAJ7/4wUCBdUAHQAAEyERIRU+ATMgABUUACEiJicRHgEzMjY1NCYjIgYH2QO9/XYsWTABEQEw/rX+2n/5e3rbYYyhoYxTvGwF1f7l5wwN/u/08v7uMTIBL0ZGiXV2iCstAAIAf//jBSMF7gALACQAAAEiBhUUFjMyNjU0JgERLgEjIgYHPgEzMgAVFAAhIAAREAAhMhYC5WVlZWVmZWUBdl+oUKzAEEKaW+UBGf7G/vj+3f7BAXUBRWfCAuGDg4ODg4ODgwLN/uwtK7+8MTH+9Nnw/t8BiQFpAXIBpyAAAAEAiQAABO4F1QAGAAATIRUBIQEhiQRl/br+iQIn/TEF1dn7BAS6AAADAH3/4wUSBfAACwAjAC8AAAEiBhUUFjMyNjU0JiUuATU0JCEgBBUUBgceARUUBCEgJDU0NhMUFjMyNjU0JiMiBgLJbHR0bGtycv58iIoBGgERAQ8BGouImJv+2f7e/t3+15vyY1xaYmJaXGMCnHZubnV1bm91fymqf73Gxb5/qikqvZDe4+PekL0BVVlgYFlZX2AAAgBq/+MFDgXuABgAJAAANxEeATMyNjcOASMiADU0ACEgABEQACEiJgEyNjU0JiMiBhUUFs1cqFKswBFEmlrl/ucBOQEHASQBQP6K/rppwAF/ZWZmZWVmZiEBFCsrv7wyMgEL2vEBIv52/pj+jv5ZHwLug4OChISCg4MAAAIA5QAAAk4EYAADAAcAABMhESERIREh5QFp/pcBaf6XBGD+ff6m/n0AAAIAgf7dAk4EYAAFAAkAABMhEQMjExEhESHlAWn41WQBaf6XAYP+z/6LAXUEDv59AAEA2QA9BdsExwAGAAAJAhUBNQEF2/w8A8T6/gUCA83+tP62+gHP7AHPAAIA2QEnBdsD2wADAAcAABMhFSEVIRUh2QUC+v4FAvr+A9vr3O0AAQDZAD0F2wTHAAYAABM1ARUBNQHZBQL6/gPFA836/jHs/jH6AUoAAAIAjQAABB8F8AAdACEAAAEhNTQ2PwE+ATU0JiMiBgcRPgEzMgQVFAYPAQ4BFQUhESECxf6XQmpAOTVgVlG8ZnnIXfQBAE5eQEQq/pcBaf6XAfgxUn9iOjRcLkZPQ0IBOioox79im1k5Pkstwf6cAAACAIf+nAdvBaAACwBNAAABFBYzMjY1NCYjIgYBDgEjIiY1NDYzMhYXNTMRPgE1NCYnJiQjIgYHBgIVFBIXFgQzMjY3FwYEIyIkJyYCNTQSNzYkMzIEFx4BFRAAISMDP2laWWprWlhpAZoehVms19irWYUe0XyOOjtf/uOmdNRalKVrZWQBA5N+/Flrff7ZmLn+uICAhoh+fgFPtOABbntLTf66/tcnAht7jo96eY2N/lpHT/nIyPpQR4P9SxPJnWSvSXqEPTti/sm1lf77ZGJnXlCiYWeDfX0BSb22AUp9fIiroWLlfv7x/tQAAAIACgAABicF1QAHAAoAAAEhAyEBIQEhASEDBEb9pl/+fQIpAcsCKf59/agBmcwBEP7wBdX6KwIlAlIAAAMAvAAABYkF1QAIABEAIAAAATI2NTQmKwEREzI2NTQmKwERAR4BFRQEKQERISAEFRQGAxJbXl5b1eJ0dXR14gJIfIj+3P7W/YECQgE3ARdmA5NQTk1R/sT9c2JjYWH+eQIZJMKN2NQF1bzPbZkAAQBm/+MFXAXwABkAACUOASMgABEQACEyFhcRLgEjIgIVFBIzMjY3BVxq5n3+i/5MAbQBdX3mamvQc87s7M5z0GtSNzgBoQFlAWYBoTg3/stJRP746Of++ERJAAACALwAAAY5BdUACAAXAAABETMyNjU0JiMBISAEFxYSFRQCBwYEKQECPYrs+fjt/fUBlgFUAU13aWZmaXj+sP6w/moEsvxx6t/e6AEjYXRl/vinqf73ZXRhAAABALwAAAThBdUACwAAEyERIREhESERIREhvAQP/XICZ/2ZAqT72wXV/t3+6v7d/qr+3QAAAQC8AAAEywXVAAkAABMhESERIREhESG8BA/9cgJn/Zn+fwXV/t3+6v7d/YcAAAEAZv/jBfoF8AAdAAAlBgQjIAAREAAhMgQXES4BIyICFRQSMzI2NxEjESEF+pD+yqX+i/5MAbwBgpUBEXl993zm+fDdPGcp6wJYb0ZGAaEBZQFpAZ44N/7LR0b+/+/t/v4PEAEiAQIAAQC8AAAF9gXVAAsAABMhESERIREhESERIbwBgQI4AYH+f/3I/n8F1f3HAjn6KwJ5/YcAAAEAvAAAAj0F1QADAAATIREhvAGB/n8F1forAAAB/43+ZgI9BdUACwAAEyEREAAhIxEzMjY1vAGB/tH+zU48eHsF1fq8/un+7AEjhoIAAAEAvAAABnEF1QAKAAATIREBIQkBIQERIbwBgQIrAb/9MQMZ/h79rv5/BdX93wIh/T387gJM/bQAAQC8AAAE4QXVAAUAABMhESERIbwBgQKk+9sF1ftO/t0AAAEAvAAABzkF1QAMAAATIQkBIREhEQEjAREhvAHqAVQBVgHp/pT+qPT+qP6TBdX84QMf+isERPzbAyX7vAAAAQC8AAAF9gXVAAkAABMhAREhESEBESG8Aa4CHwFt/lL94f6TBdX8AAQA+isEAPwAAAACAGb/4wZmBfAACwAXAAABIgIVFBIzMhI1NAIDIAAREAAhIAAREAADZrDCwrCxwsKxAWgBmP5o/pj+mf5nAZkE2f787Ov+/AEE6+wBBAEX/mT+lf6W/mQBnAFqAWsBnAACALwAAAWJBdUACgATAAATISAEFRQEISMRIQERMzI2NTQmI7wCfwEdATH+z/7j/v5/AYHVcHp6cAXV/err/f36BL7+X21kZGwAAAIAZv7VBmYF8AAPABsAAAUjIAAREAAhIAARFAIHASEBIgIVFBYzMhI1NAIDjx7+j/5mAZkBZwFrAZXXygEt/pH+47DCvrSxwsIbAZgBbAFrAZz+aP6R/P6UXP6wBgT+/Ozw/wEE6+wBBAACALwAAAYABdUACAAcAAABMjY1NCYrARkCIREhIAQVFAYHHgEXEyEDLgEjAt95aWl5ov5/AkwBJwETj5BPfUDR/ma2N3FeAz9aZ2ZY/oH+9v3LBdXG1pS+LRJ/gf5YAXNwUgAAAQCT/+MFLQXwACcAAAERLgEjIgYVFBYfAR4BFRQEISIkJxEWBDMyNjU0Ji8BLgE1NCQhMgQEy3vqaIqEWXWk+dL+2/7Tjv7ij48BC3x+hluIleDPASABDnsBBAWm/sQ3OExQPEMYITLMvPfxNjUBRUxNVE5GTB4hMNKy3/AlAAABAAoAAAVqBdUABwAAEyERIREhESEKBWD+Ef5//hAF1f7d+04EsgAAAQC8/+MFwwXVABEAABMhERQWMzI2NREhERAAISAAEbwBgXmJinkBgf7C/rr+u/7CBdX8gbmfn7kDf/yB/sP+ygE2AT0AAAEACgAABicF1QAGAAATIQkBIQEhCgGDAYwBiwGD/df+NQXV+7IETvorAAEAPQAACJMF1QAMAAATIQkBIQkBIQEhCQEhPQFxAQIBAAFzAQABAgFu/qD+RP7x/vT+RAXV+8MEPfvDBD36KwRv+5EAAQAnAAAGAgXVAAsAAAkBIQkBIQkBIQkBIQP8Agb+b/6j/qb+bQIG/g4BkgFHAUYBlAL6/QYB/v4CAvoC2/4fAeEAAf/sAAAF3wXVAAgAAAMhCQEhAREhERQBpQFUAVQBpv3H/n8F1f3sAhT8oP2LAnUAAQBcAAAFcQXVAAkAABMhFQEhESE1ASFzBOf83wM4+usDIfz2BdXp/Df+3ekDyQAAAQCw/vIDHQYUAAcAABMhFSERIRUhsAJt/ucBGf2TBhTh+qDhAAABAAD/QgLsBdUAAwAABQEzAQIO/fLdAg++BpP5bQABAIv+8gL4BhQABwAAASE1IREhNSEC+P2TARn+5wJt/vLhBWDhAAEAzwOoBeUF1QAGAAAJASMJASMBA9UCEPH+Zv5n8gIQBdX90wEt/tMCLQAAAQAA/h0EAP7bAAMAAAEVITUEAPwA/tu+vgABAF4E7gKTBmYAAwAACQEjAQF5ARrE/o8GZv6IAXgAAAIAWP/jBMUEewAKACUAAAEiBhUUFjMyNj0BJREhNQ4BIyImNTQkITM1NCYjIgYHET4BMyAEAqJwcVtRZYoBaf6XSLSBrtkBDwEi04aOc8ZVc+h0AS8BDQH4TEpETZFtKYf9gaZmXcuixbgcVU8uLgERHB3vAAACAKz/4wVeBhQACwAcAAAlMjY1NCYjIgYVFBYDPgEzMgAREAAjIiYnFSERIQMAc3l5c3N7e3tKtHXPAQr+9s91tEr+mgFm56igoKipn5+pAtViXf63/v3+/f63XWKiBhQAAAEAWP/jBDUEewAZAAABES4BIyIGFRQWMzI2NxEOASMgABEQACEyFgQ1SZNPlqenllSXQFStV/7R/qoBVgEvWKsEPf7cMjCvnZ2vMjH+2x8fATcBFQEVATcfAAIAXP/jBQ4GFAAQABwAAAERIREhNQ4BIyIAERAAMzIWAzI2NTQmIyIGFRQWA6YBaP6YSrJ1z/72AQrPdLOic3l5c3J5eQO8Alj57KJjXAFJAQMBAwFJXfzJqKCgqKigoKgAAgBY/+MFCgR7ABQAGwAAARUhHgEzMjY3EQ4BIyAAERAAISAABTQmIyIGBwUK/LsNnIxx7X1//n/+0P6vAUsBIgEIAT3+kHdgaIIQAjNmfn5DRP7sMDEBNQEXARIBOv7Ck2Z9dW4AAQAnAAADjQYUABMAAAEVIyIGHQEhESERIREjETM1NDYzA43GTDwBMv7O/pqysszWBhTrN0RO/wD8oANgAQBOt68AAgBc/kYFDgR5ABwAKAAAJQ4BIyIANTQAMzIWFzUhERAAISImJxEeATMyNjUDIgYVFBYzMjY1NCYDpkqydc3+9AEMzXWySgFo/qv+vGnEY160W7Ck7G98eHNwfHy+YlwBQ/r7AUFcY6b8Ef7y/uMgIQEXNjWapAMGpJaan6SVlqQAAAEArAAABRIGFAAXAAABESE1ETQmJy4BIyIGFREhESERPgEzMhYFEv6YDRAVSC5wgP6aAWZRtm7CyQKq/VZvAZmTbhojJ62Z/dkGFP2oYl3uAAACAKwAAAISBhQAAwAHAAATIREhESERIawBZv6aAWb+mgRg+6AGFP7cAAAC/7z+RgISBhQACwAPAAATIREUBisBNTMyNjURIREhrAFm2M2xPmZMAWb+mgRg+7Th7etchwYA/twAAQCsAAAFeQYUAAoAABMhEQEhCQEhAREhrAFmAZwBoP3dAk7+Tv5L/poGFPyxAZv9/v2iAdP+LQABAKwAAAISBhQAAwAAEyERIawBZv6aBhT57AAAAQCqAAAHtAR7ACUAAAE+ATMyFhURIRE+ATU0JiMiBgcRIRE0JiMiBhURIREhFT4BMzIWBLpEu3DByv6YAQFGTmZvAv6YQFJncP6YAWhCq2d0sgOmaG3u4/1WAkgNHBp3a6if/doCSLprqZ392QRgpF9gcAABAKwAAAUSBHsAFwAAAREhNRE0JicuASMiBhURIREhFT4BMzIWBRL+mA0QFUgucID+mgFmUbZuwskCqv1WbwGbkW4aIyetmf3ZBGCkYl3uAAIAWP/jBScEewALABcAAAEiBhUUFjMyNjU0JgMgABEQACEgABEQAALBd319d3V8fHUBIQFF/rv+3/7e/rkBRwN7q6Ghq6uhoasBAP7I/uz+7P7IATgBFAEUATgAAgCs/lYFXgR7ABAAHAAAJREhESEVPgEzMgAREAAjIiYTIgYVFBYzMjY1NCYCEv6aAWZKtHXPAQr+9s91tKRze3tzc3l5ov20BgqkYl3+t/79/v3+t10DN6mfn6mooKCoAAACAFz+VgUOBHkACwAcAAABIgYVFBYzMjY1NCYTDgEjIgAREAAzMhYXNSERIQK6cnl5cnN5eXlKsnXP/vYBCs91skoBaP6YA3eooKCoqKCgqP0rY1wBSQEDAQMBR1xjpvn2AAEArAAAA+wEewARAAABLgEjIgYVESERIRU+ATMyFhcD7C9dL4qV/poBZkWzfRIqKAMvFhWxpf38BGC4bmUDBQABAGr/4wRiBHsAJwAAAREuASMiBhUUFh8BBBYVFAQhIiYnER4BMzI2NTQmLwEuATU0NjMyFgQXc9ZfZmNLYT8BE77++P76b+19a+F0aWpJbT/vwPT8Y9oEPf7wMDAzNSsuCwkjoKuztCMjARA0NDo5MC8NCB6ipbKsHgAAAQAbAAADpAWeABMAAAERIREhERQWOwERISImNREjETMRAjMBcf6PPly4/s3UsbKyBZ7+wv8A/iVON/8AsdQB2wEAAT4AAAEAoP/jBQYEYAAZAAATESEVFAIVFBYXHgEzMjY1ESERITUOASMiJqABaAIOERZHLnCAAWb+mlG1bcLLAbQCrHBb/u0uh3cbIyasmQIp+6CiYl3uAAEAHwAABRkEYAAGAAATIQkBIQEhHwFmARcBFgFn/kf+dwRg/PoDBvugAAEASAAABx0EYAAMAAATIRsBIRsBIQEhCwEhSAFcvL0BK7y9AVz+2f55vbz+eQRg/PwDBP0EAvz7oAMC/P4AAQAfAAAFCgRgAAsAAAkBIRsBIQkBIQsBIQHH/mwBe+XoAXv+bAGo/oX8+f6FAj0CI/60AUz93/3BAWL+ngABABn+RgUSBGAADwAAEyEJASEBDgErATUzMjY/ARkBZgEtAQABZv4pR72bz3BbUxcKBGD9CAL4+za7les6Sx8AAQBcAAAERgRgAAkAABMhFQEhESE1ASF1A9H9sgJO/BYCTv3LBGD6/Zr/APoCZgAAAQEA/rIEsgYUACQAAAUVIyImPQE0JisBNTMyNj0BNDY7ARUjIgYdARQGBx4BHQEUFjMEstnayGyOPT2ObMja2UWNVVpub1lVjW3hsMHAlnXfdJbNwa/hV46mnY4ZG46cpo9XAAEBBP4dAecGHQADAAABESMRAefjBh34AAgAAAABAQD+sgSyBhQAJAAABTMyNj0BNDY3LgE9ATQmKwE1MzIWHQEUFjsBFSMiBh0BFAYrAQEARoxVWm9vWlWMRtnayGyOPT2ObMja2W1Xj6acjhsZjp2mjlfhr8HNlnTfdZbAwbAAAQDZAbIF2wNSAB0AAAEVDgEjIicmJyYnJiMiBgc1PgEzMhcWFxYXFjMyNgXbarNga48OCAcPm15YrGJrsmBrjw8HBw+bXlapA1L0UEU6BgMDBj1NU/RQRToGAwMGPUsAAgEf/osChwRgAAUACQAAARETIRMRAREhEQEfMwECM/6YAWj+iwI9AaL+Xv3DBHEBZP6cAAIArv7HBIkFmAAGACMAAAEOARUUFhcBES4BKwERPgE3EQ4BKwERIxEkABE0ACURMxMeAQK+Tk1NTgHLSo9BD1mXOVOSOgqi/vr+9gEOAQKiAUeTA1osk2xtlCoDOf7cMDL9aQEyL/7bHiD+5AEgKAEuAQL0ASMjAR/+4QMdAAEAfQAABOcF8AAbAAABES4BIyIGHQEhFSERIREhETMRIzUzNRA2ITIWBNtGlE12cQF1/osCGvuW48LC/gETXLUFuv7iJyZ9g6rv/rr+9gEKAUbvqgEP+BsAAAIASgA9BM8ExQAjAC8AAAEHJzcuATU0NjcnNxc+ATMyFhc3FwceARUUBgcXBycOASMiJjcyNjU0JiMiBhUUFgGyz5nPHBweHtGZzzBsPTZsOc+Yzx0cHR7Pms8uaj86bKZbgH9cW4B+AQzPms8xaz8/bC7Nms8eHRscz5rPN242P2kvz5nOHh0btn9cXH9/XF1+AAABABkAAAV5BdUAGAAAASERIREhNSE1JyE1IQEhCQEhASEVIQcVIQVO/jn+g/46AcYx/msBJP6xAY8BIQEgAZD+sAEl/moxAccBoP5gAaDCQlbAAhv+MwHN/eXAVkIAAgEE/qIB5wWYAAMABwAAAREjERMRIxEB5+Pj4wWY/QoC9vwA/QoC9gAAAgAO/z0D+AXwADMAPwAAARUuASMiBhUUFxYXHgEVFAYHHgEVFAYjIiYnNR4BMzI2NTQnJicuATU0NjcuATU0NjMyFgEOARUUFhc+ATU0JgN1Y545S0y8Gg3Sn3F1TUvy1VW1ZnO2OUFOtCQTy6BvcUtB5clUtP6aREN7tkFGigW24ycnMS9DTwsFWa19dZ8wKXFJkacdHe0pKzIoRkoOCFezgmiaMzNvS5CiHf2FHEwyQ2JCF080Q2oAAgDFBTsDOwYxAAMABwAAEzMVIyUzFSPF6+sBi+vrBjH29vYAAwEbAAAG5QXNABkAMQBJAAABFS4BIyIGFRQWMzI2NxUOASMiJjU0NjMyFiciBgcOARUUFhceATMyNjc+ATU0JicuAScyBBcWEhUUAgcGBCMiJCcmAjU0Ejc2JAUrOW85cX9+ckBzLkGDPtP+/tNFgO550FdXV1dXVtF5e85XV1dXV1jPeZgBB21tbGxtbf75mJj++W1tbGxtbQEHBGbXJSOAcnN+JCPVFhfqwsPpFbdXV1fPennPV1ZWVVdXz3l6z1dYVppubW3++pqY/vttbW5ubW0BBZiaAQZtbW4AAwCeAXUD6QXwAAMADgApAAATIRUhASIGFRQWMzI2PQElESM1DgEjIiY1NDY7ATU0JiMiBgc1PgEzMhawAy380wHThWhCOllyAQz1N4xekaTS4olZVVemT1ypS+DYAj3IAsQ0PjM6clcWVP5Af0xIhnSNhBQ4OyMjtBwcrwAAAgCeAIkEagQnAAYADQAAARUNARUBNQEVDQEVATUCi/7bASX+EwPM/twBJP4TBCfy3d3yAXG6AXPy3d3yAXG6AAEA2QEfBdsDjQAFAAATIREjESHZBQLr++kDjf2SAYEAAQBvAbwC4wLfAAMAABMhESFvAnT9jALf/t0AAAQBGwAABuUFzQAXACAANABMAAABIgYHDgEVFBYXHgEzMjY3PgE1NCYnLgEDIxUzMjY1NCYnMhYVFAYHHgEfASMnLgErAREjEQEyBBcWEhUUAgcGBCMiJCcmAjU0Ejc2JAQAedBXV1dXV1bReXvOV1dXV1dYz7IjI05PTSuwrmlgKUcdb+VrJjodDNUBMZgBB21tbGxtbf75mJj++W1tbGxtbQEHBTNXV1fPennPV1ZWVVdXz3l6z1dYVv7ZzzU0NDKKd3lWcBEWUDrd1U5B/pwDRAE3bm1t/vqamP77bW1ubm1tAQWYmgEGbW1uAAABAMUFWAM7BhQAAwAAEyEVIcUCdv2KBhS8AAIAsgNkA0wF/gALAB0AAAEiBhUUFjMyNjU0JicyFhceARUUBgcOASMiJjU0NgIASGRjSUhkZUdCejAvMTEtMHxEjb/BBVxkSEhiY0dIZKIzLzB4REN5LTAzv42NwQACANkAAAXbBQQACwAPAAABESEVIREjESE1IREBIRUhA9ECCv327v32Agr99gUC+v4FBP6e7P6eAWLsAWL76u4AAQBtApwDDgXwABgAAAEhFSE1AT4BNTQmIyIGBzU+ATMyFhUUBgcBnAFy/V8BOT00STs+jlRXo0uetEdlA0SomQEKNVAoMj4tL7obG4FvSHlWAAEAWgKNAxIF8AAoAAABHgEVFAYjIiYnNR4BMzI2NTQmKwE1MzI2NTQmIyIGBzU+ATMyFhUUBgJQXGbGyVGUREKAPF9oa3JKVGJaTlA0e0ZBl1ensVoEYBJuUYGBFxauJCVAO0A9iS8zLS0aG6YREnBpRWAAAQFtBO4DogZmAAMAAAEhASMChwEb/o/EBmb+iAAAAQCu/lQFogRgACAAABMRIREUFjMyNjURIREUFjMyNjcVDgEjIiYnDgEjIiYnEa4BaWRmZ2QBaCEnEiETNV0tWXEjL4dZSmge/lQGDP11dHFxdAKL/RNHOAoM+hcWS1NPTy8w/hIAAQCB/zsEZAXVAA0AAAEhESMRIxEjES4BNTQkAlwCCL69vszeAQQF1flmBgf5+QNOGduyvugAAQDRAgYCOQOJAAMAABMhESHRAWj+mAOJ/n0AAAEBBv5vAssAAAATAAAhHgEVFAYjIiYvAR4BMzI2NTQmJwJaOjd7fzBmNAEyUyE6QSstPmovX1sNDZgQDy4oGlI8AAEAewKcAw4F3wAKAAATMxEHNTczETMVIY3P4eXizP1/AzkCCTSgMf1anQAAAwB1AXUEDgXwAAsADwAbAAABMhYVFAYjIiY1NDYDIRUhASIGFRQWMzI2NTQmAkLV9/bW1vf3xgM3/MkBnFRbW1RTW1sF8N6+vtzcvr7e/E3IA9F+dHR8fHR0fgACAMEAiQSNBCcABgANAAAJARUBNS0CARUBNS0BAqAB7f4TASX+2/4hAev+FQEk/twEJ/6Nuv6P8t3d8v6Nuv6P8t3d//8AZP/jB6gF8BAnA3EEev1kECcDcAOWAAAQBgB56QD//wBk/+MH5QXwECcDcAOWAAAQJwByBNf9ZBAGAHnpAP//AGj/4weoBfAQJwNxBHr9ZBAnA3ADlgAAEAYAcw4AAAIAjf5uBB8EYAAdACEAAAEhFRQGDwEOARUUFjMyNjcRDgEjIiQ1NDY/AT4BNSUhESEB5wFpQW1AODRgVlG9ZXfLXPT/AE5eQEQqAWn+lwFpAmYxUX5kOjNcL0ZQREL+xioox75jm1g6PUwtwwFkAP//AAoAAAYnB2sSJgAiAAAQBwN/BQABdf//AAoAAAYnB2sSJgAiAAAQBwN9BQABdf//AAoAAAYnB2sSJgAiAAAQBwOABRgBdf//AAoAAAYnB3MSJgAiAAAQBwN+BRgBe///AAoAAAYnB2sSJgAiAAAQBwN8BRIBdQADAAoAAAYnB20AEgAeACEAAAkBIQMhAyEBLgE1NDYzMhYVFAYlFBYzMjY1NCYjIgYDIQMECAIf/n1e/aZf/n0CHxcWp3Z0qBb+d002Nk1ONTZNSgGZzAW4+kgBEP7wBbgiSyt1qKh1L0x7Nk1NNjZNTfufAlIAAgAAAAAIGQXVAAMAEwAACQEhEQEhESERIREhESERIREhAyEDe/8AAXn+fQWR/XMCZv2aAqT72/4Sk/6NBNX9ngJiAQD+3f7q/t3+qv7dAV7+ogD//wBm/m8FXAXwEiYAJAAAEAcAeAFzAAD//wC8AAAE4QdrEiYAJgAAEAcDfwS0AXX//wC8AAAE4QdrEiYAJgAAEAcDfQS0AXX//wC8AAAE4QdrEiYAJgAAEAcDgAS0AXX//wC8AAAE4QdrEiYAJgAAEAcDfAS0AXX//wAWAAACPQdrEiYAKgAAEAcDfwNkAXX//wC8AAACsgdrEiYAKgAAEAcDfQNkAXX//wADAAAC9QdrEiYAKgAAEAcDgAN8AXX//wBBAAACtwdrEiYAKgAAEAcDfAN8AXUAAgAhAAAGTAXVAAwAHwAAAREzESMRMzI2NTQmIwEhIAQXFhIVFAIHBgQpAREjETMCUOvriez5+O399gGVAVUBTHhoZ2doef6w/rD+a66uBLL+v/78/rbq397oASNhdGX++Kep/vdldGECbQEEAP//ALwAAAX2B20SJgAvAAAQBwN+BTUBdf//AGb/4wZmB2sSJgAwAAAQBwN/BU4Bdf//AGb/4wZmB2sSJgAwAAAQBwN9BU4Bdf//AGb/4wZmB2sSJgAwAAAQBwOABU4Bdf//AGb/4wZmB20SJgAwAAAQBwN+BWcBdf//AGb/4wZmB2sSJgAwAAAQBwN8BWYBdQABAQAAKQW0BNsACwAACQIHCQEnCQE3CQEFtP5OAbKo/k7+TqgBsv5OqAGyAbIEM/5O/lCoAbD+UKgBsAGyqP5OAbIAAAMALf+2BpYGHwAJABMAKwAAAR4BMzISNTQmLwEuASMiAhUUFhcBLgE1EAAhMhYXNxcHHgEVEAAhIiYnBycCXDSDU7HCDxBNM4JSsMIODv7qSkoBmQFnmvhmx3HJTUz+aP6Ymf9mynEBcz47AQTrRHUxkzo5/vzsQHEu/upk+pcBawGcS03Hc8dj/5r+lv5kT0/Lcf//ALz/4wXDB2sSJgA2AAAQBwN/BScBdf//ALz/4wXDB2sSJgA2AAAQBwN9BScBdf//ALz/4wXDB2sSJgA2AAAQBwOABUABdf//ALz/4wXDB2sSJgA2AAAQBwN8BUABdf///+wAAAXfB2sSJgA6AAAQBwN9BM0BdQACALwAAAWJBdUADAAVAAABESERIREzIAQVFAQhAxEzMjY1NCYjAj3+fwGB/gEdATH+z/7j/tVwenpwAQL+/gXV/vz96+r9Arr+XW1jZW4AAAEArP/jBWgGFAAwAAATNCQhIAQdAQ4BFRQWHwEeARUUBiMiJic1HgEzMjY1NCYvAS4BNTQ2Ny4BIyIGFREhrAEOAREBBgEMl5AxXUV0a+XnQYpKOHM2SFg3YkZYVIuRAWBbZWb+mgRa3tzg2kcKTkolOTQlQKl1vbwZGPQbHEg5L0Q3JzGHWnSeMlVZbm37tAD//wBY/+MExQZmEiYAQgAAEAcAQQC6AAD//wBY/+MExQZmEiYAQgAAEAcAdAC6AAD//wBY/+MExQZmEiYAQgAAEAcBxgC6AAD//wBY/+MExQY5EiYAQgAAEAcBzgC6AAD//wBY/+MExQYxEiYAQgAAEAcAaAC6AAD//wBY/+MExQcbEiYAQgAAEAcBzAC6AAAAAwBY/+MIAAR7AAYAEQA+AAABNCYjIgYHBSIGFRQWMzI2PQEBPgEzMhYXPgEzIAARFSEeATMyNjcRDgEjIiQnDgEjIiY1NCQhMzU0JiMiBgcGj3dgZ4AQ/eFwcVtRZYr9XnffYZbZR03MegEJAT38ug6bjXHtfX//frP+90hl34vC4gEPASLTho5zxlUCqmZ9dW6yTEpETZFtKQJKHB1NT01P/sL+9mZ+fkNE/uwwMWtka2TFqMW4HFVPLi4A//8AWP5vBDUEexImAEQAABAHAHgAuAAA//8AWP/jBQoGZhImAEYAABAHAEEA2QAA//8AWP/jBQoGZhImAEYAABAHAHQA2QAA//8AWP/jBQoGZhImAEYAABAHAcYA2QAA//8AWP/jBQoGMRImAEYAABAHAGgA2QAA////1QAAAhIGZhImAPEAABAHAEH/dwAA//8ArAAAAxkGZhImAPEAABAHAHT/dwAA////5QAAAtcGZhImAPEAABAHAcb/XgAA//8AIwAAApkGMRImAPEAABAHAGj/XgAAAAIAWP/jBScGFAAOACgAAAEuASMiBhUUFjMyNjU0JhMWEhUQACEgABE0ACEyFhcnBSclJyEXJRcFA5g3bDR1f4JydXwNo3Vq/rv+3/7e/rkBLQEILk4kvv6LJQEzvAFgbwF4I/7FAucbG4V5lKiroS1cAZSI/v+U/uz+yAE4ARTnAQkNDtt3gWHKdHKBYP//AKwAAAUSBjkSJgBPAAAQBwHOAPIAAP//AFj/4wUnBmYSJgBQAAAQBwBBANcAAP//AFj/4wUnBmYSJgBQAAAQBwB0ANcAAP//AFj/4wUnBmYSJgBQAAAQBwHGAL8AAP//AFj/4wUnBjkSJgBQAAAQBwHOAL4AAP//AFj/4wUnBjESJgBQAAAQBwBoAL4AAAADANkAVgXbBK4AAwAHAAsAAAEhESERIREhBSEVIQLBATP+zQEz/s3+GAUC+v4Bi/7LBFj+y4HsAAMATv+iBSkEwQAJABMAKwAAAS4BIyIGFRQWHwEeATMyNjU0JicBLgE1EAAhMhYXNxcHHgEVEAAhIiYnBycDWB1LL3d9BwdIH08wdXwHB/07Q0QBRwEiarNLk22NRkX+u/7fbLZNlHADRBwbq6EpQRuLHh6roStDHf3kTsh7ARQBOCwsnmWVUMp+/uz+yC0tm17//wCg/+MFBgZmEiYAVgAAEAcAQQDyAAD//wCg/+MFBgZmEiYAVgAAEAcAdADyAAD//wCg/+MFBgZmEiYAVgAAEAcBxgDUAAD//wCg/+MFBgYxEiYAVgAAEAcAaADUAAD//wAZ/kYFEgZmEiYAWgAAEAcAdACcAAAAAgCs/lYFXgYUABAAHAAAJREhESERPgEzMgAREAAjIiYTIgYVFBYzMjY1NCYCEv6aAWZKtHXPAQr+9s91tKRze3tzc3l5ov20B779qGJd/rf+/f79/rddAzepn5+pqKCgqP//ABn+RgUSBjESJgBaAAAQBwBoAJwAAP//AAoAAAYnB08QJwBvARgBOxIGACIAAP//AFj/4wTFBhoQJwBvAIkABhIGAEIAAP//AAoAAAYnB3oQJwHKARUBNBIGACIAAP//AFj/4wTFBj0QJwHKANr/9xIGAEIAAP//AAr+bwYnBdUQJwHNAt8AABIGACIAAP//AFj+bwTFBHsQJwHNAZwAABIGAEIAAP//AGb/4wVcB2sSJgAkAAAQBwN9BWYBdf//AFj/4wR1BmYSJgBEAAAQBwB0ANMAAP//AGb/4wVcB2sQJwOABY8BdRIGACQAAP//AFj/4wRWBmYQJwHGAN0AABIGAEQAAP//AGb/4wVcB2sQJwODBY8BdRIGACQAAP//AFj/4wQ1BhQQJwHYBN8AABIGAEQAAP//AGb/4wVcB2sSJgAkAAAQBwOBBWYBdf//AFj/4wRMBmYSJgBEAAAQBwHHANMAAP//ALwAAAY5B2sSJgAlAAAQBwOBBQsBdf//AFz/4wb4BhQQJgBFAAAQBwN7CCD/rP//ACEAAAZMBdUQBgCQAAAAAgBc/+MFqAYUABgAJAAAAREhNSE1IRUzFSMRITUOASMiABEQADMyFgMyNjU0JiMiBhUUFgOm/roBRgFompr+mEqydc/+9gEKz3SzonN5eXNyeXkDvAEZzXJyzfsromNcAUkBAwEDAUld/MmooKCoqKCgqP//ALwAAAThB08QJwBvAMQBOxIGACYAAP//AFj/4wUKBhsQJwBvAK0ABxIGAEYAAP//ALwAAAThB2sQJwOCBLQBdRIGACYAAP//AFj/4wUKBkYQJwHKANkAABIGAEYAAP//ALwAAAThB2sQJwODBLQBdRIGACYAAP//AFj/4wUKBhQQJwHYBNsAABIGAEYAAP//ALz+bwTiBdUQJwHNAeAAABIGACYAAP//AFj+bwUKBHsQJwHNAZgAABIGAEYAAP//ALwAAAThB2sSJgAmAAAQBwOBBMkBdf//AFj/4wUKBmYSJgBGAAAQBwHHANMAAP//AGb/4wX6B2sQJwOABaQBdRIGACgAAP//AFz+RgUOBmYQJwHGALoAABIGAEgAAP//AGb/4wX6B2sSJgAoAAAQBwOCBTEBdf//AFz+RgUOBkYSJgBIAAAQBwHKAN0AAP//AGb/4wX6B2sQJwODBaQBdRIGACgAAP//AFz+RgUOBhQQJwHYBLwAABIGAEgAAP//AGb+NgX6BfAQJwH3BV8AHxIGACgAAP//AFz+RgUOBh8QJwHjBEoBnRIGAEgAAP//ALwAAAX2B2sQJwOABVkBdRIGACkAAP///+0AAAUSB2sQJwOAA2YBdRIGAEkAAAACALwAAAcOBdUAEwAXAAABIRUhNSEVMxUjESERIREhESM1MwUVITUBSAGBAjgBgYyM/n/9yP5/jIwBgQI4BdW7u7vC+6gCef2HBFjCwry8AAEApgAABawGFAAfAAABESE1ETQmJy4BIyIGFREhESM1MzUhFSEVIRE+ATMyFgWs/pgNEBVILnCA/pqgoAFmAWv+lVG2bsLJAqr9Vm8BmZNuGiMnrZn92QTnwmtrwv7VYl3uAP//ACAAAALYB20QJwN+A3wBdRIGACoAAP//AAMAAAK7BjkQJwHO/18AABIGAPEAAP//AEEAAAK3B08QJwBv/3wBOxIGACoAAP//ACQAAAKaBhsQJwBv/18ABxIGAPEAAP//ACwAAALMB2sQJwOCA3wBdRIGACoAAP//AA8AAAKvBkYQJwHK/18AABIGAPEAAP//ALz+bwLtBdUQJgHN6wASBgAqAAD//wCs/m8CwgYUECYBzcAAEgYASgAA//8AvAAAAj0HaxImACoAABAHA4MDgAF1AAEArAAAAhIEYAADAAATIREhrAFm/poEYPugAP//ALz+ZgU2BdUQJwArAvkAABAGACoAAP//AKz+RgTQBhQQJwBLAr4AABAGAEoAAP///43+ZgL1B2sQJwOAA3wBdRIGACsAAP///7z+RgLYBmYQJwHG/18AABIGAcEAAP//ALz+UwZxBdUQJwH3BWYAPBIGACwAAP//AKz+UwV5BhQQJwH3BOIAPBIGAEwAAAABAKwAAAV5BGAACgAAEyERASEJASEBESGsAWYBnAGg/d0CTv5O/kv+mgRg/mUBm/3+/aIB0/4t//8AvAAABOEHbBAnA30DvwF2EgYALQAA//8ArAAAAtsHbBAnA30DjQF2EgYATQAA//8AvP5TBOEF1RAnAfcEngA8EgYALQAA//8Akf5TAi8GFBAnAfcDLwA8EgYATQAA//8AvAAABOEF1RAnA3sGBv9vEgYALQAA//8ArAAAA9YGFBAnA3sE/v+tEAYATQAA//8AvAAABOEF1RAnAHcCggC6EgYALQAA//8ArAAAA98GFBAnAHcBpgC2EAYATQAAAAH/pAAABOwF1QANAAATIRE3FwERIREhEQcnJccBgf6P/nMCpPvblI8BIwXV/mC5wf7w/gb+3QIMar7FAAH/2wAAAx8GFAALAAATIRE3FwcRIREHJzfHAWiBb/D+mH1v7AYU/gtYmqT8xwKBVpqjAP//ALwAAAX2B2wQJwN9BSsBdhIGAC8AAP//AKwAAAUSBm0QJgB0fQcSBgBPAAD//wC8/lMF9gXVECcB9wUpADwSBgAvAAD//wCs/lMFEgR7ECcB9wSvADwSBgBPAAD//wC8AAAF9gdrEiYALwAAEAcDgQVxAXX//wCsAAAFEgZmEiYATwAAEAcBxwCpAAD//wBpAAAHIQXVECcATwIPAAAQBgHE6AAAAQCs/mYF2AXwAB0AACUQBwYhIxEzMjY1ERAnJiMiBhURIREhFT4BMzISEQXYhJf+zU48eH8xQpGdsv6QAXRv6JHj7ZH+13iKASOKfgIiATZFXObK/SYF1eOHd/7E/tMAAQCs/kYFEgR7ACQAAAERFAcGIyE1MzI2NRE0JyYnJicmIyIHBhURIREhFTY3NjMyFxYFEm5szf7npmZMBgcQFSQkLnBAQP6aAWZRW1tuwmVkAqr9at95dutchwH2kTc3GiMUE1dWmf3ZBGCkYi4vd3f//wBm/+MGZgdPECcAbwFmATsSBgAwAAD//wBY/+MFJwYbECcAbwDBAAcSBgBQAAD//wBm/+MGZgdrECcDggVgAXUSBgAwAAD//wBY/+MFJwZMECcBygC/AAYSBgBQAAD//wBm/+MGZgdrECcDhAVOAXUSBgAwAAD//wBY/+MFJwZmECcBzwDXAAASBgBQAAAAAgBm//4IwQXXAAgAHwAAASMgBBUUBCEzAyERIREhESERIREhIgYjIAAREAAhMhYEnGn+3/7iAR8BIGlaBGj9cwJm/ZoCpPuBDS8M/kb+JgHaAboLMASy4uTl5ASy/t3+6v7d/qr+3QIBhQFpAWgBgwIAAwBY/+MIXgR7AAYAJwAzAAABNCYjIgYHBRUhHgEzMjY3EQYEIyImJw4BIyAAERAAITIWFz4BMyAAJSIGFRQWMzI2NTQmBu53YGiCEANB/LsNnIxx7X1+/wB+pdZIUtWC/t7+uQFHASKGzlFSx4cBFgFC+mN3fX13dXx8AqpmfXVud2Z+fkNE/uwwMVFXVFQBOAEUARQBOFJWV1H+xjqroaGrq6GhqwD//wC8AAAGAAdsECcDfQS5AXYSBgAzAAD//wCsAAAEHwZtECYAdH0HEgYAUwAA//8AvP5TBgAF1RAnAfcFLgA8EgYAMwAA//8Akf5TA+wEexAnAfcDLwA8EgYAUwAA//8AvAAABgAHaxImADMAABAHA4EEyQF1//8ArAAAA+wGZhImAFMAABAGAcdVAP//AJP/4wUtB2wQJwN9BLkBdhIGADQAAP//AGr/4wRiBm0QJgB0fQcSBgBUAAD//wCT/+MFLQdrECcDgATBAXUSBgA0AAD//wBq/+MEYgZmECYBxloAEgYAVAAA//8Ak/5vBS0F8BImADQAABAHAHgA3QAA//8Aav5vBGIEexImAFQAABAGAHhiAP//AJP/4wUtB2sSJgA0AAAQBwOBBMkBdf//AGr/4wRiBmYQJwHdBFwAABIGAFQAAP//AAr+bwVqBdUQJwB4AL0AABIGADUAAP//ABv+bwOkBZ4QJgB4AAASBgBVAAD//wAKAAAFagdxEiYANQAAEAcDgQS3AXv//wAbAAAEDwaDEiYAVQAAEAcDewU3AB0AAQAKAAAFagXVAA8AABMhESERMxEjESERIxEzESEKBWD+Eff3/n/39/4QBdX+3f5L/vz+BwH5AQQBtQAAAQAbAAADpAWeAB0AAAERIREhFSERIRUUFxY7AREhIicmPQEjETM1IxEzEQIzAXH+jwFx/o8fH1y4/s3UWFmysrKyBZ7+wv8Ajv8ATU4bHP8AWFnUTQEAjgEAAT4A//8AvP/jBcMHbRAnA34FPwF1EgYANgAA//8AoP/jBQYGORAnAc4A8gAAEgYAVgAA//8AvP/jBcMHTxAnAG8BQAE7EgYANgAA//8AoP/jBQYGGhAnAG8A0wAGEgYAVgAA//8AvP/jBcMHaxAnA4IFQAF1EgYANgAA//8AoP/jBQYGRhAnAcoA8gAAEgYAVgAA//8AvP/jBcMHbhImADYAABAHAcwBRABT//8AoP/jBQYHDRImAFYAABAHAcwA3P/y//8AvP/jBcMHaxAnA4QFJwF1EgYANgAA//8AoP/jBQYGZhAnAc8A8gAAEgYAVgAA//8AvP5vBcMF1RImADYAABAHAc0BNAAA//8AoP5vBboEYBImAFYAABAHAc0CuAAA//8APQAACJMHchAnA4AGaAF8EgYAOAAA//8ASAAABx0GZhAnAcYBsgAAEgYAWAAA////7AAABd8HchAnA4AE5QF8EgYAOgAA//8AGf5GBRIGZhAnAcYAlQAAEgYAWgAA////7AAABd8HaxImADoAABAHA3wE5QF1//8AXAAABXEHbBAnA30EuQF2EgYAOwAA//8AXAAABEYGbRAmAHR9BxIGAFsAAP//AFwAAAVxB28QJwODBNIBeRIGADsAAP//AFwAAARGBhQQJwHYBFYAABIGAFsAAP//AFwAAAVxB2sSJgA7AAAQBwOBBM8Bdf//AFwAAARGBmYSJgBbAAAQBgHHVAAAAQAnAAADjQYUABAAACkBESMRMzU0NjMhFSMiBwYVAj/+mrKyzNYBEsZMHh4DYAEATrev6xsdQwACABL/4wVeBhQACwAkAAAlMjY1NCYjIgYVFBYDPgEzMgAREAAjIiYnFSERIzUzNSEVIRUhAwBzeXlzc3t7e0q0dc8BCv72z3W0Sv6ampoBZgFI/rjnqKCgqKmfn6kC1WJd/rf+/f79/rddYqIE1c1ycs0AAAP/dAAABe0F1QAIABEALAAAATI2NTQmKwEREzI2NTQmKwERAR4BFRQEKQERIyIHBh0BITU0NzYzISAEFRQGA3ZbXl5b1eJ0dXR14gJIfIj+3P7W/YFPKiAT/wBjXusCQgE3ARdmA5NQTk1R/sT9c2JjYWH+eQIZJMKN2NQEzxwRPC9Nq1VRvM9tmQD//wC8AAAFiQXVEAYCMgAAAAIArP/jBV4GFAALAB4AACUyNjU0JiMiBhUUFgM+ATMyABEQACMiJicVIREhESEDAHN5eXNze3t7SrR1zwEK/vbPdbRK/poEBf1h56igoKipn5+pAtViXf63/v3+/f63XWKiBhT+3QAAAgBRAAAF2gXVAAoAGgAAATI3NjU0JyYrARETIREwJzABETMgFxYVFAcGA3B5Njo6NXri/v2BvAI9/gEboZKSoQEGLTFdWzAt/o3++gOctAGF/cd1avDuanUAAgA0/+MFkgYUABUAIQAAATY3NjMyFxYQBwYjIicmJxUhETAnARIyNzYQJyYiBwYQFwJGSlpadc+FhYWFz3VaWkr+mqwCEnvmPTw8PeY9Pj4DvGIuL6Wk/fqkpS8uYqIDnLQBxPrTVFQBQFRUVVT+wlQAAQBm/+MFXAXwABkAABM+ATMgABEQACEiJicRHgEzMhI1NAIjIgYHZmrmfQF1AbT+TP6LfeZqa9BzzuzsznPQawWBNzj+X/6a/pv+Xzg3ATVJRAEI5+gBCERJAAABAGb/4waLB2QAIgAAJQ4BIyAAERAAITIXNjc2ITMRIyIGHQEuASMiAhUUEjMyNjcFXGrmff6L/kwBtAF1MC8iYpgBM048eHtr0HPO7OzOc9BrUjc4AaEBZQFmAaEElVmK/t2Ggu1JRP746Of++ERJAAABAFj/4wUlBcsAIAAAARUuASMiBhUUFjMyNjcRDgEjIAAREAAhNjc2OwEVIyIGBDVJk0+Wp6eWVJdAVK1X/tH+qgE/AUAXTWzNsT5mTAP95DIwr52drzIx/tsfHwE3ARUBFQE3hlR261z//wAhAAAGTAXVEAYAkAAAAAL/dAAABp0F1QAIACMAAAERMzI2NTQmIwEhIAQXFhIVFAIHBgQpAREjIgcGHQEhNTQ3NgKhiuz5+O399QGWAVQBTXdpZmZpeP6w/rD+ak8qIBP/AGNeBLL8cerf3ugBI2F0Zf74p6n+92V0YQTPHBE8L02rVVEAAAIAkAAABVsF1QAMABUAACEgJBE0JCEzESERIREBFBY7AREjIgYC2/7w/sUBPgEN/v0WBGv8tH1s4uJrfs8BA/7MARYBI/orAcFoUwFzUgAAAgBc/+MFDgYUABIAHgAAAREhESE1DgEjIgAREAAzMhYXEQMyNjU0JiMiBhUUFgEJBAX+mEqydc/+9gEKz3SzSuxzeXlzcnl5BPEBI/nsomNcAUkBAwEDAUldYgE1+/aooKCoqKCgqAACAFj+OgUoBHsAGgApAAAXFiEyNTQnJicmERAAISAAERQHBgcWFRAhICcBNjc2NTQmIyIGFRQWFxb8egFAqunpjKoBSAEfAR8BSqQ0QJT98P74kAIYNipChHFxhI5iLpJGYl0jI3CHAQ8BDwE5/sf+7dChMiBPn/68RgJuFjhXnZ2ws5aVlwsFAAABALwAAAThBdUACwAAAREhESERIREhESERBOH72wKk/ZkCZ/1yBdX6KwEjAVYBIwEWASMAAgBo/+MGZgXwABUAHgAAATQnJiMiBgcRNiQzIAAREAAhICcmEQEhFhcWMzI3NgTVen3mfPd9eQERlQGCAbz+aP6Y/qXYygRg/TsYOWGwsWE6Az2dfoFGRwE1Nzj+Yv6X/pb+ZM7AAcz+/nJNgoJNAAEAif/jBO4F8AAoAAABLgE1NCQhMhYXES4BIyIGFRQWOwEVIyIGFRQWMzI2NxEOASMgJDU0NgG9h4oBIQEjbOByXr5dfoqOkaKao6ejmWfVbHHnc/66/qydAyUip4PAvyAg/uYpKl5WXVv4aWZjajc2/tclJefelcEAAf+N/mYEywXVABEAABMhESERIREhERAAISMRMzI2NbwED/1yAmf9mf7R/s1OPHh7BdX+3f7q/t3+GP7p/uwBI4aCAAAB/4v+VgONBhQAGwAAARUjIgYdASERIREUBiMhNTMyNjURIxEzNTQ2MwONxkw8ATL+ztTO/u7GTDyystTOBhTrOENO/wD8XLyq6zhDA6QBAE68qgABAGb/4wbyB2QAJgAAJQYEIyAAERAAITIXNjc2ITMRIyIGHQEuASMiAhUUEjMyNjcRIxEhBfqQ/sql/ov+TAG8AYJaVSJllwEzTjx4e333fOb58N08ZynrAlhvRkYBoQFlAWkBngqZW4r+3YaC7UdG/v/v7f7+DxABIgECAAACAAX+UAZYBdgADQAjAAAlDgIVFBYzMjY1NC4BASEJASEBHgMVFAYjIiY1ND4CNwMsIDclSjIySiU3/LkBiAGbAagBiP2YMmBLL9bu/9ksV0s6sDdZXiYvNTUvJl5ZBVz9XwKk/BxQqJScRKKWjKRJn6t9WAAAAQCsAAAIAAYUADIAAAE1NCYnLgEjIgYVESERIRE+ATMyFh0BFBcWOwEyNzY1NCcmJzUyFxYXFhUUBwYrASInJgOqDRAVSC5wgP6aAWZRtm7CyRoQNxV2Uks5KlTTdlJGO5ma84nMbW4BzjqTbhojJ62Z/dkGFP2oYl3u49yUNB1hWI5sclRItl1Bf2ye/p2edngAAAEAvAAAA2wF1QALAAATIREUFjsBESMgABG8AYF7eDxO/s3+0QXV/FaChv7dARQBFwAAAQAKAAADEwXVAAsAABMhETMRIxEhESMRM8kBgcnJ/n+/vwXV/Zz+/P2TAm0BBAAAAQC8AAAGcQXwABgAAAkCIQERIREhEQE2MzIXFh0BIzU0JyYjIgTM/owDGf4e/a7+fwGBAeReg4dbXPARGxkpBIT+jvzuAkz9tAXV/d8B311dXoLYcR4SHgAAAQCsAAAFeQYUABMAAAkBIQkBIQERIRE0NzYzIRUjIgYVAhIBnAGg/d0CTv5O/kv+mm5szQEZpmRQAsUBm/3+/aIB0/4tBEbfeXbrXIcAAQAKAAAC2AYUAAsAABMhETMRIxEhESMRM8EBZrGx/pq3twYU/V3+/P2TAm0BBAAAAf/qAAAEfwYUAA8AADMBJwUnJSchFyUXBQEhCwE9AV1N/sIlATVLAWYmAUgj/sQB8P6awLYD/NFlgWHKZWOBYfrQAgL9/gAAAQCq/+UHtAXVAC0AACUGBwYjIicmNREhEQYHFBUUFxYzMjc2NxEhERQXFjMyNzY1ESERITUGBwYjIiYDpEReXXC2cGUBaAEBIyNOZjg3AgFoICBSaDc4AWj+mEJWVWd0srpoNjd3a+8EH/xDDQ4OGnc2NVRUnwOb/EO6NjVVVZwDnPorpF8wMHAAAf+N/mYF9gXVABEAABMhAREhESEBERAAISMRMzI2NbwBrgIfAW3+Uv3h/tH+zTo8eHsF1fwABAD6KwQA/JH+6f7sASOGggD//wCs/lYFEgR7EAYCMQAAAAMAZv/jBmYF8AANABYAHwAAASAAERAAISAnJhEQNzYBIgcGByEmJyYBFhcWMzI3NjcDZgFoAZj+aP6Y/pnNzMzNAWixYTkYAsUYOWH94A9PYbGwYU8PBfD+ZP6V/pb+ZM7OAWoBa87O/umCTXJyTYL9vbBqgoJqsAD//wBs/+MG1AYXECcB7AapATYQBgAwBgD//wBf/+MFqgTgECcB7AV/AAAQBgBQBwAAAgBm/+MIDgXwABQAHwAAAREhETQmIxEGISAAERAAITIXISAAATI3ESYjIgIVFBIIDv5/e3jM/pj+mf5nAZkBZ4JuAVYBMwEv+1ixYWGxsMLCA6r8VgOqgob7/84BnAFqAWsBnBv+7Pw5TANSQf787Ov+/AACAFj+RgacBHsAFAAfAAABESERNCYjEQYhIAAREAAhMhchMhYBMjcRJiMiBhUUFgac/ppMZqL+3/7e/rkBRwEieGMBW83Y/CV1Pj51d319ApL7tARMh1z9CpwBOAEUARQBOBvt/XAtAjc0q6GhqwAAAv90AAAF7QXVABQAHQAAEyEgBBUUBCEjESERIyIGHQEjNTQ2AREzMjY1NCYj7wKwAR0BMf7P/uP+/n8iUDv/vAJx1XB6enAF1f3q6/39+gTPM0obTaqn/un+X21kZGwAAgCs/lYFXgYUABgAJAAAJREhETQ2MyEVIyIGHQE+ATMyABEQACMiJhMiBhUUFjMyNjU0JgIS/prM1gESxkw8SrR1zwEK/vbPdbSkc3t7c3N5eaL9tAZYt6/rN0TyYl3+t/79/v3+t10DN6mfn6mooKCoAAACALz+1QYUBdUACAAgAAABMjY1NCYrARkCIREhMBEwMyAEFRQGBx4BFxMhAy4BIwLfeWlpeaL+fwGBywEnAROPkE99QOX+Zso3cV4CPVpnZlj+gf72/s0F1f7+xtaUvi0Sf4H+LwGccFIAAQA1/+MEzwXwAC0AABM2NzYzIAQVFAcGDwEGBwYVFBYzMjc2NxEGBCMgJyY1NDY/ATY3NjU0JiMiBgeXi4KCewEOASBnaOCViC0uhn58hoWPj/7ijv7TkpPS+aR1LSyEimjqewWmJRMS8N+yaWkwIR4mJkZOVCYnTP67NTZ5ePe8zDIhGCIhPFBMODcAAAEAH//jBBcEewAsAAATPgEzMhYVFAYPAQYHBhUUFjMyNzY3EQYHBiMgJDU0NiU3Njc2NTQnJiMiBgdqgNpj/PTA7z9tJCVqaXRwcWt9d3Zv/vr++L4BEz9hJiUxMmZf1nMEPSAerLKloh4IDRcYMDk6Gho0/vAjEhG0s6ugIwkLFxcrNRoZMDAA//8AvAAABOEF1RAGAi8AAAAC/8D+RAR8BhQAHgAqAAABMDMyFxYVMDMwFSMRFBcWMzAzFSEiJyY1MBEjIBEQASYnJiMwIyIVFDMwARhxu35pq6geHkzG/u7WZmbR/skCAwkYJmYrXWoGFHhknNT74kQcG+tYV7cEHgEVATf+iEAdLkFKAAEAG/5GA6QFngAfAAABESERIREUFxY7AREGBwYrATUzMjc2NyYnJjURIxEzEQIzAXH+jx8fXLgFZ2zNsT5mJiMDrE1ZsrIFnv7C/wD+JU4bHP8A0nJ26y4rdwpNWdQB2wEAAT4AAAEAHgAABZwF1QARAAABIREhESERIyIHBh0BITU0NzYBtAPo/hH+fwOZMDH+72BgBdX+3ftOBLImJmkxsbVSUQABABsAAAOkBhQAGwAAARUhESERFBY7AREhIiY1ESMRMzU0NjMhFSMiBgIzAXH+jz5cuP7N1LGysszWARLGTDwErk7/AP4lTjf/ALHUAdsBAE63r+s3AAEACv5mBWoF1QAPAAATIREhERQWOwERIyAAGQEhCgVg/hF7eDxO/s3+0f4QBdX+3fvfgob+3QEUARcEIQD//wC7/+MGqgYXECcB7AZ/ATYQBgA2/wD//wCa/+MF3QTgECcB7AWyAAAQBgBW+gAAAQA3/+MGlQXTAB8AAAUgABE0EjchESERDgEVFBIzMhI1NCYnESERIRYSFRAAA2b+mf5nbpb+zQKtcX/CsLDCf3ECrf7Nlm7+Zx0BnAE2lgEEYQEj/shJ+5nA/vwBBMCZ+0kBOP7dYf78lv7K/mQAAAEAvAAABi0F1QAgAAAhMCMgJyYZASERFBcWOwEyNzY1NCcmJzA1IRYTFhUUBwYDbE7+zZeYAYE9Png8smZ1QnOoAQ6+iD3M3IqKARcDqvxWgkNDdYaFy16iX5GJ/u97tP3E1AAB/+wAAAZeBfAAFgAACQERIREBIQETNjMyFxYdASM1NCcmIyIEwv7k/n/9xwGlAVTbi9WHW1zwERsZOAQl/lD9iwJ1A2D97AFW2V1egthFHhIdAAABABn+RgY6BHsAIgAAASM1NC4BIgcGBwYHAQYHBisBNTMyNzY/AQEhARM2ITIeARUGOvMbLzYXGQwFB/68SF1fm89wWyooGAr+DQFmAS2+SwEPZaxlAoY8ITkhERIbDw/8tbxKSusdHEwfBIv9CAI032SsZgAAAQBcAAAFcQXVABEAABMhFQEzESEBIREhNQEjESEBIXME5/7Hwv5n/u8DOPrrAUGzAYoBCfz2BdXp/oX+/P62/t3pAYQBBAFBAAABAFwAAARGBGAAEQAAEyEVBzMVIQchESE1NyM1ITchdQPRtXz+sMUCTvwWy3UBSa/9ywRg+rzdzf8A+tPdtgAAAQCU/70F0gXVACIAACUyNzY1NCcmKwE1ASERIRUBFhcWFxYVFAcGISInJicRFhcWAxCeUlFTVKO7ATH9FwTG/n+FUn5WTqqq/pWbm5uYnJuawzU1Y2Y0NfUBXgEj+v5OCxUhcGeP3nRzHh89ASJKJiYAAQBU/70FkgXVACIAACUyNzY3EQYHBiMgJyY1NDc2NzY3ATUhESEBFSMiBwYVFBcWAxaVmpucmJubm/6VqqpOVn5Shf5/BMb9FwExu6NUU1FSwyYmSv7ePR8ec3Tej2dwIRULAbL6/t3+ovU1NGZjNTUAAQBM/kgEsQRgACIAAAEVIyIHBhUUFxYzMjc2NxEGBwYjICcmNTQ3Njc2NwE1IREhA9K7o1RTUVKZZ2prbHF0c3P+uqqqTlZ+VqL+XgPR/csB3/U0NWZjNTUcGzb+1yUTEnRz3o9mcSEXCQGy+v8AAAEAdf5WBEYEYAA1AAABFhcWFRQHBgcwBwYHBhUUFxYzMjc2NzAVBgcGIyInJjU0NzYlMDc2NzY1NCcmIzAjASERIRUDD29OdFxZ5TxpISMzMmRua2tlf2dxavaAfltNARI8ZBskLzL4/AHs/csD0QIiETBIlIpDQRsHDBITKDAYGBYVK+IfDQ5LSpaNQzklCA0OEiYtFBUCAAEA+gAAAQCiAAAE3wXwACQAAAEhESERASMRITY3NjU0JyYjIgcGBxE2NzYzIBcWFRQHBgczESECTgKR+8MBKuICBCkYI0ZHdVpra3qCf396AQyUlT8LEBv+5AEb/uUBGwEHAQQsKz9EaUBAJyZMAUgrFxZ2dtN6aRMV/vwAAQBU/70F0gXVACMAABM1ESERIREzIBcWFxYVFAcGISAnJjUhFBcWMzI3NjU0JyYrAbwEJf1c2wD/qXFTTqqq/pX+g5iqAYFRUpmdUlFTVKPKAl/1AoH+3f6iPCh4c4PedHNzgt5jNTU1NWNmNDUAAAEATP5IBLEEYAAiAAA3NREhFSERMzIXFhcWFRQHBiEiJyYnERYXFjMyNzY1NCcmI6wDUf4VBvNtokhPqqr+unN0c3FsamtnmVFSVFOj6vUCgd3+XC9GaHOC3nN0EhMlASk2Gxw1NWNmNTQAAAEASv/iBDMFngAkAAABESM1MzUhFSEVIRUWFxYVFAcGIyInJicRFhcWMzI3Njc0JyYjARCdnQFmAQL+/rxmm4TR8bVRUUxOTk9Qs2M5ATlW2QMVATPClJTCQx9ekefXhdISESMBKisVFnJCYEdMcgACAKz+VgVeBHsADgAYAAAFESERIRU2NzYzMhcWFRAFADU0JyYjIgcwAhL+mgFmV1ZpwcxOW/y0Ado5OH5Yk4T+2gYKpW8lLHB/i/5czAFOpHFCQcsAAAEAvP5WAj0F1QADAAATIREhvAGB/n8F1fiBAP//ALz+VgSIBdUQJgGAAAAQBwGAAksAAAABAAr+VgRJBdUAEwAAASERIRUhFSEVIREhESE1ITUhNSEBaQGBAV/+oQFf/qH+f/6hAV/+oQFfBdX90Ovc7f1lApvt3Ov//wDKAAACMgXVEAYAAqsA//8AvAAADBUHaxAnAT0GpAAAEAYAJQAA//8AvAAACuoGZhAnAT4GpAAAEAYAJQAA//8AXP/jCgAGZhAnAT4FugAAEAYARQAA//8AvP5mB1YF1RAnACsFGQAAEAYALQAA//8AvP5GBysGFBAnAEsFGQAAEAYALQAA//8ArP5GBNAGFBAnAEsCvgAAEAYATQAA//8AvP5mCO8F1RAnACsGsgAAEAYALwAA//8AvP5GCMQGFBAnAEsGsgAAEAYALwAA//8ArP5GB8QGFBAnAEsFsgAAEAYATwAA//8ACgAABicHaxImACIAABAHA4EFAAF1//8AWP/jBMUGZhImAEIAABAHAccAswAA//8ABgAAAvgHaxImACoAABAHA4EDfwF1//8ABAAAAvYGZhImAPEAABAHAcf/fQAA//8AZv/jBmYHaxImADAAABAHA4EFTQF1//8AWP/jBScGZhImAFAAABAHAccA1gAA//8AvP/jBcMHaxImADYAABAHA4EFIwF1//8AoP/jBQYGZhAnAccA7wAAEgYAVgAA//8AvP/jBcMIUhImADYAABAGA4h+AP//AKD/4wUGB08SJgC8AAAQBwBvANQBO///ALz/4wXDCOoQJgCcAAAQBwN9BT4C9P//AKD/4wUGB1UQJgBWAAAQBwOLABj+4P//ALz/4wXDCOoQJgCcAAAQBwOBBT4C9P//AKD/4wUGB1YQJgBWAAAQBwOPABj+4P//ALz/4wXDCOoQJgCcAAAQBwN/BT4C9P//AKD/4wUGB1UQJgBWAAAQBwOMABj+4P//AFj/4wUKBHsSBgHCAAD//wAKAAAGJwhSEiYAIgAAEAYDiG4A//8AWP/jBMUHTxImAKQAABAHAG8AugE7//8ACgAABicIVRImACIAABAGA4pmA///AFj/4wTFB1AQJgHAAAAQBwBvAIkBPP//AAAAAAgZB08QJwBvAzoBOxIGAIYAAP//AFj/4wgABhEQJwBvAhb//RIGAKYAAAABAGb/4wZVBfAAKgAAAREGBCMgJyYREAAhMhcWFxEmJyYjIgcGFRQSMzI3Njc1IzUzNSMRIREzFQX6kP7Kpf6L2toBvAGClYmIeX18e3zmfXzw3TwzNCmVlesCWFsBhP7rRkbR0AFlAWkBnhwcN/7LRyMjgYDv7f7+CAcQa0ptAQL+kUoAAAIAXP5GBWUEeQAMADYAAAEiBhUUFxYzMjY1NCYTNj0BDgEjIicmNTQ3NjMyFhc1IREUBzMVIwYHBiEiJicRFhcWMzI3BTUCum98PDxzcHx8Xx1KsnXNhoaGhs11skoBaBJpiCpPq/68acRjXlpaW6JS/rUDd6SWmk9QpJWWpPxXQmFNYlyiofr7oKFcY6b8EVlLWV1CjyAhARc2GhtCAVkA//8AZv/jBfoHaxImACgAABAHA4EFjwF1//8AXP5GBQ4GZhAnAccA2gAAEgYASAAA//8AvAAABnEHaxImACwAABAHA4EFUwF1////9QAABXkHaxImAEwAABAHA4EDbgF1//8AZv5vBmYF8BAnAc0BSAAAEgYAMAAA//8AWP5vBScEexAnAc0AtgAAEgYAUAAA//8AZv5vBmYHTxAnAG8BZgE7EgYBqgAA//8AWP5vBScGGhAnAG8AwQAGEgYBqwAA//8AlP+9BdIHaxAnA4EEzwF1EgYBdwAA//8AWf5IBL4GWRAmAcMAABAGAcde8////7z+RgLgBmYQJgHBAAAQBwHH/2cAAP//ALwAAAwVBdUQJwA7BqQAABAGACUAAP//ALwAAArqBdUQJwBbBqQAABAGACUAAP//AFz/4woABhQQJwBbBboAABAGAEUAAP//AGb/4wX6B2wQJwN9BSIBdhIGACgAAP//AFz+RgUOBmYSJgBIAAAQBwB0AI4AAAABALz/4gl8BdUAHAAAAREhERQXFjMyNzY1ESEREAAhBCcmETUhESERIREEdQGBPD2Jijw9AYH+wv66/rygn/3I/n8BgQOcAjn8gblPUFBPuQIK/fb+w/7KAZybAT0j/YcF1f3HAAACALz+VgXmBfAADgAXAAAlESERIRU2NzYzMhcWFRAFADU0JyYjIgcCRv52AYpdYXDY4FZk/GACCT89i2Ghcf3lB3+5eCsxfI6W/jLhAXC0fElI4P//ALwAAAX2B2sQJwN/BcUBdRIGAC8AAP//AKwAAAUSBmYSJgBPAAAQBwBBAWMAAP//AAoAAAYnB3MQJwN9BtQBfRAGAIUAAP//AFj/4wWqB3MQJgClAAAQBwN9BlwBff//AAAAAAgZB2sQJwN9BtwBdRIGAIYAAP//AFj/4wgABmYSJgCmAAAQBwB0AYkAAP//AC3/tgaWB2sQJwN9BSgBdRIGAJgAAP//AE7/ogUpBmYSJgC4AAAQBgB0JQD//wBY/+MExQYUECcB2AS8AAASBgBCAAAAAf+8/kYCEgRgAAsAABMhERQGKwE1MzI2NawBZtjNsT5mTARg+7Th7etchwACAFj/4wUKBHsAFAAbAAATNSEuASMiBgcRPgEzIAAREAAhIAAlFBYzMjY3WANFDZyMce19f/5/ATABUf61/t7++P7DAXB3YGiCEAIrZn5+Q0QBFDAx/sv+6f7u/sYBPpNmfXVuAAABAFn+SAS+BGAAIgAACQEhESEVARYXFhcWFRQHBiEiJyYnERYXFjMyNzY1NCcmKwEBOAFy/csD0f5eolZ+Vk6qqv66c3N0cWxrameZUlFTVKO7Ad8BgQEA+v5OCRchcWaP3nN0EhMlASk2Gxw1NWNmNTQA//8AgQNYAjkF1RAGA0gAAAABAO4D2gILBhQADwAAEzI3NjQnJiM1MhcWFAcGI+43JiYnJjZ2VFNTVHYEdCcmbCYnmlNU7FRTAAEAhwTuA3kGZgAGAAABMwEjJwcjAYfyAQCyx8eyBmb+iOHhAAEAhwTuA3kGZgAGAAAJATMXNzMBAYf/ALLHx7L/AATuAXjj4/6IAP//AMUFWAM7BhQQBgBvAAD//wDF/ocDO/9DEAcAbwAA+S8AAQCwBR0DUAZGAA0AABMzHgEzMjY3Mw4BIyImsI8LY1NTYwuPBq6cnK4GRkZKSkaQmZkAAAEBdwU7AokGMQADAAABIRUhAXcBEv7uBjH2AAACAOME4QMdBxsACwAXAAABFBYzMjY1NCYjIgYHNDYzMhYVFAYjIiYBfU02N0xNNjdMmqd2dqendnanBf43TE02Nk1NNnanp3Z2p6cAAQFW/m8DAgAAABMAACEzDgEVFBYzMjY3FQ4BIyImNTQ2AcWNMiY7MSdNKDdeKXN7NkNJGicxDxCcCwtcVjVtAAEApAUbA1wGOQAeAAABJyYnJiMiBh0BIzQ2MzIWHwEeATMyNj0BMxQGIyImAgI3BAYvGSQmi2ddJEkpPRYlDyQoi2ddJEMFVCUCBB8+OwiIlBseKw8QQDkIiJQYAAACAMEE7gPVBmYAAwAHAAABMwMjATMBIwGD2fijAi3n/vCuBmb+iAF4/ogAAAEApP5vA1z/VAAkAAABJyYnJiMiBh0BIzQ3NjMyFxYfARYXFjMyNzY9ATMUBwYjIicmAgI3BAYvGSQmizQzXSQkJSk9FhMSDyQUFIs0M10kIiH+nR0CAxkyLwZsOzwLCxgiDAYHGRouBm07OwkKAP///FwE7v6RBmYQBwBB+/4AAP///WUE7v+aBmYQBwB0+/gAAP///IUE7v93BmYQBwHG+/4AAP///JwFG/9UBjkQBwHO+/gAAP///MMFWP85BhQQBwBv+/4AAP///AAFTQAABgsQBwNt/AAAAP///LoFHf9aBkYQBwHK/AoAAAAB/UsE8P6xBhQAAwAAASERIf1LAWb+mgYU/tz///zJBTv/PwYxEAcAaPwEAAAAAf0LBO7/Bga/ACIAAAEjNTQ3Nj8BNjc2NzQnJiMiBgc1PgEzMhYVFAcGDwEGBwYV/lmjFxA3IBQQGAEsJkEkWFdQZzGDkBYXMSAeCQgE7jEdJRorGRATGhYmEQ8SI3QWEl5ZLiQnJBgWDgwNAP///OEE4f8bBxsQBwHM+/4AAP///MUE7v/ZBmYQBwHP/AQAAP///IUE7v93BmYQBwHH+/4AAAAB/Z8E7P5cBqgAAwAAAREjEf5cvQao/kQBvAD///ziBOz/GQaoECcB3gC9AAAQBwHe/0MAAAAC/CAE7v80BmYAAwAHAAABEyMDIxMjAf5ywqP4kteu/vAGZv6IAXj+iAF4///8ugUd/1oHDxAnAcv8BADeEAcByvwKAAAAAfy6BR3/WgZGAAsAAAMjLgEiBgcjPgEgFqaPC2OmYwuPBq4BOK4FHUZKSkaQmZkAAf3UA1j/cgSCAAMAAAMhEzPo/rzewANYASoAAAH94ATC/vIGwQAIAAABIRUQBTUyNyP94AES/u54AXkGwfb++AGPegAB/eAEwv7yBsEACgAAARUjFjMwFSQRMDX+8nkBeP7uBsH2eo8BAQj2AAAB/0oE7gC2BmYAAwAAAyEDI2YBHKjEBmb+iAD///xc/cr+kf9CEAcAQfv++Nz///1l/cr/mv9CEAcAdPv4+NwAAfz2/hT+T//zAAcAAAEjNTM1MxEj/aSurqur/q6rmv4hAAH9pP4U/v3/8wAHAAAFMxUzFSMVI/2kq66uqw2aq5oAAf41BUMAYAduAAUAAAMhNSERI13+kgIrvQaxvf3VAAAB/poDNAArBOAAEwAAATUeATMyNjU0JiczHgEVFAYjIib+mkNJGicxDxCcCwtcVjVtA6ONMiY7MSdNKDdeKXN7NgAB/Vv+FP5G/+oADgAABSIGFRQWMzAVIiY1NDYz/kYmMjImY4iIY6gyJSYylYljYogAAAH86v4U/xX/iAAHAAABNTM1MxUzFfzqt723/hS9t7e9AAAB/OT+FP8P/4gABwAAASM1IRUjFSP9m7cCK7e9/su9vbcAAf0K/hT+6f/zAAsAAAEjNTM1MxUzFSMVI/2kmpqrmpqr/q6rmpqrmgAAAfzk/mL/D/8fAAMAAAE1IRX85AIr/mK9vQAB/J7+Rv9eAPAADAAAJxUUBwYjITUzMjY9AaJubM3+56ZmTPDc33l261yH3AAAAfym/kb/ZgDwAAwAACUhFRQWOwEVISInJjX8pgFoTGam/ufNbG7w3Idc63Z53wAAAf1L/k3+sf9xAAMAAAUhESH9SwFm/pqP/twA///8yf5N/z//QxAHAGj8BPkSAAL9Ff4U/uv/6gALABUAAAU0JiMiBhUUFjMyNjcUBiImNTQ2Mhb+WDMlJjIyJiUzk4jGiIjGiP8kMzIlJjIzJGOJiWNiiIgAAAH9Yv4X/wD/QQADAAAFIQMj/bwBRN7Av/7WAP///Qb+b/7LAAAQBwB4/AAAAP///Vb+b/8CAAAQBwHN/AAAAAAB/Z/+FP5c/6AAAwAABREjEf5cvWD+dAGMAAH8w/4b/zn/kQAHAAAHESM1IxUjEce8/rxv/oq6ugF2AAAB/Gf+F/+X/0AAGgAABwYHBiMiJwYjIicmJzMWFzI3NDczFhcyNzY3agZ5MEBrPT5qtS4LAo8TTk8QAY8TTkcUBAHA0EAZRka/MDqJB4AICIkHbRIR///8hf4U/3f/jBAHAcf7/vkm///8hf4U/3f/jBAHAcb7/vkm///8uv4X/1r/QBAHAcr8Cvj6AAH8uv4U/1r/PQALAAADIy4BIgYHIz4BIBamjwtjpmMLjwauATiu/hRGSkpGkJmZ///8nP4h/1T/PxAHAc77+PkG///8w/6H/zn/QxAHAcn7/gAA///8AP4dAAD+2xAHAED8AAAA///8AP4dAAD/7hAHA0b8AAAA///7AQGyAAMDUhAHAF/6KAAAAAH8OwG2/0ACeAADAAABNSEV/DsDBQG2wsIAAflNAbb/TwJ4AAMAAAE1IRX5TQYCAbbCwgAB+sL/ov+dBMEABAAABTAnARf7MnAEbm1eXgTBZQAB+Wb/tv/PBh8ABAAABTAnARf513EF+HFKcQX4cwAB/bj+FP6j/+oADQAABTIWFRQGIzUyNjU0JiP9uGOIiGMlMzMlFohiY4mVMyUkMwAB/MP+Gf85/48ABwAAAREzFTM1MxH8w7z+vP4ZAXa6uv6KAAAC/Vj+E/84//MAAwAHAAAHESERATUjFcj+IAFUyA3+IAHg/qzIyAAAAfxn/hf/l/9AABoAAAE2NzYzMhc2MzIXFhcjJiciBwYHIyYnIgcGB/xnBnkwQWo+PWu0LgwBjxNNUA8BAY8TTUcVBAH+F9BAGUZGvzA6iQeACAiJB20SEQAAAfz3BK//BQa9AAsAAAEHJzcnNxc3FwcXB/3+gYaBgYaBgYaBgYYFMYKGgYKFgYGFgoGGAAH93gTC/vwG7wAhAAABFhcWFRQGIzUzMjY1NCcmLwEmJyY1NDYzFSMiBhUUFxYX/sMjCgyUiAg5QAgJDisfDA6UiAg7Ph8EAgXXJxUaG1JSeh4bCw4PDy4hGRsbUlN6HBsTIwUD///8AAQ6AAAGCxAnA238AAAAEAcDbfwA/u3///xcBO7+kQZmEAcAQfv+AAD///1rBO7/oAZmEAcAdPv+AAD///yiBRv/WgY5EAcBzvv+AAD///3gBML+8gbBEAYB5AAA///8xQU7/5AH0hAnAGj8AAAAEAcCLvwAAWwAAf22/lb+kv+kAAkAAAEjIj0BMxUUOwH+koRYlTMU/la3l6RoAAAB/MYFHf86BkkABwAAAyM1IRUjESHGtP70tAJ0BR14eAEsAAAC/R/+Mv7h/7gAAwAHAAABITUhNSE1If7h/j4Bwv4+AcL+MpZalgAAAvz3/hT/Cf+gAAMABwAABTMRIwEzESP899LSAUDS0mD+dAGM/nQAAAH9EP4U/vD/1gAFAAAFIREjESH9EAHgtP7UKv4+AQ4AAfykBO7/XAZmACsAAAEHIzcmIyIGHQEjNDY1NDc2MzIXFhc3MwcWFxYzMjc2NTMUBhUUBwYjIicm/gk6jGEaEyAoiwI1NlclJR8fQotpCAUQFCUTFIsCNTZXJiMgBUpcmAs8MgYFFAVqQUENChJopgQCCB4eOQYUBWpAQQsKAAAD/KQEif9cBswAIwAnACsAAAEnJicmIyIGHQEjNDY1NDYzMhYfAR4BMzI2NTMUBhUUBiMiJgczFSMTMxUj/gI4AwctHCAoiwJrVyVKJzsVJxAlJ4sCa1cmRvG0tNK0tAVOIwIEGjwyBgUUBWqCGRgnDg88OQYUBWqBFhSWAkOW///8pASW/1wGrhAjA34AAAC2EAIDfgCoAAH8VP4o/6z/wgANAAABNyEXIyc3MwchJzMXB/5hd/5Rd52vr513Aa93nK+v/iiMjM3NjIzNzQAAAf0k/hT+3P+kAAgAAAEjNQc1NxcVJ/5Bgpvc3Jv+FLyEnLy8nIQAAAH9cATh/pEHGwAQAAABIyIGFRQWOwEVIyImNDY7Af6RBDdMTTYEBHanp3YEBoFNNjdMmqfspwD///y6BR//WgcPECcBy/wK/+QQBwHiAAAAyQAB/RH+FP7r/+4ACwAAAQcnNyc3FzcXBxcH/f50eXR0eXR0eXR0ef6JdXl0dXh0dHh1dHkAAf1wBOH+kQcbABAAAAE1MzIWFAYrATUzMjY1NCYj/XAEdqendgQENk1MNwaBmqfsp5pMNzZNAP///wsFOwAdBjEQBwHL/ZQAAAAD/HH+FP+K/+oABwAVAB0AAAA2NCYiBhQWABYUBiInBiImNDYyFzYSNjQmIgYUFv2BMzNLMjIBzIiIwkJDwoiIwkNChDMzSzIy/qkzSTMySzIBQYjFiT8/icWIPz/+vzNJMzJLMv///In+GwOp/18QBwNu/MkAAP///IkGawOpB68QBwNu/MkIUAAB/HAGYAOQBxwAAwAAASEVIfxwByD44AccvAAAAfxw/oUDkP9BAAMAAAUhFSH8cAcg+OC/vAAB/RsGDQLlBycAIwAAAycmJyYjIgcGByM2NzYzMhcWHwEWFxYzMjc2NzMGBwYjIicmBJBdDiwkVjVIA8AEcXDDbz8beJBdDiwkUDtJAsAEcXDDbz8bBkAjGgMKJDAph0pJDgYfIxoDCiQsLYdKSQ4GAP///HAGJgOQB2oQBwNv/LAAAAAB/Gj+KAOi/8IACAAAATUhJzMXByM3/GgGZnecr6+cd/60gozNzYwAAQFbBO4DkAZmAAMAAAEhASMCdQEb/o/EBmb+iAAAAQC8AAAE4QXVAAsAAAEhESERCQERIREhAQIbAsb72wHc/iQED/1hAe0BI/7dAUEB2QGHATT+3f5sAAIAWf/jBSgGJAAaACkAAAEmISIVFBcWFxYREAAhIAARNDc2NyY1ECEgFwEGBwYVFBYzMjY1NCYnJgSEev7BqunojKr+uP7i/uH+tqQzQJQCEAEJj/3oNSpCg3JxhI5jLgTwRmJdIyNwh/7x/vH+xwE5ARPQoTIgT58BREb9khY4V52dsLOWlZcLBQAAAQCs/lYFEgR7ABcAAAERIRkBNCYnLgEjIgYVESERIRU+ATMyFgUS/pgNEBVILnCA/poBZlG2bsLJAqr7rAIZAZuRbhojJ62Z/dkEYKRiXe4AAAIAvAAABYkF1QAKABkAAAEyNzY1NCcmKwEREyERIREhETMgFxYVFAcGAx95Njo6NXri/v2BBGn9GP4BG6GSkqEBBi0xXVswLf6N/voF1f7d/up1avDuanUA//8ACv4VBicF1RAnAfYFFgABEgYAIgAA//8AWP4VBMUEexAnAfYEugABEgYAQgAA//8AvAAABYkHbBAnA4MErQF2EgYAIwAA//8ArP/jBV4HThImAEMAABAHAdgDZgE6//8AvP5NBYkF1RAnAfQEyQAAEgYAIwAA//8ArP5NBV4GFBAnAfQFHQAAEgYAQwAA//8AvP6HBYkF1RAnAckApQAAEgYAIwAA//8ArP6HBV4GFBAnAckAqQAAEgYAQwAA//8AZv5vBVwHaxAnA30FjQF1EgYAhwAA//8AWP5vBDUGZhAmAHQJABIGAKcAAP//ALwAAAY5B2sQJwODBQsBdRIGACUAAP//AFz/4wUOB4kQJwHYBlwBdRIGAEUAAP//ALz+TQY5BdUQJwH0BQkAABIGACUAAP//AFz+TQUOBhQQJwH0BNkAABIGAEUAAP//ALz+hwY5BdUQJwICBQkAABIGACUAAP//AFz+hwUOBhQQJwICBNkAABIGAEUAAP//ALz+dwY5BdUQJwB4ANcACBIGACUAAP//AFz+bwUOBhQQJgB49gASBgBFAAD//wC8/hQGOQXVECcB/gUJAAASBgAlAAD//wBc/hQFDgYUECcB/gTZAAASBgBFAAD//wC8AAAE4Qh1EiYAJgAAEAYDjicA//8AWP/jBQoHaxImAEYAABAmAEYAABAHA47/7/72//8AvAAABOEIdRImACYAABAGA40IAP//AFj/4wUKB2sQJgBGAAAQBwON//P+9v//ALz+YQThBdUQJwH+BMEATRIGACYAAP//AFj+YQUKBHsQJwH+BNIATRIGAEYAAP//ALz+cAThBdUQJwHQANwAARIGACYAAP//AFj+cAUKBHsQJwHQAMYAARIGAEYAAP//ALz+bwThB2sQJwOCBLQBdRAnAHgA1wAAEgYAJgAA//8AWP5vBQoGRhAmAHgAABAnAcoAqAAAEgYARgAA//8AvAAABMsHbBAnA4ME2gF2EgYAJwAA//8AJwAAA40HiRAnAdgD8AF1EgYARwAA//8AZv/jBfoHNhAnAcgBbQEiEgYAKAAA//8AXP5GBQ4GFBAnAcgAzwAAEgYASAAA//8AvAAABfYHbBAnA4MFdAF2EgYAKQAA//8ArAAABRIHThImAEkAABAHAdgDZgE6//8AvP5NBfYF1RAnAfQFawAAEAYAKQAA//8ArP5NBRIGFBAnAfQE3gAAEAYASQAA//8AvAAABfYHaxAnAGgBQgE6EgYAKQAA//8ALwAABRIHaxImAEkAABAHAdkDZgE6//8AXP5vBfYF1RAnAHj/VgAAEgYAKQAA//8ATv5vBRIGFBAnAHj/SAAAEgYASQAA//8AvP4cBfYF1RAnAf8FTwAFEgYAKQAA//8ArP4cBRIGFBAnAf8E1AAFEgYASQAA//8AIP5wAtgF1RAnAdD/fAABEgYAKgAA//8AAv5wAroGFBAnAdD/XgABEgYASgAA//8AUgAAAwcIdRImACoAABAHA4v+0QAA//8AIQAAAtYHVhAnA4v+oP7hEAYA8QAA//8AvAAABnEHaxAnA30FcQF1EgYALAAA//8ArAAABXkH2xImAEwAABAHAdIDZAF1//8AvP5NBnEF1RAnAfQFXAAAEgYALAAA//8ArP5NBXkGFBAnAfQE5gAAEgYATAAA//8AvP6HBnEF1RAnAckBbQAAEgYALAAA//8ArP6HBXkGFBAnAckAzQAAEgYATAAA//8AvP5NBOEF1RAnAfQEsgAAEAYALQAA//8Aqv5NAhIGFBAnAfQDXwAAEAYATQAA//8AQv5NBOEHiRImAC0AABAnAfQEzgAAEAcB1QN/AXX//wAk/k0CmgdPECcAb/9fATsQBgJqAAD//wC8/ocE4QXVECcByQDrAAASBgAtAAD//wAp/ocCnwYUECcByf9kAAASBgBNAAD//wC8/hQE4QXVEiYALQAAEAcBxgCw+Sb////l/hQC1wYUEiYATQAAEAcBxv9e+Sb//wC8AAAHOQdrECcDfQX6AXUSBgAuAAD//wCqAAAHtAZmECcAdAHIAAASBgBOAAD//wC8AAAHOQdsECcDgwX4AXYSBgAuAAD//wCqAAAHtAYUECcB2AYxAAASBgBOAAD//wC8/k0HOQXVECcB9AX6AAAQBgAuAAD//wCq/k0HtAR7ECcB9AYvAAAQBgBOAAD//wC8AAAF9gdsEiYALwAAEAcDgwVZAXb//wCsAAAFEgYUECcB2ASrAAASBgBPAAD//wC8/k0F9gXVECYALwAAEAcB9AVrAAD//wCs/k0FEgR7ECcB9ATeAAAQBgBPAAD//wC8/ocF9gXVECcByQFYAAASBgAvAAD//wCs/ocFEgR7ECcByQDeAAASBgBPAAD//wC8/hQF9gXVECcBxgFU+SYSBgAvAAD//wCs/hQFEgR7EiYATwAAEAcBxgDf+Sb//wBm/+MGZgh1EiYAMAAAEAcDkgCoAAD//wBY/+MFJwdTEiYAUAAAEAcDkgAS/t7//wBm/+MGZghZEiYAMAAAEAcDkAC9AAD//wBY/+MFJwczECYAUAAAEAcDkAAD/tr//wBm/+MGZgh1EiYAMAAAEAcDjgCiAAD//wBY/+MFJwdrECYAUAAAEAcDjgAF/vb//wBm/+MGZgh1EiYAMAAAEAcDjQCqAAD//wBY/+MFJwdrECYAUAAAEAcDjQAF/vb//wC8AAAFiQdrECcDfQUiAXUSBgAxAAD//wCs/lYFXgZmECcAdACOAAASBgBRAAD//wC8AAAFiQdsECcDgwTpAXYSBgAxAAD//wCs/lYFXgYUECcB2ATbAAASBgBRAAD//wC8AAAGAAdsECcDgwUEAXYSBgAzAAD//wCsAAAD7AYUECcB2ARXAAASBgBTAAD//wC8/k0GAAXVECcB9ATJAAAQBgAzAAD//wCq/k0D7AR7ECcB9ANfAAAQBgBTAAD//wC8/k0GAAdPECcAbwDHATsQBgKNAAD//wCq/k0D7AYTECYAb1X/EAYCjgAA//8AvP6HBgAF1RAnAckBRgAAEgYAMwAA//8ARP6HA+wEexAnAcn/fwAAEgYAUwAA//8Ak//jBS0HbBAnA4ME7wF2EgYANAAA//8Aav/jBGIGFBAnAdgEXAAAEgYAVAAA//8Ak/5NBS0F8BAmADQAABAHAfQEyQAA//8Aav5NBGIEexAnAfQEWgAAEgYAVAAA//8Ak//jBS0HbBAnA30FjAF1ECcDgwQSAXYSBgA0AAD//wBq/+MEYgaHECcAdAC1AAAQJgHLsVYSBgBUAAD//wCT/+MFLQhtEiYANAAAEAYDkQAA//8Aav/jBGIIBBAnAdgEXAHwEgYBIQAA//8Ak/5NBS0HbBAnA4ME7gF2EgYClQAA//8Aav5NBGIGGRAnAdgEXAAFEgYClgAA//8ACgAABWoHaxAnA4MEvAF1EgYANQAA//8AGwAAA6QHiRAnAdgDjAF1EgYAVQAA//8ACv5NBWoF1RAnAfQEugAAEAYANQAA//8AG/5NA6QFnhAnAfQEHgAAEAYAVQAA//8ACv6HBWoF1RAnAckAnQAAEgYANQAA//8AG/6HA6QFnhAmAckAABIGAFUAAP//AAr+FAVqBdUSJgA1AAAQBwHGALr5Jv//ABv+FAOkBZ4SJgBVAAAQBwHGAB75Jv//ALz+TQXDBdUQJwH1BT4AABIGADYAAP//AKD+TQUGBGAQJwH1BUUAABIGAFYAAP//ALz+bwXDBdUQJwHQARgAABIGADYAAP//AKD+cAUGBGAQJwHQALcAARIGAFYAAP//ALz+YQXDBdUQJwH+BTYATRIGADYAAP//AKD+YQUGBGAQJwH+BI8ATRIGAFYAAP//ALz/4wXDCHUSJgA2AAAQJwN+BU4BUxAHA30FCAJ///8AoP/jBQYHUxImAFYAABAnA34E5AAxEAcDfQSfAV3//wC8/+MFwwhZEiYANgAAEAcDiQCZAAD//wCg/+MFBgcZEiYAVgAAECcAbwCx/8QQBwBoALIA6P//AAoAAAYnB20QJwN+BRkBdRIGADcAAP//AB8AAAUZBjoQJwHOAKIAARIGAFcAAP//AAr+TQYnBdUQJwH0BRkAABAGADcAAP//AB/+TQUZBGAQJwH0BJwAABAGAFcAAP//AD0AAAiTB3ISJgA4AAAQBwN/BmgBfP//AEgAAAcdBm0SJgBYAAAQBwBBAYEAB///AD0AAAiTB3ISJgA4AAAQBwN9BmgBfP//AEgAAAcdBm0SJgBYAAAQBwB0AeMAB///AD0AAAiTB2sSJgA4AAAQBwBoAmgBOv//AEgAAAcdBjESJgBYAAAQBwBoAbIAAP//AD0AAAiTB2sQJwODBmgBdRIGADgAAP//AEgAAAcdBhQQJwHYBbQAABIGAFgAAP//AD3+TQiTBdUQJwH0BngAABIGADgAAP//AEj+TQcdBGAQJwH0BcAAABIGAFgAAP//ACcAAAYCB2wQJwODBTsBdhIGADkAAP//AB8AAAUKBhQQJwHYBJUAABIGAFkAAP//ACcAAAYCB2sQJwBoATABOhIGADkAAP//AB8AAAUKBjEQJwBoAIMAABIGAFkAAP///+wAAAXfB2wQJwODBPQBdhIGADoAAP//ABn+RgUSBhQQJwHYBJcAABIGAFoAAP//AFwAAAVxB2sQJwOABOYBdRIGADsAAP//AFwAAARGBmMQJgHGdv0SBgBbAAD//wBc/k0FcQXVECcB9ATYAAASBgA7AAD//wBc/k0ERgRgECcB9AQ5AAASBgBbAAD//wBc/ocFcQXVECcByQEGAAASBgA7AAD//wBc/ocERgRgECYByT4AEgYAWwAA//8ArP6HBRIGFBAnAckAuwAAEgYASQAA//8AGwAAA6QHaxAnAGj/gAE6EgYAVQAA//8ASAAABx0HGxAnAcwBqwAAEgYAWAAA//8AGf5GBRIHGxAnAcwAqAAAEgYAWgAA//8AWP/jBhAGFBAnAcUEBQAAEgYAQgAA//8AJwAAA40HiRAnAdgD8AF1EgYBPwAAAAH/2wAAA40GFAAXAAApAREHJzc1IxEzNTQ2MyEVIyYGFRE3FwUCP/6aj2/+srLM1gESxkw8t2L+5wHrVpqYmQEATrev6wE4RP7vbqKoAAEAJwAAA40GFAAXAAApAREjNTM1IzUzNTQ2MyEVIyYGHQEzFSMCP/6asrKqqszWARLGTDz4+AL1j4qPEbev6wE4RBGPAAABALz/4waVBfIAQAAAAS4DNTQ2Ny4BIyIGFREhERAAITIeAxciDgIVFB4EHwEeBBUUDgMjIiYnER4BMzI2NTQmJwPwLFBLLalrFXhEjnT+fwFAAUN9zIxlNQooYWRCEhQsFTcFQCw9XDkrR26ajlCSsmBa1mw/aXBoAl8TM0RWLWqWFCYxqLD8gQN/AT4BNTJVdoBJEiRBKRgpGRwKFgIcEx9BR25AYZJUNREvPAFFR1JIOj9aLgD//wBZ/+MFKAYkEAYCMAAA//8ACv5NBicF1RImACIAABAHAfQFNQAA//8AWP5NBMUEexImAEIAABAHAfQEhAAA//8ACgAABicINBAnAdoFGAF1EgYAIgAA//8AWP/jBMUGvxAnAdoEvAAAEgYAQgAA//8ACgAABicIbxImACIAABAGA5NgAP//AFj/4wU3BvsSJgBCAAAQBwOT/8f+jP//AAoAAAYnCG8SJgAiAAAQBgOUSAD//wBY/+MExwb9EiYAQgAAEAcDlP/i/o7//wAKAAAGJwi/EiYAIgAAEAYDmmMA//8AWP/jBWAHSxImAEIAABAHA5r/7P6M//8ACgAABicIjBImACIAABAGA5VLAP//AFj/4wTFBxgSJgBCAAAQBwOV//T+jP//AAr+TQYnB2sSJgCCAAAQBwH0BRcAAP//AFj+TQTFBmYSJgCiAAAQBwH0BHoAAP//AAoAAAYnCHUSJgAiAAAQBgOXbAD//wBY/+MExQchEiYAQgAAEAcDl//M/qz//wAKAAAGJwh1EiYAIgAAEAYDmGwA//8AWP/jBMUHJhImAEIAABAHA5j/0f6x//8ACgAABicI+xImACIAABAGA5liAP//AFj/4wTFB6wSJgBCAAAQBwOZ/9b+sf//AAoAAAYnCIwSJgAiAAAQBgOWbAD//wBY/+MExQc9EiYAQgAAEAcDlv/g/rH//wAK/k0GJwd6ECcB9AUXAAASBgDCAAD//wBY/k0ExQY9EiYAwwAAEAcB9ARnAAD//wC8/k0E4QXVECcB9AS0AAAQBgAmAAD//wBY/k0FCgR7ECcB9ATZAAAQBgBGAAD//wC8AAAE4Qg0ECcB2gS0AXUSBgAmAAD//wBY/+MFCga/ECcB2gTbAAASBgBGAAD//wC8AAAE4QdtECcDfgSyAXUSBgAmAAD//wBY/+MFCgY6EiYARgAAEAcBzgC2AAH//wC8AAAFeQhvEiYAJgAAECcDfQYrAnkQBwOABMUBdf//AFj/4wWBBvsSJgBGAAAQBwOTABH+jP//ALwAAAT3CG8SJgAmAAAQBgOUEgD//wBY/+MFCgb9EiYARgAAEAcDlP/k/o7//wC8AAAFfQi/EiYAJgAAEAYDmgkA//8AWP/jBXIHSxImAEYAABAHA5r//v6M//8AvAAABOEIjBImACYAABAGA5XuAP//AFj/4wUKBxgSJgBGAAAQBwOV//T+jP//ALz+TQThB2sQJwH0BLQAABIGAIoAAP//AFj+TQUKBmYQJwH0BNkAABIGAKoAAP//AIcAAAKCCDQQJwHaA3wBdRIGACoAAP//AGsAAAJmBr0QJwHaA2D//hIGAPEAAP//ALz+TQI9BdUQJwH0A3wAABAGACoAAP//AKr+TQISBhQQJwH0A18AABAGAEoAAP//AGb+TQZmBfAQJwH0BWYAABAGADAAAP//AFj+TQUnBHsQJwH0BMEAABAGAFAAAP//AGb/4wZmCDQQJwHaBWgBdRIGADAAAP//AFj/4wUnBr8QJwHaBMMAABIGAFAAAP//AGb/4wZmCG8SJgAwAAAQBwOTALIAAP//AFj/4wVvBvsSJgBQAAAQBwOT///+jP//AGb/4wZmCG8SJgAwAAAQBwOUALQAAP//AFj/4wUnBv0SJgBQAAAQBwOU///+jv//AGb/4wZmCL8SJgAwAAAQBwOaAKsAAP//AFj/4wV7B0sSJgBQAAAQBwOaAAf+jP//AGb/4wZmCIwSJgAwAAAQBwOVAKcAAP//AFj/4wUnBxgSJgBQAAAQBwOVAAD+jP//AGb+TQZmB2sQJwH0BWYAABIGAJQAAP//AFj+TQUnBmYQJwH0BMEAABIGALQAAP//AGz/4wbUB2sQJwN9BU4BdRIGAWAAAP//AF//4wWqBmYQJwB0ANcAABIGAWEAAP//AGz/4wbUB2sQJwN/BU4BdRIGAWAAAP//AF//4wWqBmYQJwBBANcAABIGAWEAAP//AGz/4wbUCDQQJwHaBWgBdRIGAWAAAP//AF//4wWqBr8QJwHaBMMAABIGAWEAAP//AGz/4wbUB20QJwN+BWcBdRIGAWAAAP//AF//4wWqBjoSJgFhAAAQBwHOALIAAf//AGz+TQbUBhcQJwH0BWYAABIGAWAAAP//AF/+TQWqBOAQJwH0BMEAABIGAWEAAP//ALz+TQXDBdUQJwH0BT8AABAGADYAAP//AKD+TQUGBGAQJwH0BNQAABAGAFYAAP//ALz/4wXDCDQQJwHaBUABdRIGADYAAP//AKD/4wUGBr8QJwHaBNYAABIGAFYAAP//ALv/4waqB2sQJwN9BScBdRIGAW8AAP//AJr/4wXdBmYQJwB0APIAABIGAXAAAP//ALv/4waqB2sQJwN/BScBdRIGAW8AAP//AJr/4wXdBmYQJwBBAPIAABIGAXAAAP//ALv/4waqCDQQJwHaBUABdRIGAW8AAP//AJr/4wXdBr8QJwHaBNYAABIGAXAAAP//ALv/4waqB20QJwN+BT8BdRIGAW8AAP//AJr/4wXdBjoSJgFwAAAQBwHOANQAAf//ALv+TQaqBhcQJwH0BT8AABIGAW8AAP//AJr+TQXdBOAQJwH0BNQAABIGAXAAAP///+wAAAXfB3IQJwN/BOUBfBIGADoAAP//ABn+RgUSBm0QJgBBZAcSBgBaAAD////s/k0F3wXVEiYAOgAAEAcB9ATbAAD//wAZ/kYFEgRgEiYAWgAAEAcB9AYfAAD////sAAAF3wg7ECcB2gTnAXwSBgA6AAD//wAZ/kYFEga/ECcB2gSXAAASBgBaAAD////sAAAF3wdtECcDfgTlAXUSBgA6AAD//wAZ/kYFEgY6EiYAWgAAEAcBzgCnAAEAAQC8AAAHZwXVAAkAABMhESERIREhESG8AYEBBQGBAqT5VQXV+04EsvtO/t0AAAEAEgAABRQGFAATAAATIRUhNSEVMxUjESERIREhESM1M6wBZgECAWaamv6a/v7+mpqaBhRycnLN+ysE1fsrBNXNAAEAbwG8AuMC3wADAAATIREhbwJ0/YwC3/7dAP//AG8BvALjAt8SBgM/AAAAAQBuAbAFIwKyAAMAABMhESFuBLX7SwKy/v4AAAEAbgGwA5ICsgADAAATIREhbgMk/NwCsv7+AAABAG4BsAeSArIAAwAAEyERIW4HJPjcArL+/gAAAQAAAbAIAAKyAAMAABEhESEIAPgAArL+/v//AQT+HQMxBh0QJgBdAAAQBwBdAUoAAP//AAD+HQQA/+4QJgBAAAAQBwBAAAABEwABANMDWAKLBdUABQAAASEREzMDAif+rOPVZANYAR0BYP6gAAABAIEDWAI5BdUABQAAEyERAyMT5QFU49VkBdX+4/6gAWAAAQCT/wYCTAGDAAUAABMhEQMjE/gBVObTZQGD/uP+oAFgAAEAgQNYAjkF1QAFAAABERMjAxEB1WTV4wXV/uP+oAFgAR0AAAIA0wNYBIUF1QAFAAsAAAEhERMzAwEhERMzAwQh/qzj1WT+Bv6s49VkA1gBGwFi/p7+5QEdAWD+oAACALwDWARvBdUABQALAAABIREDIxMBIREDIxMBIQFU5NVlAfoBVOTVZQXV/uP+oAFgAR3+4f6iAV4AAgCT/wYERgGDAAUACwAAEyERAyMTASERAyMT+AFU5tNlAfoBVOTVZQGD/uP+oAFgAR3+4f6iAV4AAAIAvANYBG8F1QAFAAsAAAEREyMDESMREyMDEQQKZdXkpmXV5AXV/uP+oAFgAR3+4f6iAV4BHwAAAQA1/zsDwwXVAAsAAAEhESEVIREhESE1IQFWAUoBI/7d/rb+3wEhBdX+g+770QQv7gABADP/OwPDBdUAEwAAASERIRUhESEVIREhESE1IREhNSEBVgFKASP+3QEj/t3+tv7dASP+3wEhBdX+g+7+PO7+gwF97gHE7gABAScBkQP2BGAAFwAAATQ2Nz4BMzIWFx4BFRQGBw4BIyImJy4BASc1MzWCSUmDMjQ1NjMzg0pJgjMyNgL6SoIyMzU2MjSBSUqDMzM2NjMzgwAAAQEnAUEERgSwAAUAAAEwETABMAEnAx8BQQNv/kgAAQCiAAACCgGDAAMAABMhESGiAWj+mAGD/n0AAAIAogAABLQBgwADAAcAABMhESEBIREhogFo/pgCqgFo/pgBg/59AYP+fQAAAwCiAAAHXgGDAAMABwALAAABIREhASERIQEhESEF9gFo/pj6rAFo/pgCqgFo/pgBg/59AYP+fQGD/n3//wCwAgYCGAOJEAYAd98AAAcAQv/jC1YF8AALABcAIwAvADMAPwBLAAABIgYVFBYzMjY1NCYnMhYVFAYjIiY1NDYBIgYVFBYzMjY1NCYnMhYVFAYjIiY1NDYBIwEzAzIWFRQGIyImNTQ2FyIGFRQWMzI2NTQmCcdITk5IR0xMR7rV1rm62Nf4xUhOTkhITU5HutXVurrV1QGH3QOl3hG61ta6utfXukdOTUhITE0CaHtyc3t7c3J7qNi9vdvbvbzZAjh8cnN9fXNyfKjZvb3a2r292fnzBg39INi9vdvbvbzZqHtyc3t7c3J7AAAJAEL/4w7pBfAACwAWACIALQA4AEAARABNAFcAAAEiBhUUFjMyNjU0JicyFhAGIyImNTQ2BSIGFRQWMzI2NTQmJzIWEAYjIiY1NDYBIgYVFBYyNjU0JiQgFhAGICYQASMBMwIgFhAGICY1NCQiBhUUFjI2NTQNWkhOTkhHTExHutXWubrY1/0oSE5OSEdMTEe61da5utjX+MVITk6QTU7+/wF01dX+jNUCXN0Dpd7LAXTW1v6M1wHYjk5NkEwCaHtyc3t7c3J7qNj+htvbvbzZqHtyc3t7c3J7qNj+htvbvbzZAjh8cnN9fXNyfKjZ/oba2gF6+swGDf0g2P6G29u9vDF7cnN7e3NyAAEAKARgAesF1QADAAAbASEBKK0BFv7fBGABdf6L//8AKARgA2IF1RAmA2EAABAHA2EBdwAA//8AKARgBNkF1RAnA2EBdwAAECYDYQAAEAcDYQLuAAAAAQAoBGAB6wXVAAMAAAEjASEB66L+3wEWBGABdQD//wAoBGADZwXVECYDZAAAEAcDZAF8AAD//wAoBGAE2QXVECYDZAAAECcDZAF8AAAQBwNkAu4AAAABAM/+GQUOADwABQAAASMlBSMBBQ7K/qr+q8oCH/4Z+/sCIwABAJ4AiQKLBCcABgAAARUNARUBNQKL/tsBJf4TBCfy3d3yAXG6AAEAwQCJAq4EJwAGAAATARUBNS0BwQHt/hMBJP7cBCf+jbr+j/Ld3f//AJQAAAczBqEQJwCXAH0AwRAnAA//wwKNECcADwJZBR4QJwAPAlkAABAHAA8E+gKN//8AjQAABHcF1RAnAAL/bgAAEAcAAgHwAAAAAwCNAAAEHwXwAAcAGwAhAAABETc+ATU2JhMhEQcGBxE+ATMyBBUUBg8BDgEVAREhMxEjAmQtPi4BTRT+lwteZnnIXfQBAE5eQEQq/pcBaAEBBPX+hC0+VTFGRf0DAtMDIkIBOioox79im1k5Pkst/dsBZP6c//8AAAVNBAAGCxAHAEAAAAcwAAH/wP4bBuD/XwALAAAFFQYEICQnNRYEICQG4Pf+Q/5K/j/17QHFAboBxqGhU1BQU6FFRkUAAAH/wAYmBuAHagALAAABJiQgBAc1NiQgBBcG4O7+Ov5G/jvt9QHBAbYBvfcGJkZFRkWhU1BQUwAAAf5o/+MC7gXwAAMAAAcjATO44AOm4B0GDQACADgCnAMuBd8AAwAPAAABMAMzAzAzETMVIxUjNSE1Ab/v7xL4iYnm/nkFHP69Agb9+puioqgA//8APv6LBYoGFBAmANHiABAHAckAsAAEAAEAdQCzBlAEUQAJAAABFQEnNyE1ISc3BlD+d5HG+3kEh8aRAsiM/neRxvDGkQACANkAAAXbBKgAAwAKAAAlFSE1AQ0BFQE1AQXb+v4FAvx/A4H6/gUC7u7uAsbR0fMBUOsBTgACANkAAAXbBKgAAwAKAAA3IRUhETUBFQE1JdkFAvr+BQL6/gOB7u4DtPT+suv+sPPRAAEAJwAABo0GFAAnAAABFSMiBwYdASE1NDc2MyEVIyIHBh0BIREhESERIREhESMRMzU0NzYzA43GTB4eAZpmZtYBEsZMHh4BMv7O/pr+Zv6asrJmZtYGFOsbHEROTrdXWOsbHERO/wD8oANg/KADYAEATrdXWAACACsAAAVCBhQAAwAZAAABIREhAxUjIgYdASERIREhESERIxEzNTQ2MwPZAWn+l0rGSzoC/v6X/mv+l7CwzNYGFP7cASTrN0RO+6ADYPygA2ABAE63rwAAAQAnAAAFQgYUABUAAAEhESERISIGHQEhESERIREjETM1NDYCewLH/pf+7kw8ARn+5/6asrLMBhT57AUpN0RO/wD8oANgAQBOt68AAAIAJwAACEAGFAAqAC4AAAEVIyIHBh0BITU0NzYzIRUjIgcGHQEhESERIREjIREhESERIxEzNTQ3NjMpAREhA43GTB4eAZpmZtYBEsZLHR0C/v6X/msD/pr+Zv6asrJmZtYEXAFp/pcGFOsbHEROTrdXWOsbHERO+6ADYPygA2D8oANgAQBOt1dY/twAAQAnAAAIQgYUACkAAAEVIyIHBh0BITU0NzYzIREhESEiBwYdASERIREhESERIREjETM1NDc2MwONxkweHgGaZmbWAsf+l/7uTB4eARn+5/6a/mb+mrKyZmbWBhTrGxxETk63V1j57AUpGxxETv8A/KADYPygA2ABAE63V1gAAf1tBO7+2AZmAAMAAAEhAyP9vQEbp8QGZv6IAAL8xQUA/zsF9gADAAcAAAEzFSMlMxUj/MXr6wGL6+sF9vb29gAAAf1tBO7/TgX2AAMAAAEhASP+MwEb/uPEBfb++AAAAfykBO7/XAX4ACMAAAEnJicmIyIGHQEjNDY1NDYzMhYfAR4BMzI2NTMUBhUUBiMiJv4COAMHLRwgKIsCa1clSic7FScQJSeLAmtXJkYFHyMCBBo8MgYFFAVqghkYJw4PPDkGFAVqgRYAAAH8sgTu/pMF9gADAAABEyMB/c3GxP7jBfb++AEIAAH8hwTu/3kF9gAGAAABIRMjJwcj/WYBNN+yx8eyBfb++KGhAAH8hwTu/3kF9gAGAAABAzMXNzMD/WbfssfHst8E7gEIoqL++AAAAfywBO7/UAX2AA0AAAEzHgEzMjY3Mw4BIyIm/LCPFWBMTGAVjxCslJSsBfY9PDw9gYeHAAH9dwUA/okF9gADAAABIRUh/XcBEv7uBfb2AAAC/KAE7v/4BfYAAwAHAAABIQEjAyEBI/7dARv+48SxARv+48QF9v74AQj++AAAAvwIBO7/YAX2AAMABwAAARMjASETIwH9I8bE/uMCksbE/uMF9v74AQj++AEIAAH8sATu/1AF9gALAAADIy4BIgYHIz4BIBawjxVgmGAVjxCsASisBO49PDw9gYeHAAEAz/5GBeQF1QASAAATIQERIREUBwYjITUzMjY1AREhzwFaAmABW25szf7npmZM/a3+pgXV/DwDxPo/33l261yHA7D8PP//AYEGWAP3CFIQJwBvALwCPhAHA3wEvAFY//8BgQZYA/cIWRAnA3wEvAJjEAcAbwC8AQD//wGBBlgD9whSECcDgwS8AVgQBwBvALwCPv//AYEGWAQ2CHUQJwN9BOgCfxAHA3wEvAFY//8BNAZYA/cIdRAnA38EggJ/EAcDfAS8AVj//wGBBmQD9wh1ECcDfQRsAn8QBwBvALwBDP//AYEGZAP3CHUQJwN/BQwCfxAHAG8AvAEM//8BQgZYBDUIdhAnA4EEvAJ/EAcDfAS8AVj//wFhBkEEGghZECcDfgS+AVMQBwN8BLwCY///AUIGYgQ1CG0QJwODBLwCdxAHA4EEvAF0//8BYQZBBBoIdRAnA30EeAJ/EAcDfgS+AVP//wFDBmMFcAhvECcDgAS8AXUQBwN9BiICef//AUMGYwTlCG8QJwOABLwBdRAHA38GUQJ5//8BQwZjBDUIjBAnA4AEvAF1EAcDfgS+ApT//wFhBj4EGgiMECcDggS8AVAQBwN+BL4ClP//AWwGPgQ2CHUQJwOCBLwBUBAHA30E6AJ///8BTgY+BAwIdRAnA4IEvAFQEAcDfwScAn///wFsBj4EDAj7ECcB2gS6AjwQBwOCBLwBUP//AUMGYwV0CL8QJwHaBm4CABAHA4AEvAF1//8ArP5vAsIEYBAmAPEAABAGAc3AAP//AAL+cAK6BGAQJwHQ/14AARAGAPEAAP//AKr+TQISBGAQJgDxAAAQBwH0A18AAP///OED3f8bBhcQBwHM+/7+/AAAAAEAAAOfA04AKwB4AAwAAQAAAAAAAAAAAAAAAAAIAAQAAAAAAAAAGQAtAGkAugEHAVYBZAGBAZ4BxAHdAe4B/AIKAhgCSAJhAo0CygLpAxoDWQNtA7cD9QQKBCIENwRKBF4ElgUMBSoFYQWPBbwF1gXtBiEGOwZJBmIGfgaPBq4Gxwb3BxwHUQeDB8MH1wf6CA8IMQhSCGoIggiVCKQItwjNCNoI6gklCVYJgwm0CecKCApJCnIKhwqkCsAKzgsICzALXguPC8AL4AweDEEMawyADJ8MvgzeDPYNKA02DWgNmA2YDbIN8Q4eDmgOlw6sDwkPGw+KD8kP6Q/5EAcQfhCLELoQ2hEDET0RTBF/EZoRqBHJEd8SDRIvEj8STxJfEpcSoxKvErsSxxLTEw4TOBNEE1ATXBNoE3QTgBOME5gTpBPbE+cT8xP/FAsUFxQjFEUUjxSbFKcUsxS/FMsU8xU8FUgVVBVgFWwVeBWEFeMV7xX7FgcWExYfFisWNxZDFk8WlhaiFq4WuhbGFtIW3hb6F0MXTxdbF2cXcxd/F7AXvBfIF9QX4BfsF/gYBBgQGBwYKBg0GEAYTBhYGGQYcBh8GIQYvhjKGNYY4hjuGPoZBhkSGR4ZKhk2GUIZThlaGWYZchl+GYoZlhmiGa4Z1hoIGhQaIBosGjgaRBpQGlsaZhpyGoAajBqYGqQasBq8Gsga5BrwGvwbCBsUGyAbLBs4G0QbYht8G4gbkxufG6sbtxvDG88b/xw4HEQcUBxcHGgcdByAHLkdDR0ZHSQdMB08HUgdUx1fHWoddh2BHY0dmB2kHbAdvB3HHdMd3x39HiweOB5EHlAeXB5oHnQegB6MHpgepB6wHrweyB7UHuAe7B74HwQfDx8bHycfMx8+H1oflB/aH+IgFiBDIHwgqiDjIRghICFcIYQhuCH9IhciTyKMIq4i2CMXI1IjnCO1I80j+iQhJDkkXSSiJMYkziULJRclIyVdJZUlxSX/JjQmeybAJsgnAic1J1UngCefJ6sntyfvKCEoSyiGKKsoyykEKT0pdSnEKgAqOCpuKqYq0SrfKusrDisWKyIrLis6K0YrUiteK2ordiuCK44rmiumK7IrvivKK9Yr4ivtK/ksBSwRLB0sKSw1LEEsSSxULGAsayx3LIMsjyzSLSMtLy07LUctUy1fLWstdy2DLY8tmi2mLbItvi3KLdYt4i4VLj8uSy5XLmMuby57Locuky6eLqouwC7zLy0vNS9RL2Mvdy9/L4gvoi+wL9Yv9jAlMDswczB8MIUwjjCXMKAwqTCyMMAwyTEAMQkxEjEbMSkxNjFMMVkxcTF/MZMxqDG2Mb8xyDHZMekx+TIaMjMyRDJVMmoydzKOMqYytDK9MuEy7zL4MwEzDjMfM0ozUzNcM2UzfTOGM48zmDOhM6oztzPEM9Mz4jP6NAw0IDRNNGc0mjSnNLA0uTTCNMo01zTqNPw1EDUkNTQ1dDW0NcA13DXwNfA2DDYZNjM2TzZYNos2lDadNqs2uDbxNvo3DjcdNzo3gDepN9Y34jfuN/o4BjgSOB44Kjg2OEI4TThZOGU4cTh9OIk4lTihOKw4uDjEOM843jjpOPU5ATkNORk5JTk1OUQ5UDlcOWg5dDmAOYw5mDmkObA5vDnIOdQ54DnsOfg6BDoQOhw6KDo0OkA6TDpYOmQ6cDp8Oow6mDqkOrA6vDrIOtQ64DrsOvg7BDsQOxw7KDs0O0A7TDtYO2Q7cDt8O4g7lDugO6w7uDvEO9A73DvoO/Q8ADwMPBg8JDwwPDw8RzxTPF88azx3PIM8jzyfPK48uTzFPNE83TzpPPU9AT0NPRk9JD0wPTw9SD1UPWA9bD14PYQ9lD2kPbA9wD3MPdg95D3wPfw+CD4UPiA+LD44PkQ+UD5cPmg+dD6APow+mD6kPrA+vD7HPtM+3z7rPvY/Aj8OPxo/Jj8yPz4/ZT+IP+Q/7D/4QARAEEAcQCdAM0A+QEpAVUBhQGxAeECEQJBAm0CnQLJAvkDJQNVA4EDsQPhBBEEQQRxBKEE0QUBBTEFcQWhBc0F/QYpBlkGhQa1BuUHFQdFB3UHpQfVCAUINQhlCJUIxQj1CSUJVQmFCbUJ5QoVCkUKdQqlCtULBQs1C2ULlQvFC/UMJQxVDIUMtQzlDRUNRQ11DaUN1Q4FDjUOZQ6VDsUO9Q8lD1EPgQ+xD+EQERBBEHEQzRFREVERURFREVERURFREVERURFREVERURFREVERURFREVERiRGpEeESGRJREoUStRLlEy0TcRO1E/0UcRTlFVkVyRYtFr0XYRedF9UYLRilGMUYxRjFGMUYxRjFGMUYxRjFGn0ckRzNHP0dPR15Hakd6R4xHn0ezR8xH2UgUSB1IOEhUSGFIfUiJSKBIu0jUSQ9JO0lhSadJ5kn0SgdKFkpLSlpKbEp/SplKp0q+StVK7UsQSx1LKks3S0RLUUteS2tLeEuFS5JLn0usS7lLxkvTS+BL7Uv6TAdMEkweTCpMMwABAAAAAl64JuKxEF8PPPUAHwgAAAAAAOD60TkAAAAA4PrROfdy/K4PzQlnAAEACAACAAAAAAAABM0AZgLJAAADpgEfBCsAwwa0AIsFkQCgCAQAQgb6AHsCcwDDA6gAsAOoAKQELwApBrQA2QMKAG0DUgBvAwoA0QLsAAAFkQBiBZEA5wWRAKIFkQCJBZEAXAWRAJ4FkQB/BZEAiQWRAH0FkQBqAzMA5QMzAIEGtADZBrQA2Qa0ANkEpACNCAAAhwYxAAoGGQC8Bd8AZgakALwFdwC8BXcAvAaRAGYGsgC8AvoAvAL6/40GMwC8BRkAvAf2ALwGsgC8Bs0AZgXdALwGzQBmBikAvAXDAJMFdQAKBn8AvAYxAAoI0wA9BisAJwXL/+wFzQBcA6gAsALsAAADqACLBrQAzwQAAAAEAABeBWYAWAW6AKwEvgBYBboAXAVtAFgDewAnBboAXAWyAKwCvgCsAr7/vAVSAKwCvgCsCFYAqgWyAKwFfwBYBboArAW6AFwD8gCsBMMAagPTABsFsgCgBTcAHwdkAEgFKQAfBTcAGQSoAFwFsgEAAuwBBAWyAQAGtADZAskAAAOmAR8FkQCuBZEAfQUXAEoFkQAZAuwBBAQAAA4EAADFCAABGwSDAJ4FKwCeBrQA2QNSAG8IAAEbBAAAxQQAALIGtADZA4EAbQOBAFoEAAFtBeMArgUXAIEDCgDRBAABBgOBAHsEgwB1BSsAwQhIAGQISABkCEgAaASkAI0GMQAKBjEACgYxAAoGMQAKBjEACgYxAAoIrgAABd8AZgV3ALwFdwC8BXcAvAV3ALwC+gAWAvoAvAL6AAMC+gBBBrQAIQayALwGzQBmBs0AZgbNAGYGzQBmBs0AZga0AQAGzQAtBn8AvAZ/ALwGfwC8Bn8AvAXL/+wF5wC8BcEArAVmAFgFZgBYBWYAWAVmAFgFZgBYBWYAWAhiAFgEvgBYBW0AWAVtAFgFbQBYBW0AWAK+/9UCvgCsAr7/5QK+ACMFfwBYBbIArAV/AFgFfwBYBX8AWAV/AFgFfwBYBrQA2QV/AE4FsgCgBbIAoAWyAKAFsgCgBTcAGQW6AKwFNwAZBjEACgVmAFgGMQAKBWYAWAYxAAoFZgBYBd8AZgS+AFgF3wBmBL4AWAXfAGYEvgBYBd8AZgS+AFgGpAC8BboAXAa0ACEFugBcBXcAvAVtAFgFdwC8BW0AWAV3ALwFbQBYBXcAvAVtAFgFdwC8BW0AWAaRAGYFugBcBpEAZgW6AFwGkQBmBboAXAaRAGYFugBcBrIAvAWy/+0HygC8BlIApgL6ACACvgADAvoAQQK+ACQC+gAsAr4ADwL6ALwCvgCsAvoAvAK+AKwF9AC8BXwArAL6/40Cvv+8BjMAvAVSAKwFUgCsBRkAvAK+AKwFGQC8Ar4AkQUZALwD1gCsBRkAvAR0AKwFI/+kAvj/2wayALwFsgCsBrIAvAWyAKwGsgC8BbIArAfdAGkGsgCsBbIArAbNAGYFfwBYBs0AZgV/AFgGzQBmBX8AWAlWAGYIwQBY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AAAAoAAAAKAAAACgAAAAoAAAAKAAAACgAAAApgAAAKYAAf4A//0AAf4KAAAAAf5IAAAAAf4AAAAAAf4A//8AbwDgAOAA4ADgAOAA4ADgAOAA4ADgAcQA5gDsAgAA8gEiAPgA/gEEAQoB0AEQARYBHAeGASIHhgEoAS4BrAE0AToBQAFGAUwB9AGsAawBvgIGAgYBygeYAawBmgH6AawBUgFYAV4BoAFkAWQBmgFqAcoBsgFwAXYCQgHoB24HhgF8AYIBoAGgAYgBjgIAAgYCBgGUAZoBmgGsAaABpgGsAcoBsgHKAbgBvgIAB4YBxAHKAdAHhgHWAdwB4geYAegB7gH0B5gB+gIAAgYCDAISAhgCHgIkAioCMAI2AjwCQgABAskAAAABAyAAAAABA40AAAABArIAAAABA6IAAAABA1cAAAABAXoAAAABAXr+UgABAs4AAAABA/oAAAABA28AAAABAXwAAAABAscAAAABAr8AAAABAz4AAAABAxkAAAABBGYAAAABAxQAAAABAuUAAAABAWQAAAABBC8AAAABAqkAAAABAtn+UgABAloAAAABApwAAAABA7IAAAABBCcAAAABAt3+UgABBWb+gAABBBD+gAABA+MAAAABAV4AAAABAsEAAAABBGoAAAABAroAAAABAtQAAAABAl0AAAABAt0AAAABAxYAAAABAYoAAAABA3EAAAABAXoApQABAvkAAAABAX4AAAABApX+UgABA0gAAAABAuYAAAABAV/+UgABAwkAAAABAtkAAAABAwn+TQABAtn+TQABAwn+hwABAtn+hwABAwn+dAABAtn+dAABAwn+FAABAtn+FAABBAQAAAABApMAAAABAAwAQAABAQQB6gACAAgB0QHlAAACDgIVABUCFwIXAB0CGwIdAB4CIQIiACECJAIkACMDfAOGACQDngOeAC8AAgAgABEAGgAAACIAOwAKAEIAWwAkAJgAmAA+AKYApwA/ALAAsABBALgAuABCAMQAxQBDAM8AzwBFAOYA5wBGAPEA8QBIAPgA+ABJARMBEwBKASYBJwBLAT8BQQBNAUYBSABQAUoBSgBTAU0BUABUAVIBUwBYAVYBWwBaAV0BXQBgAV8BXwBhAWQBZABiAWcBaABjAWsBbgBlAXIBeQBpAasBqwBxAcEBwQByAj8CRgBzAy0DLgB7A4cDhwB9A5sDnQB+ADAAAADaAAAA2gAAAOAAAADgAAAAzgAAAM4AAADgAAAA4AAAAOAAAADgAAAA4AAAAOAAAADgAAAA4AAAAOAAAADgAAAA4AAAAOAAAADCAAAAyAAAAMgAAADaAAAAyAAAAM4AAADaAAAA2gAAANoAAADUAAAA2gAAAOAAAADgAAAA4AAAAOAAAADaAAAA2gAAANoAAADgAAAA4AAAAOAAAADgAAAA4AAAAOAAAADgAAAA4AAAAOAAAADgAAAA4AAAAOAAAf5wAt4AAf5wBHIAAf39BHsAAf4ABHIAAf4ABHsAAf3+BHsAgQEEAQQBBAEEAQQBBAEEAQQBBAEEAdYBCgG+AmYB0AHQAdwBEAIqAioBFgEcASICfgH6ASgB+gIkAgYBrAEuATQBOgFAAUYCTgGgAegBxAJsAWQBsgGgAegBTAFSAegB6AFYAV4CWgFkAWQBagIMAhIBcAF2AXwBggI2AkIB+gGIAcQBjgJaAdYBoAJsAZQBmgKEAaABpgGsAhIBsgHoAgABuAG+AcQCZgHKAdAB+gHWAhIB3AIqAhIB4gHoAe4B9AJ+AfoCAAIGAgwCEgIYAh4CJAIqAjACNgI8AkICSAJOAlQCWgJgAmYCbAJmAmwCZgJsAmYCbAJyAngCfgKEAoQChAABAskF8AABAyAF8AABA1cF8AABA3EF8AABAXwF8AABA/oF8AABAyIF8AABAz4F8AABAxkF8AABBGYF8AABAxQF8AABAuUF8AABAV4GLwABAV8GLwABBC8EewABAqkEewABAtkEewABAlUEewABAtQEewABApwEewABA7IEewABApMEewABBCcEewABAsEF8AABA+MF8AABAf4F8AABAroEewABBGoEewABAroF8AABAe4F8AABAl0F8AABA40F8AABAt0EewABAr8EewABArIF8AABAxYF8AABA6IF8AABAp4F8AABAWQF8AABAXkF8AABAlkF8AABA2YF8AABA20F8AABAr8F8AABAloEewABAYoF8AABAvkF8AABAX4F8AABAscF8AABAXoF8AABAuMF8AABApUEewABAs0F8AABAlQEewABA0gF8AABAuYF8AABArwEewABAsEEewABAV8EewABAwkF8AABBFoF8AABBAQF8AABApMF8AABA28F8AABAV4EewABAAwAEgABAEIATgAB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AAD/kP/c/5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAjQAAAFYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/JAAAAAP/JAAAAAAAAAAAAAAAAAAAAAAAAAAD/yf/J/9MAAAAAAAAAAAAA/8kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7TAAD+3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABWAAAAJgAAAAD/WQAA/1kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/30AAP99AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP9hAAD/RAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/0wAm/9MAAP/cAAAAAAAAAAAAAAAA/9wAAP+3/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACYAAAAmACYAAAAAAAAAAAAA/2H/wf91/6QAAP88AAAAAAAAAAAAAAAAAAAAAAAA/7cAAP+3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/2H/Yf/BAAD/pP88/7cAAAAA/0QAcv9EAHIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/woAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+3AAD+rf+3/ub/YQAA/sEAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/3UAAP+3AAAAAAAAAAAAAAAAAAAAAAAA/7cAAAAAAAAAAP6tAAAAAAAAAAAAAAAAAAD+rQAA/ogAAAAA/tz+0/7J/5D/YQAAAAAAAAAAAC8AAAAAAAAAAAAA/vj+8P7wAAAAAP7w/x/+8P8fAAD/H/8NAAAAAP74/zz+8P7w/2H/HwAAAAAAAAAA/2EAAAAAAAAALwAAAAAAAAAAAAAAAAAAAAD++AAA/vgAAAAAAAAAAAAA/xUAAP+kAAAAAAAAAAAAJgAAAAAASwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP74AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+YQAA/ub/KQAA/poAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP5hAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD++AAA/6QAAAAAAAAAAAAAAAAAAAAmAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/tMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQBUAA4AIgAjACQAJQAnACgALAAtADAAMQAyADMANAA1ADYANwA4ADkAOgA7AEIARwBMAFMAVwBYAFoAgACBAIIAgwCEAIYAhwCQAJIAkwCUAJUAlgCYAJkAmgCbAJwAnQCgAKEAogCjAKQApQC9AL8AwADCAMQAxgDIAMoAzADOANAA3gD5AP0BAAEBARQBFQEYARkBHgEgASQBLgE4AT0DPwNHA0kDSwNNAAIAQgAiACIAAQAjACMAAgAkACQAAwAlACUABAAnACcABQAoACgABgAsACwABwAtAC0ACAAwADAACQAxADEACgAyADIACwAzADMADAA0ADQADQA1ADUADgA2ADYADwA3ADcAEAA4ADgAEQA5ADkAEgA6ADoAEwA7ADsAFABCAEIAFQBHAEcAFgBMAEwAFwBTAFMAGABXAFcAGQBYAFgAGgBaAFoAGwCAAIQAAQCGAIYAFACHAIcAAwCQAJAABACSAJYACQCYAJgAHACZAJwADwCdAJ0AEwCgAKUAFQC9AL0AGwC/AL8AGwDAAMAAAQDCAMIAAQDEAMQAHQDGAMYAAwDIAMgAAwDKAMoAAwDMAMwAAwDOAM4ABADQANAABADeAN4ABgD5APkACAD9AP0ACAEAAQAAHgEBAQEAHwEUARQADAEVARUAGAEYARgADAEZARkAGAEeAR4ADQEgASAADQEkASQAIAEuAS4ADwE4ATgAEwE9AT0AFANHA0cAIQNJA0kAIgNLA0sAIwNNA00AIgACAG0ADQANAAEADgAOAAIADwAPAAMAGwAcAAQAIgAiAAUAJAAkAAYAKwArAAcAMAAwAAgANAA0AAkANQA1AAoANgA2AAsANwA3AAwAOAA4AA0AOQA5AA4AOgA6AA8AQgBCABAARABEABEARgBGABIASgBKABMATQBNABQAUABQABUAUwBTABYAVABUABcAVgBWABgAVwBXABkAWABYABoAWgBaABsAgACEAAUAhgCGABwAhwCHAAYAkgCWAAgAmACYAB0AmQCcAAsAnQCdAA8AoACgAB4AoQChABAAogClAB4ApgCmAB8ApwCnABEAqACoACAAqQCpABIAqgCrACAAsgCyACEAswCzABUAtAC2ACEAuAC4ACIAuQC5ACMAugC6ABgAuwC8ACMAvQC9ABsAvwC/ABsAwADAACQAwQDBACUAwgDCACQAwwDDACUAxADEACQAxQDFACUAxgDGAAYAxwDHABEAzADMAAYAzQDNABEA0wDTACYA1QDVACYA1wDXACYA2QDZACYA2wDbABIBDQENACYBDwEPACYBEQERACYBEgESACcBEwETACgBFQEVABYBFwEXACkBGQEZABYBGgEaACoBHAEcACoBHgEeAAkBHwEfABcBIAEgAAkBIQEhABcBIgEiACsBJAEkACwBKAEoAC0BKQEpAC4BKgEqAC0BKwErAC4BLAEsAC0BLQEtAC4BLgEuAAsBLwEvABgBMAEwAC0BMQExAC4BMwEzAC4BNAE0AC8BNgE2ADABNwE3ADEBOAE4AA8BowGjACUBqwGrACYBrQGtACYCswKzAC8CtQK1AC8CtwK3ADIDJQMlADADJgMmADMDSANIADQDSQNJADUDTANMADYDTQNNADcAAAABAAAACgDcAQIAFERGTFQAemFyYWIAzmFybW4AzmJyYWkAzmNhbnMAzmNoZXIAzmN5cmwAhGdlb3IAzmdyZWsAhGhhbmkAzmhlYnIAzmthbmEAzmxhbyAAzmxhdG4AkG1hdGgAzm5rbyAAzm9nYW0AznJ1bnIAznRmbmcAznRoYWkAzgAEAAAAAP//AAAABAAAAAD//wABAAAAKAAGSVNNIAAyS1NNIAAyTFNNIAAyTlNNIAAyU0tTIAAyU1NNIAAyAAD//wACAAAAAQAA//8AAwAAAAEAAgAAAAAAA2NjbXAAFGxpZ2EAGmxvY2wAIAAAAAEAAAAAAAEAAgAAAAEAAQAFAAwDAgMWA1oDnAAGAAAAAQAIAAIAEgBSAFIAUgADAAACfgK2AAIACgBKAEsAAADvAO8AAgHRAeUAAwIOAhUAGAIXAhcAIAIbAh0AIQIhAiIAJAIkAiQAJgJgAmAAJwL+Av4AKAACAFwAIgA7AAMAQwBDAAMARQBFAAMARwBHAAMASQBJAAMASgBLAAEATABNAAMAVQBVAAMAgACWAAMAmACfAAMAwADAAAMAwgDCAAMAxADEAAMAxgDGAAMAyADIAAMAygDKAAMAzADMAAMAzgDOAAMA0ADQAAMA0gDSAAMA1ADUAAMA1gDWAAMA2ADYAAMA2gDaAAMA3ADcAAMA3gDeAAMA4ADgAAMA4gDiAAMA5ADoAAMA6gDqAAMA7ADsAAMA7gDuAAMA7wDvAAEA8ADwAAMA8gDyAAMA/AEDAAMBBQEFAAMBBwEHAAMBCgEKAAMBDAEMAAMBDgEOAAMBEAEQAAMBEgESAAMBFAEUAAMBFgEWAAMBGAEYAAMBGgEaAAMBHAEcAAMBHgEeAAMBIAEgAAMBIgEiAAMBJAEkAAMBJgEmAAMBKAEoAAMBKgEqAAMBLAEsAAMBLgEuAAMBMAEwAAMBMgEyAAMBNAE0AAMBNgE2AAMBOAE5AAMBOwE7AAMBPQE9AAMBPwE/AAMBRgFGAAMBUAFQAAMBUgFSAAMBVAFUAAMBdwF4AAMBjQGNAAMBjwGPAAMBkQGRAAMBkwGTAAMBogGiAAMBqgGqAAMBrAGsAAMB0QHlAAIB5wHqAAQB7QIEAAQCCgINAAQCDgIVAAICFgIWAAQCFwIXAAICGAIaAAQCGwIdAAICHgIfAAQCIQIiAAICIwIjAAQCJAIkAAICYAJgAAEC/gL+AAEAAwAIABYAJgAAAAEAAQACAAEAAAAEAAAAAQACAAQAAgABAAAABAAAAAEAAwAEAAQAAgABAAAABAADAAgAFgAmAAEAAwABAAAAAQAAAAMAAgAEAAMAAQAAAAEAAAADAAMABAAEAAMAAQAAAAEAAAADAAEAAAABAAgAAQAGAn0AAQABAQoABAAAAAEACAABADYAAQAIAAUADAAUABwAIgAoA3oAAwBHAE0DeQADAEcASgN4AAIATQN3AAIASgN2AAIARwABAAEARwABAAAAAQAIAAIAHgAMA38DfQOAA34DggODA3wDngOEA4EDhQOGAAEADAHRAdIB0wHUAdcB2AHZAdsB3AHdAeAB4gABAAAAAQAIAAIAEAAFAPEBwQObA5wDnQABAAUASgBLAO8CYAL+" : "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//8Ayf51BIsHbRAnA5gEoQF1EiYAJgAAEAcAeAC+AAD//wBx/nUEfwZIEiYARgAAECcByQCHAAAQBgB4SwD//wDJAAAEIwdPECcDmQR2AXQSBgAnAAD//wAvAAAC+AeJECcB1wPgAXUSBgBHAAD//wBz/+MFiwcYEiYAKAAAEAcBxwEyASL//wBx/lYEWgX2EiYASAAAEAYBx0kA//8AyQAABTsHThAnA5kFFAFzEgYAKQAA//8AuAAABGQHUhAnAdcDFgE+EgYASQAA//8Ayf6JBTsF1RAnAfMFAgAAEgYAKQAA//8Auv6JBGQGFBAnAfMEjwAAEgYASQAA//8AyQAABTsHUBImACkAABAHAGgBCAFA////7QAABGQHThAnAdgDFgE+EgYASQAA//8AEf50BTsF1RImACkAABAHAHj+7v////8AAv50BGQGFBImAEkAABAHAHj+3/////8Ayf45BTsF1RImACkAABAHAf4FCgAA//8Auv45BGQGFBImAEkAABAHAf4ElQAA//8AAP52ApQF1RImACoAABAHAc//SgAA////0/52AmcGFBAnAc//HQAAEgYASgAA//8ABwAAAlkIWhImACoAABAHA6D+dAAA////9AAAAkYHFhImAPEAABAHA6D+Yf68//8AyQAABWoHbBAnA5IE4gF2EgYALAAA//8AugAABJwHbBAnA5IDWgF2EgYATAAA//8Ayf6JBWoF1RImACwAABAHAfME3AAA//8Auv6JBJwGFBImAEwAABAHAfMEkQAA//8Ayf7ABWoF1RImACwAABAHAcgBDQAA//8Auv7ABJwGFBImAEwAABAGAch2AP//AMn+iQRqBdUQJwHzBJoAABAGAC0AAP//AMn+iQGEBhQQJwHzAycAABAGAE0LAP//AAP+igRqB2sQJwHUAyoBdRAnAfMEmQABEgYALQAA/////f6JAlMHMRAnAG//KAE7EAYCawAA//8Ayf7ABGoF1RImAC0AABAHAcgAjgAA////9P7AAkoGFBAnAcj/HwAAEgYATQAA//8Ayf4UBGoF1RAnAcUAl/kmEgYALQAA////3v4UAlwGFBAnAcX/HfkmEgYATQAA//8AyQAABh8HbBAnA5IFcwF2EgYALgAA//8AugAABx0GZhImAE4AABAHAHQBlAAA//8AyQAABh8HTxAnA5kFdwF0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BgQAyQJcAMkCXP+WBT8AyQR1AMkG5wDJBfwAyQZMAHME0wDJBkwAcwWPAMkFFACHBOP/+gXbALIFeQAQB+kARAV7AD0E4//8BXsAXAMfALACsgAAAx8Axwa0ANkEAP/sBAAAqgTnAHsFFAC6BGYAcQUUAHEE7ABxAtEALwUUAHEFEgC6AjkAwQI5/9sEogC6AjkAwQfLALoFEgC6BOUAcQUUALoFFABxA0oAugQrAG8DIwA3BRIArgS8AD0GiwBWBLwAOwS8AD0EMwBYBRcBAAKyAQQFFwEABrQA2QKLAAADNQE1BRcArAUXAIEFFwBeBRcAUgKyAQQEAABcBAAA1wgAARsDxQBzBOUAnga0ANkC4wBkCAABGwQAANUEAADDBrQA2QM1AF4DNQBiBAABcwUXAK4FFwCeAosA2wQAASMDNQCJA8UAYATlAMEHwQCJB8EAiQfBAGIEPwCPBXkAEAV5ABAFeQAQBXkAEAV5ABAFeQAQB8sACAWWAHMFDgDJBQ4AyQUOAMkFDgDJAlwAOwJcAKICXP/+AlwABgYzAAoF/ADJBkwAcwZMAHMGTABzBkwAcwZMAHMGtAEZBkwAZgXbALIF2wCyBdsAsgXbALIE4//8BNcAyQUKALoE5wB7BOcAewTnAHsE5wB7BOcAewTnAHsH2wB7BGYAcQTsAHEE7ABxBOwAcQTsAHECOf/HAjkAkAI5/94COf/0BOUAcQUSALoE5QBxBOUAcQTlAHEE5QBxBOUAcQa0ANkE5QBIBRIArgUSAK4FEgCuBRIArgS8AD0FFAC6BLwAPQV5ABAE5wB7BXkAEATnAHsFeQAQBOcAewWWAHMEZgBxBZYAcwRmAHEFlgBzBGYAcQWWAHMEZgBxBikAyQUUAHEGMwAKBRQAcQUOAMkE7ABxBQ4AyQTsAHEFDgDJBOwAcQUOAMkE7ABxBQ4AyQTsAHEGMwBzBRQAcQYzAHMFFABxBjMAcwUUAHEGMwBzBRQAcQYEAMkFEv/lB1QAyQWPAHgCXP/kAjn/0wJcAAMCOf/yAlz/9QI5/+QCXACwAjkAlgJcAMkCOQDBBLgAyQRyAMECXP+WAjn/2wU/AMkEogC6BKIAugR1AMkCOQDBBHUAyQI5AIgEdQDJAwAAwQR1AMkCvADBBH//8gJGAAIF/ADJBRIAugX8AMkFEgC6BfwAyQUSALoGggDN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A9H+gAABA6oAAAABAtAAAAABAqYAAAABAon+UgABBBQAAAABAnMAAAABAfQAAAABAn0AAAABATsAAAABArcAAAABAsQAAAABATf+UgABAycAAAABARb+egABAmD+UgABAuwAAAABAmYAAAABAuz+iQABAmb+iQABAuz+vwABAmb+vwABAuz+dAABAmb+dAABAuz+FQABAmb+FQABAS8AAAABAR8AAAABA5MAAAABAegAAAABAAwARgABASIB+AACAAkB0AHkAAACDQISABUCFAIUABsCFgIWABwCGgIcAB0CIAIhACACIwIjACIDkQObACMDswOzAC4AAgAkABEAGgAAACIAOwAKAEIAWwAkAJgAmAA+AKYApwA/ALAAsABBALgAuABCAL4AvgBDAMQAxQBEAM8AzwBGAOYA5wBHAPEA8QBJAPgA+ABKAQsBCwBLARMBEwBMASYBJwBNATMBMwBPAT8BQABQAUMBQwBSAUYBRwBTAUwBTABVAU4BVABWAVYBVwBdAVkBWwBfAV0BXQBiAV8BXwBjAWQBZABkAWcBaABlAWoBbgBnAXIBeQBsAaoBqgB0AcABwAB1AkACRwB2Ay4DLwB+A5wDnACAA7ADsgCBAC8AAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAAC+AAAAxAAAAMQAAADQAAAAygAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAAANAAAADQAAAA0AAB/ooDbwAB/gAEcgAB/ooEcgAB/gAEewCEAQoBCgEKAQoBCgEKAQoBCgEKAQoBggGCAcQCVAHWAdYB4gIAAe4BEAHWARYBHAJsAk4B1gJOAXYBIgIeASgBggEuATQCKgI8AYgCEgE6AloBQAG4AUYCEgFMAUwCEgISAVIBpgF8AaABWAI2AgwCGAGyAV4BZAFqAjACNgJOAXABoAF2AXwCEgGCAYgCWgGOAZQBmgGgAaYBrAIeAhgBsgG4AhICEgG+AcQCWgHKAk4B0AHWAdwB4gHoAe4B7gH0AhIB+gJsAk4CAAIGAgwCEgIYAh4CGAIeAiQCKgIwAjwCNgI8AkICSAJOAnICVAJaAlQCWgJUAloCVAJaAmACZgJsAnICcgJyAAECiwXwAAEBLgXwAAEBKgXwAAEDcwXwAAECkwXwAAEC7gXwAAED9QXwAAECzQXwAAECpAR7AAEClgR7AAECagR7AAEBHwYvAAED6QR7AAECbwR7AAECXgR7AAEDRwR7AAECYgR7AAED4wR7AAECfQXwAAECcwR7AAECvAXwAAECSgR7AAEDqgXwAAEBUQXwAAEBHQR7AAECpgR7AAECiQR7AAEEFAR7AAECfQR7AAEB4AXwAAECXAXwAAEDTAXwAAECWAXwAAECxAXwAAECngXwAAEBOwXwAAEDXAXwAAECvwXwAAEBLwXwAAEBFwXwAAECggXwAAEDAgXwAAECwAXwAAECJwR7AAEBFgXwAAEBGgXwAAECcwXwAAECpwXwAAECcgXwAAECYAR7AAECFwR7AAECvgXwAAEClgXwAAECiAR7AAEDJwXwAAEC7AXwAAED/gXwAAEDkwXwAAEB6AXwAAEC9QXwAAEBHwR7AAEADAASAAEARABQAAEAAQH4AAEAFwAiACYAKgAwADYAOgA7AEIARgBKAFAAVgBaAFsAmAC4APEBRgFXAV8BdwF4AXkAAQAAAAYAAf30AAAAFwAwADYAfgCEADwAQgBIAE4AVAByAGwAWgBgAGYAhABsAHIAeAB+AIQAigCQAJYAAQTYAAAAAQPAAAAAAQLuAAAAAQKcAAAAAQK+//4AAQOzAAAAAQNsAAAAAQQbAAAAAQD6/lYAAQIXAAAAAQJ0AAAAAQE+AAAAAQJcAAAAAQFYAAAAAQMoAAAAAQK+AAAAAQKWAAAAAQKI/lIAAgAAAAEACAACHvAABAAAH7AhiAA0AEwAAAAAAAAAAP/T/7cAAAAAAAAASwByADkASwAA/0QAAP+I/63/mv8NAAAAAAAAAAAAAAAAAAAAAAAAAAAAJgAAAAAAAAAA/8kAAAAA/9wAAAAAAAAAAAAAAAAAAAAmAAD/0wAAAAAAAAAAAAAAAAAAAAAASwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9P/3P/cADkAAP/cAAAAAP/cAAD/3P/cAAD/YQAA/33/kAAA/2EAAAAA/9z/3P/c/7cAAAAAAAAAAP/cAAAAAP/cAAD/iP+tAAD/df+3AAAAAP/cAAD/3AAA/9wAAAA5AAD/3P/c/9z/3P/c/9z/3P/cAAAAAP/c/9z/YQAAAAD/kP+t/2H/df/c/9z/rf+Q/vj/AwAvAAAAAAAAAAAAAAAA/9wAAAAA/9wAAP/cAAD/3AAAAAD/wf+3AAD/kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/8H/3AAA/9wAAAAAAAAAAAAAAAAAAAAA/9wAAAAAAAAAAAAA/9z/3AAAAAD/3AAAAAAAAP+3AAD/kAAA/9wAAAAA/7f/kP+Q/60AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/cAAAAAAAAAAAAAAAAACYAAAAAAAAAAAAA/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9wAAAAA/5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/c/9wAAAAAAAAAAAAAAAAAAP/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/5AAAAAAAAAAAAAA/9P/yf9EAAAAAP63/2H/RAAAAAAAAAAAAAAAAAAAAAD/3P/cAAAAAAAAAAAAAAAA/0QAAAAA/5AAAAAA/2sAAAAA/7f/awAAAAD/kAAAAAAAAP9EAAAAAAAAAAD/RP+QAAD/t/+Q/0T/RAAAAAAAAAAAAAAAAP+QAAAAAP9r/7cAAP/c/9z/kAAAAAAAAP9EAAD/twAAAAD/0wAA/ogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7cAAAAAAAAAAP+aAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/T/9P/yQAAAAD/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7f/wf+3AAD/twAAAAD/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9z/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/t//B/5AAAP8pAAAAAP/cAAD/kAAAAAAAAAAA/5AAAAAA/2H/yQAA/7cAAP+3AAD/3AAAAAD/mgAAAAAAAAAAAAD/mgAAAAAAAP+aAAAAAAAA/2v/fQAAAAD/kP/c/5oAAP+a/5oAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/B/8EAAAAA/9wAAAAAAC8AAAAAAAAAAAAAAAD/twAAAAD+5v+a/x//RAAA/vAAAAAAAAAAAP/cAAAAAAAAAAAAAP/cAAAAAAAA/9wAAAAAAAD/RAAAAAAAAAAAAAD/3AAA/9z/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/mH95gAAAAAAOf+t/9z/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3AAA/33/kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/0//c/0QAAP/T/sEAAP99AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/TAAD/pAAAAAD/twAAAAD/0wAA/9z/t//c/9wAAP/cAAAAAAAAAAD/3AAAAAAAAP+k/7cAAP+3/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmACb+twAAADkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9P/3P99AAD/rf+3/8H/rQAA/5oAAAAAAAAAAAAAAAAAAP9rAAD/kP+tAAD/fQAA/9MAAAAA/6QAAAAAAAAAAAAA/6QAAAAAAAD/pAAAAAAAAP+Q/5D/3AAA/5r/0/+kAAD/pP+kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/a/99/9wAAAAAAAAAAAAmAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/0T/Df8f/2EAAP+IAAAAAAAAAAAAAAAAAAD/3AAAAAAAAAAAAAAAAP6t/qQAAP6kAAAAAP/BAAAAAP6k/tP+rQAA/skAAP6tAAD+wf9E/5AAAP+I/xH+4AAA/vT+5wAAAAD+pAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/0/74AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+I/vj/Wf99AAAAAAAAAAAAAAAA/9wAAAAAAAAAAAAAAAAAAAAAAAD/YQAAAAD/YQAAAAD/0wAAAAD/YQAAAAAAAP91AAAAAAAA/8n/Tv+QAAAAAP9h/2EAAP9h/3UAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+5gAA/63/Ff+I/5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP99AAAAAP+IAAAAAP/TAAAAAP+I/6QAAAAA/7cAAAAAAAD/3P+Q/9wAAAAA/33/iAAA/4j/twAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9wAAP74AAD/mgAAAAAAAAAA/2sAAAAAAAAAAP99AAAAAP/cAAAAAAAAAAAAAAAAAAAAAAAA/6QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/5AAAAAA/2sAAP+kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/Yf+t/9MAAP8N/mH+8P9hAAD/kAAAAAAAAAAA/5AAAAAAAAAAAAAAAAAAAAAAAAD+5gAAAAD+8AAAAAD/twAAAAD+8AAAAAAAAP8VAAAAAAAAAAD/H/9rAAD/kP7m/vAAAP7w/xUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+Q/9z++AAA/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9z/3P/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+Q/2v/twAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3AAAAAD/3AAA/9z/t//cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBAAD/FQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/cAAAAAP+3AAAAAAAAAAAAAP+3AAAAAAAA/8EAAAAAAAD/twAAAAAAAAAA/9z/twAA/7f/wQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/a/+Q/6QAAAAm/9wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP9r/7f/fQAA/33/RP/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9P/3P/TAAD/3AAAAAD/3P/T/9wAAAAAAAAAAAAA/8kAAP+3AAAAAAAAAAD/0wAA/9MAAAAAAAD/0wAAAAAAAABIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVv7JAAD/yf9h/5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9z/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/c/vAAAAAA/0T/kAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/KQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9wAAP/BAAAAAAAAAAAAAP/BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/wQAA/8EAAAAAAAD/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P7c/2sAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9z/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/tMAAAAAAAAAAAAA/9z/3P/cAAD/3P/cAAAAAAAA/5AAAP+Q/9wAAP9rAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9z/3AAA/9wAAAAAAJf/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/7f/t//c/9wAAAAA/9z/3AAAAAD/RAAA/07/kP+Q/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/cAAD/3AAAAAAAAP/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/0//c/9wAOQAA/9wAAAAA/9wAAP/c/9wAAP9hAAD/ff+QAAD/YQAAAAD/3P/c/9z/twAAAAAAAAAA/9wAAAAA/9wAAP+I/60AAP91/7cAAAAA/9wAAP/cAAD/3AAAADkAAP/c/9wAAP/c/9wAAP/c/9wAAAAA/9z/3P9hAAAAAP+Q/63/Yf91AAAAAAAAAAD++P8DAC8AAP/T/9z/3AA5AAD/3AAAAAD/3AAA/9z/3AAA/2EAAP99/5AAAP9hAAAAAP/c/9z/3P+3AAAAAAAAAAD/3AAAAAD/3AAA/4j/rQAA/3X/twAAAAD/3AAA/9wAAP/cAAAAOQAA/9z/3AAA/9z/3AAA/9z/3AAAAAD/3P/c/2EAAAAA/5D/rf9h/3UAAAAAAAD/kP74/wMALwAA/9P/3P/cADkAAP/cAAAAAP/cAAD/3P/cAAD/YQAA/33/kAAA/2EAAAAA/9z/3P/c/7cAAAAAAAAAAP/cAAAAAP/cAAD/iP+tAAD/df+3AAAAAP/cAAD/3AAA/9wAAAA5AAD/3P/cAAD/3P/cAAD/3P/cAAAAAP/c/9z/YQAAAAD/kP+t/2H/dQAAAAAAAP+Q/vj/AwAvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/rf+k/5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/3P/cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACYAAAAAAAD/a/+3AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/9wAAP9EAAAAJgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/kP+Q/60AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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ACQAhgCGACYAhwCHACcAkACQAAQAkgCWAAsAmQCcABEAnQCdABUAngCeACgAnwCfACkAqACrABcAsACwACoAsQCxABoAsgC2ABsAvQC9ACAAvwC/ACAAwADAACsAwgDCACsAxADEACwAxgDGACcAzADMACcAzgDOAAQA0ADQAC0A2wDbABcA3gDeAAYA+QD5AAoA/QD9AAoBAAEAAC4BCAEIABoBFAEUAA4BFQEVABwBGAEYAA4BGQEZAC8BHgEeAA8BIAEgAA8BJAEkADABLgEuABEBOAE4ABUBPQE9ABYDQANAADEDTANMADIDTgNOADMAAgCZAA4ADgABAA8ADwACABsAGwADACIAIgAEACMAIwAFACQAJAAGACUAJQAHACcAJwAIACgAKAAJACkAKQAIACsAKwAKACwALQAIADAAMAALADEAMQAIADIAMgAMADMAMwAIADQANAANADUANQAOADYANgAPADcANwAQADgAOAARADkAOQASADoAOgATADsAOwAUAEIAQgAVAEQARAAWAEUARQAXAEYARgAYAEcARwAZAEgASQAaAEoASgAbAE0ATQAcAE4ATgAaAE8ATwAdAFAAUAAeAFIAUgAXAFMAUwAfAFQAVAAgAFUAVQAhAFYAVgAiAFcAVwAjAFgAWAAkAFkAWQAlAFoAWgAmAGsAawAnAHsAewAoAIAAhAAEAIYAhgApAIcAhwAqAJIAlgALAJkAnAAPAJ0AnQATAJ4AnwAIAKAAoAArAKEAoQAVAKIApQArAKcApwAWAKgAqAAsAKkAqQAYAKoAqwAsALAAsAAtALEAsQAdALIAsgAuALMAswAeALQAtgAuALkAuQAvALoAugAiALsAvAAvAL0AvQAmAL8AvwAmAMAAwAAwAMEAwQAxAMIAwgAwAMMAwwAxAMQAxAAwAMUAxQAxAMYAxgAGAMcAxwAyAMgAyAAzAMkAyQA0AMoAygAzAMsAywA1AMwAzAAGAM0AzQAyAM4AzgAHAM8AzwA2ANEA0QA3ANMA0wA4ANUA1QA4ANcA1wA4ANkA2QA4ANsA2wAYANwA3AAzAN4A3gA5AN8A3wAaAOAA4AAzAOIA4gA6AO8A7wA7APMA8wA7APkA+QAIAP0A/QAIAQgBCAAdAQwBDAAzAQ0BDQA8AQ4BDgAzAQ8BDwA8ARABEAA9AREBEQA8ARQBFAAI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");
      p.addFont(n, "SR", style);
    });
    const logo = document.querySelector(".logo img");
    await logo.decode();
    const c = document.createElement("canvas");
    c.width = c.height = 240;
    c.getContext("2d").drawImage(logo, 0, 0, 240, 240);
    const badge = c.toDataURL("image/jpeg", 0.94),
      green = "#086643",
      ink = "#193b34",
      grey = "#50695f",
      accent = "#db7110";
    const font = (s = 10, b = false, color = ink) =>
      p
        .setFont("SR", b ? "bold" : "normal")
        .setFontSize(s)
        .setTextColor(color);
    const clean = (t) =>
      String(t)
        .normalize("NFC")
        .replace(/[\u0000-\u0009\u000b-\u001f]/g, " ");
    let y = 0;
    function header() {
      p.addImage(badge, "JPEG", 16, 6, 23, 23, "logo");
      font(13, true, green).text("SUNRISE   /   PHÒNG KINH DOANH", 42, 16);
      font(8, false, grey).text("HỒ SƠ NỘI BỘ    •    BẢN MÔ PHỎNG", 42, 22);
      font(9, true, green).text(x.code, 193, 16, { align: "right" });
      font(9, true, accent).text(docStates[x.status], 193, 22, {
        align: "right",
      });
      p.setDrawColor(green).setLineWidth(0.5).line(17, 30, 193, 30);
      y = 39;
    }
    function need(h) {
      if (y + h > 274) {
        p.addPage();
        header();
        return true;
      }
      return false;
    }
    function para(t, s = 10, b = false, color = ink, space = 3) {
      font(s, b, color);
      const lines = p.splitTextToSize(clean(t), 175);
      for (let line of lines) {
        need(s * 0.48);
        font(s, b, color).text(line, 17, y);
        y += s * 0.48;
      }
      y += space;
    }
    function section(t) {
      need(20);
      para(t, 11, true, green, 2);
    }
    function grid(h, rows) {
      const n = h.length,
        w = 176 / n;
      function row(values, top) {
        font(8, top);
        let cells = Array.from({ length: n }, (_, i) =>
          p.splitTextToSize(clean(values[i] ?? ""), w - 5),
        );
        let height = Math.max(...cells.map((a) => a.length)) * 4 + 4;
        if (y + height > 274 && !top) {
          p.addPage();
          header();
          row(h, true);
        }
        for (let i = 0; i < n; i++) {
          p.setFillColor(top ? green : "#f2f7f4").rect(
            17 + i * w,
            y - 3,
            w - 0.4,
            height - 0.45,
            "F",
          );
          font(8, top, top ? "#ffffff" : ink).text(
            cells[i],
            19 + i * w,
            y + 1.8,
            { lineHeightFactor: 1.4 },
          );
        }
        y += height;
      }
      need(24);
      row(h, true);
      for (let a of rows) row(a, false);
      y += 5;
    }
    header();
    para((custom?x.title:docTitle(x.type)).toLocaleUpperCase("vi"), 15, true, green);
    para("Kính gửi Tổng Giám đốc Công ty", 11, true);
    (custom?x.meta:docMeta(x)).forEach((t) => para(t, 9, false, grey, 1));
    y += 4;
    for (let [l, t] of (custom?x.content:docText(x))) {
      need(14);
      para(l, 10, true, l === "Cần lưu ý" ? accent : green, 0);
      para(t);
    }
    let g = x.data.graph,
      max = Math.max(1, ...g.items.map((k) => k[1]));
    if(g.label)section(g.label);
    for (let [n, v] of g.items) {
      need(13);
      let label = clean(n);
      font(9);
      while (label.length > 1 && p.getTextWidth(label) > 116)
        label = label.slice(0, -1);
      p.text(label, 17, y);
      font(9, true).text(money(v), 193, y, { align: "right" });
      p.setFillColor("#e6f0ea").rect(17, y + 2, 176, 3, "F");
      if (v) p.setFillColor(green).rect(17, y + 2, (176 * v) / max, 3, "F");
      y += 11;
    }
    for (let z of x.data.list) {
      need(z.info ? 51 : 38);
      section(z.title);
      if (z.info) para(z.info, 9, false, grey);
      grid(z.headers, z.rows);
    }
    need(39);
    section("Lịch sử trình duyệt");
    let hist = [];
    for (let [t, r, a, n] of x.history) {
      hist.push([dateAt(t), r, a, n ? "Có ý kiến" : "—"]);
    }
    grid(["Thời gian", "Vai trò", "Thao tác", "Ghi chú"], hist);
    for (let [t, r, a, n] of x.history)
      if (n) para(dateAt(t) + " • " + a + " — " + n, 9);
    need(36);
    y += 3;
    for (let [pos, name] of [
      [60, "TỔNG GIÁM ĐỐC"],
      [150, "GIÁM ĐỐC KINH DOANH"],
    ]) {
      font(10, true).text(name, pos, y, { align: "center" });
      font(8, false, grey).text("(Ký, ghi rõ họ tên)", pos, y + 5, {
        align: "center",
      });
    }
    for (let i = 1; i <= p.getNumberOfPages(); i++) {
      p.setPage(i);
      p.setDrawColor("#cedeD6").line(17, 279, 193, 279);
      font(8, false, grey).text(
        "SUNRISE DEMO   •   Không có chữ ký số",
        17,
        285,
      );
      p.text("Trang " + i + " / " + p.getNumberOfPages(), 193, 285, {
        align: "right",
      });
    }
    p.save(
      x.code +
        "-" +
        ["nhap", "cho-duyet", "bo-sung", "da-duyet", "tu-choi"][x.status] +
        ".pdf",
    );
  } catch (e) {
    loadingPDF = null;
    console.error(e);
    no("Không thể xuất PDF. Kiểm tra kết nối và thử lại.");
  }
}
pages.push("Báo cáo & trình duyệt");
rights[0].splice(1, 0, 15);
rights[1].splice(1, 0, 15);

/*
Format: https://www.debian.org/doc/packaging-manuals/copyright-format/1.0/
Upstream-Name: DejaVu fonts
Upstream-Author: Stepan Roh <src@users.sourceforge.net> (original author),
                  see /usr/share/doc/fonts-dejavu-core/AUTHORS for full list
Source: https://dejavu-fonts.github.io/

Files: *
Copyright: Copyright (c) 2003 by Bitstream, Inc. All Rights Reserved. 
 Bitstream Vera is a trademark of Bitstream, Inc.
 DejaVu changes are in public domain.
License: bitstream-vera
 Permission is hereby granted, free of charge, to any person obtaining a copy
 of the fonts accompanying this license ("Fonts") and associated
 documentation files (the "Font Software"), to reproduce and distribute the
 Font Software, including without limitation the rights to use, copy, merge,
 publish, distribute, and/or sell copies of the Font Software, and to permit
 persons to whom the Font Software is furnished to do so, subject to the
 following conditions:
 .
 The above copyright and trademark notices and this permission notice shall
 be included in all copies of one or more of the Font Software typefaces.
 .
 The Font Software may be modified, altered, or added to, and in particular
 the designs of glyphs or characters in the Fonts may be modified and
 additional glyphs or characters may be added to the Fonts, only if the fonts
 are renamed to names not containing either the words "Bitstream" or the word
 "Vera".
 .
 This License becomes null and void to the extent applicable to Fonts or Font
 Software that has been modified and is distributed under the "Bitstream
 Vera" names.
 .
 The Font Software may be sold as part of a larger software package but no
 copy of one or more of the Font Software typefaces may be sold by itself.
 .
 THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
 OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT,
 TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL BITSTREAM OR THE GNOME
 FOUNDATION BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING
 ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES,
 WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF
 THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE
 FONT SOFTWARE.
 .
 Except as contained in this notice, the names of Gnome, the Gnome
 Foundation, and Bitstream Inc., shall not be used in advertising or
 otherwise to promote the sale, use or other dealings in this Font Software
 without prior written authorization from the Gnome Foundation or Bitstream
 Inc., respectively. For further information, contact: fonts at gnome dot
 org.


*/
const vaultStorage = "sunrise.master.2026.v1",
  utf8 = new TextEncoder();
let vaultKey = null,
  vaultDocs = [],
  vaultRevision = null,
  vaultBusy = false,
  vaultTimer;
const decode64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
function vaultLock() {
  clearTimeout(vaultTimer);
  vaultKey = null;
  vaultDocs = [];
  network = null;
  staged = null;
  nf = {};
  netTab = 0;
  deskFilter = -1;
  vaultRevision = null;
  pop.close();
  pop.replaceChildren();
  note.textContent = "";
  go(16);
}
function resetTimeout() {
  if (vaultKey) {
    clearTimeout(vaultTimer);
    vaultTimer = setTimeout(vaultLock, 15 * 60 * 1000);
  }
}
for (const event of ["pointerdown", "keydown", "touchstart"])
  document.addEventListener(event, resetTimeout, { passive: true });
window.addEventListener("pagehide", () => {
  if (vaultKey) vaultLock();
});
function vaultForm() {
 const init=!localStorage.getItem(vaultStorage)
 if(init&&R!==1)return box("Đại lý chính","<p>Chưa có dữ liệu trên trình duyệt này. Chọn GĐ kinh doanh để nhập file Excel lần đầu.</p>",btn("Chọn vai trò","login()"))
  return box(
    "Dữ liệu đại lý SUNRISE • 2026",
    '<div style="max-width:550px;margin:24px auto"><h2>Mở danh sách chính</h2><p>'+(init?'Chọn file Excel phân loại đại lý (.xlsx) và tệp khóa riêng. Dữ liệu chỉ lưu trên máy này.</p><label>Danh sách Excel<input type=file id=firstExcel accept=".xlsx"></label>':'Chọn tệp khóa đã dùng khi nhập danh sách trên trình duyệt này.</p>')+'<label>Tệp khóa .txt<input type=file accept=".txt,text/plain" id=keyFile></label><label>Hoặc dán mã mở khóa<input type=password id=keyText autocomplete=off maxlength=64></label>' +
      btn(init?"Nhập và mã hóa":"Mở dữ liệu", "unlockVault()", "primary") +
      '<p role=status id=keyStatus style="margin:12px 0;color:#ac481d"></p><small>Tự khóa khi tải lại trang hoặc sau 15 phút không thao tác. Không dùng trên thiết bị công cộng.</small></div>',
  );
}
async function unseal(raw, key, scope) {
  let bytes = decode64(raw);
  const message = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv: bytes.slice(0, 12),
      additionalData: utf8.encode("SUNRISE/2026/" + scope),
    },
    key,
    bytes.slice(12),
  );
  return JSON.parse(new TextDecoder().decode(message));
}
async function unlockVault() {
  const status = $("keyStatus");
  if (!status || vaultBusy || ![0, 1, 2, 3, 5].includes(R)) return;
  vaultBusy = true;
  try {
    const f = $("keyFile").files[0];
    if (f && f.size > 256) throw Error();
    const code = (f ? await f.text() : $("keyText").value).trim();
    $("keyFile").value = "";
    $("keyText").value = "";
    if (!/^[A-Za-z0-9_-]{43}$/.test(code)) throw Error();
    status.textContent = "Đang mở dữ liệu…";
    const key = await crypto.subtle.importKey(
      "raw",
      decode64(code.replaceAll("-", "+").replaceAll("_", "/")),
      "AES-GCM",
      false,
      ["decrypt", "encrypt"],
    );
    const local = localStorage.getItem(vaultStorage);
    let data,
      docs = [];
    if (local) {
      const saved = await unseal(local, key, "local");
      data = saved.data;
      docs = saved.docs;
    } else {
      const xls=$("firstExcel")?.files[0]
      if(R!==1||!xls||xls.size>5e6){status.textContent="Chọn file Excel .xlsx tối đa 5 MB.";return}
      data=readNetwork(new Uint8Array(await xls.arrayBuffer()),yearNow)
      if(!status.isConnected||!confirm("Nhập "+data.rows.length+" hồ sơ làm danh sách chính trên trình duyệt này?"))return
    }
    if (!status.isConnected) return;
    vaultKey = key;
    vaultRevision = local;
    network = data;
    vaultDocs = docs;
    if(!local){
      vaultBusy=false
      if(!await commitVault(data,docs)){vaultLock();return}
    }
    netTab = 0;
    nf = {};
    resetTimeout();
    go(16);
  } catch {
    status.textContent =
      "Không mở được dữ liệu. Kiểm tra tệp khóa SUNRISE và định dạng Excel lần đầu.";
  } finally {
    vaultBusy = false;
  }
}
async function commitVault(data, docs) {
  if (!vaultKey || vaultBusy) return false;
  vaultBusy = true;
  const key = vaultKey;
  try {
    const iv = crypto.getRandomValues(new Uint8Array(12)),
      cipher = new Uint8Array(
        await crypto.subtle.encrypt(
          {
            name: "AES-GCM",
            iv,
            additionalData: utf8.encode("SUNRISE/2026/local"),
          },
          key,
          utf8.encode(JSON.stringify({ data, docs })),
        ),
      );
    if (key !== vaultKey) return false;
    if (localStorage.getItem(vaultStorage) !== vaultRevision)
      return no(
        "Dữ liệu đã đổi trong cửa sổ khác. Mở lại trước khi chỉnh sửa.",
      );
    let text = String.fromCharCode(...iv);
    for (let i = 0; i < cipher.length; i += 16384)
      text += String.fromCharCode(...cipher.subarray(i, i + 16384));
    let value = btoa(text);
    localStorage.setItem(vaultStorage, value);
    vaultRevision = value;
    network = data;
    vaultDocs = docs;
    return true;
  } catch {
    return no("Không thể lưu bản mã hóa. Kiểm tra dung lượng trình duyệt.");
  } finally {
    vaultBusy = false;
  }
}

const 
  payNames = ["Chưa đánh giá", "Tốt", "Trung bình", "Kém"],
  riskNames = ["Chưa đánh giá", "Thấp", "Trung bình", "Cao"],
  reasonNames = [
    "Chưa xác định",
    "Nhận hàng gián đoạn",
    "Bán nhiều hãng",
    "Chưa có nhu cầu",
    "Tồn hàng",
    "Giảm doanh số",
    "Chuyển đối thủ",
    "Nguy cơ ngừng hợp tác",
    "Chậm thanh toán",
  ];
let network = null,
  staged = null,
  nf = {},
  netTab = 0;
const tidy = (v) =>
    String(v ?? "")
      .replace(/\s+/g, " ")
      .trim(),
  keyText = (v) => foldText(tidy(v)),
  validTier = (t) => tierNames.includes(t),
  netGrade = (x) => (x.amount === null ? "?" : dealerTier(x.amount)),
  netMoney = (v) => (v === null ? "Chưa rõ" : money(v)),
  mismatch = (x) =>
    validTier(x.original) && x.amount !== null && netGrade(x) !== x.original;
function sourceAmount(raw, million) {
  let s = raw
    .toLowerCase()
    .replace(/\s/g, "")
    .replace(/(đ+|d+|vnd)$/, "");
  if (!s) return null;
  if (/^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, "");
  if (!/^\d+([.,]\d{1,2})?$/.test(s)) return null;
  let n = Number(s.replace(",", "."));
  if (n > 0 && n < 10000) {
    if (!million) return null;
    n = Math.round(n * 1e6);
  }
  return Number.isSafeInteger(n) ? n : null;
}
function readNetwork(bytes, y) {
  const parts = parseOffice(bytes, "xlsx", true),
    rows = [],
    summary = [],
    skipped = [],
    seen = new Map(),
    phones = new Map();
  for (const sheet of parts) {
    const rep = tidy(sheet.title),
      data = sheet.rows;
    if (keyText(rep) === "tong hop") {
      for (let row of data)
        if (/^\d+$/.test(tidy(row[0])) && tidy(row[1]) && tidy(row[3]))
          summary.push({
            rep: tidy(row[1]),
            total: +row[3] || 0,
            abc: row.slice(4, 7).map(tidy),
          });
      continue;
    }
    const h = data.findIndex((r) =>
      r.some((c) => keyText(c).includes("ten dai ly")),
    );
    if (h < 0) {
      skipped.push(rep);
      continue;
    }
    const cols = data[h].map(keyText),
      col = (n) => cols.findIndex((v) => v.includes(n)),
      cost = col("doanh so"),
      name = col("ten dai ly"),
      tel = col("dien thoai"),
      grade = col("hang"),
      owner = col("chu dai ly"),
      pay = col("thanh toan"),
      area = col("dia chi"),
      note = col("danh gia") >= 0 ? col("danh gia") : col("ghi chu");
    if (cost < 0) {
      skipped.push(rep);
      continue;
    }
    const million = keyText(data[h + 1]?.[cost]).includes("trieu");
    let prev = null;
    for (let row of data.slice(h + 1)) {
      let n = tidy(row[name]),
        phone = tidy(row[tel]),
        serial = tidy(row[0]);
      if (!n) {
        if (prev && phone && !serial) prev.phone += "/" + phone;
        continue;
      }
      if (!/^\d+$/.test(serial)) continue;
      let raw = tidy(row[cost]),
        amt = sourceAmount(raw, million),
        p = keyText(row[pay]),
        memo = tidy(row[note]),
        why = keyText(memo),
        key = keyText(n) + "|" + keyText(row[area]);
      let x = {
        id: rows.length,
        rep,
        serial,
        n,
        addr: tidy(row[area]),
        phone,
        owner: tidy(row[owner]),
        raw,
        amount: amt,
        original: tidy(row[grade]).toUpperCase(),
        pay:
          p === "tot"
            ? 1
            : ["tb", "trung binh"].includes(p)
              ? 2
              : p === "kem"
                ? 3
                : 0,
        memo,
        risk: 0,
        reason: /gian doan/.test(why)
          ? 1
          : /nhieu cong ty/.test(why)
            ? 2
            : /chua.*nhu cau/.test(why)
              ? 3
              : /ton hang|bi ton/.test(why)
                ? 4
                : 0,
        follow: rep,
        due: "",
        result: "",
        last: "",
        zone: "",
        log: [],
        hidden: row.hiddenRow || false,
      };
      for (let [map, k] of [
        [seen, key],
        [phones, phone.replace(/\D/g, "").replace(/^0/, "")],
      ]) {
        if (!k) continue;
        if (map.has(k)) {
          map.get(k).dup = true;
          x.dup = true;
        }
        map.set(k, x);
      }
      prev = x;
      rows.push(x);
    }
  }
  if (!rows.length) throw Error("Không có dòng đại lý");
  return { y, rows, summary, skipped, stamp: Date.now() };
}
function netStats(d) {
  let total = sum(d.summary, (x) => x.total);
  return `<p>${d.y} • ${d.rows.length} hồ sơ chi tiết từ ${new Set(d.rows.map((x) => x.rep)).size} trang nhân viên. ${total ? "Tổng hợp ghi " + total + " đại lý, chênh lệch " + Math.abs(total - d.rows.length) + " dòng." : ""}</p>
 <div class=alert>${d.rows.filter((x) => x.amount === null).length} chưa rõ doanh số · ${d.rows.filter(mismatch).length} lệch hạng · ${d.rows.filter((x) => x.dup).length} dòng nghi trùng · ${d.rows.filter((x) => x.hidden).length} dòng ẩn có tên. ${d.skipped.length ? "Bỏ qua " + esc(d.skipped.join(", ")) : ""}</div>`;
}
function netImport() {
  if (R !== 1) return;
  staged = null;
  panel(
    "Nhập danh sách đại lý",
    field("Năm doanh số", "y", "number", yearNow, 2000, yearNow) +
      '<label>File phân loại nhiều trang tính (.xlsx)<input type=file accept=".xlsx" id=netFile onchange="netPreview()"></label><p>Đọc cả dòng ẩn. Số lớn có dấu phân cách tính theo đồng. Số nhỏ ở cột ghi triệu đồng được nhân một triệu. Dòng chưa rõ giữ trống. Không cộng vào doanh số tháng.</p><div id=previewNet></div>',
  );
  pop.style.width = "min(92vw,880px)";
}
async function netPreview() {
  const file = $("netFile").files[0],
    out = $("previewNet");
  staged = null;
  out.textContent = "Đang đọc…";
  try {
    if (!file || file.size > 5e6) throw Error();
    let data = readNetwork(new Uint8Array(await file.arrayBuffer()), yearNow);
    if (!out.isConnected || file !== $("netFile").files[0]) return;
    staged = data;
    out.innerHTML =
      netStats(data) +
      netCompare(data) +
      table(
        "Đại lý|Số gốc|Quy đổi|Excel|Web",
        data.rows.map((x) => [
          esc(x.n),
          esc(x.raw),
          netMoney(x.amount),
          esc(x.original),
          netGrade(x),
        ]),
      ) +
      "<p>Nhập lại sẽ thay thế danh sách Excel trên thiết bị, gồm cả chỉnh sửa. Dữ liệu đơn hàng demo vẫn giữ riêng.</p>" +
      btn("Xác nhận nhập", "netCommit()", "primary");
  } catch {
    out.textContent =
      "Không đọc được danh sách. Kiểm tra mẫu, tiêu đề và dung lượng tối đa 5 MB.";
  }
}
async function persistNet(d){return commitVault(d,vaultDocs)}
async function netCommit() {
  if (R !== 1 || !staged) return;
  const y = pop.querySelector("[name=y]");
  if (!y.reportValidity()) return;
  if (
    network &&
    !confirm(
      "Thay danh sách Excel hiện tại và các chỉnh sửa của danh sách này?",
    )
  )
    return;
  if(network?.rules41)staged.rules41=network.rules41;
  staged.y = +y.value;
  if (await persistNet(staged)) {
    staged = null;
    nf = {};
    netTab = 0;
    pop.close();
    go(16);
  }
}
function netCompare(d) {
  return table(
    "Nhân viên|Tổng hợp|Chi tiết|Chênh lệch|A / B / C theo tổng hợp",
    d.summary.map((s) => {
      let n = d.rows.filter((x) => keyText(x.rep) === keyText(s.rep)).length;
      return [esc(s.rep), s.total, n, s.total - n, esc(s.abc.join(" / "))];
    }),
  );
}
function netBase() {
  if(R===3&&!nf.rep)nf.rep=network.rows[0]?.rep;
  return network.rows.filter((x) =>
    R === 2 ? x.zone === regions[0] : R === 3 ? x.rep === nf.rep : true,
  );
}
const netFlag = (x) =>
  !!(
    x.risk === 3 ||
    x.pay === 3 ||
    x.reason ||
    (x.due && x.due < today && !x.result)
  );
function netFiltered() {
  return netBase().filter(
    (x) =>
      (!nf.rep || x.rep === nf.rep) &&
      (!nf.zone || x.zone === nf.zone) &&
      (!nf.tier || netGrade(x) === nf.tier) &&
      (!nf.pay || payNames[x.pay] === nf.pay) &&
      (!nf.risk || riskNames[x.risk] === nf.risk) &&
      (!nf.q ||
        keyText([x.n, x.addr, x.phone, x.owner, x.memo].join(" ")).includes(
          keyText(nf.q),
        )) &&
      (!nf.issue ||
        [
          mismatch(x),
          x.dup,
          x.amount === null,
          !x.last || x.last < dateInput(Date.now() - 30 * day),
          x.due && x.due < today && !x.result,
        ][+nf.issue - 1]) &&
      (netTab !== 2 || netFlag(x)),
  );
}
function netSelect(k, label, arr) {
  return (
    '<select aria-label="' +
    label +
    '" onchange="nf.' +
    k +
    '=this.value;netRefresh()"><option value="">' +
    label +
    "</option>" +
    arr
      .map(
        (v) =>
          "<option " +
          (nf[k] === v ? "selected" : "") +
          ">" +
          esc(v) +
          "</option>",
      )
      .join("") +
    "</select>"
  );
}
function netPage() {
  const manager = R === 1,
    buttons = manager ? btn("Nhập Excel", "netImport()", "primary") : "";
  if(!vaultKey||!network)return vaultForm()
  let reps = [...new Set(network.rows.map((x) => x.rep))];
  if (R === 3 && !nf.rep) nf.rep = reps[0];
  return box(
    "Mạng lưới đại lý • " + network.y,
    "<p>Dữ liệu chính đã mở. Thay đổi chỉ lưu mã hóa tại trình duyệt này. Giao dịch demo được quản lý riêng. Phân quyền mô phỏng. " +
      (R === 2
        ? "Chỉ hiện đại lý đã được gán An Giang."
        : R === 3
          ? "Chọn tuyến nhân viên để mô phỏng."
          : "") +
      '</p><div class=item style="margin:14px 0">' +
      [
        "Tổng quan",
        "Danh sách",
        "Cảnh báo",
        ...(R < 2 || R === 5 ? ["Đối chiếu"] : []),
      ]
        .map((s, i) =>
          btn(s, "netTab=" + i + ";go(16)", netTab === i ? "on" : ""),
        )
        .join("") +
      "</div>" +
      (netTab === 3
        ? netStats(network) +
          netCompare(network) +
          "<p>Giữ nguyên hạng và thống kê từ Excel. Không tạo thêm hồ sơ cho phần chênh lệch.</p>"
        : '<div class=item><input aria-label="Tìm đại lý" type=search placeholder="Tên, địa bàn, điện thoại" value="' +
          esc(nf.q || "") +
          '" oninput="nf.q=this.value;netRefresh()">' +
          (R === 2
            ? ""
            : netSelect("rep", "Nhân viên", reps) +
              netSelect("zone", "Vùng", regions)) +
          netSelect("tier", "Hạng web", [...tierNames, "?"]) +
          netSelect("pay", "Thanh toán", payNames) +
          netSelect("risk", "Nguy cơ", riskNames) +
          '<select aria-label="Kiểm tra" onchange="nf.issue=this.value;netRefresh()">' +
          [
            "Kiểm tra",
            "Lệch hạng",
            "Nghi trùng",
            "Thiếu doanh số",
            "Chưa ghé 30 ngày",
            "Quá hạn xử lý",
          ]
            .map(
              (v, i) =>
                '<option value="' +
                (i || "") +
                '" ' +
                (+nf.issue === i ? "selected" : "") +
                ">" +
                v +
                "</option>",
            )
            .join("") +
          "</select>" +
          b("Xóa lọc", "nf={};go(16)") +
          "</div><div id=netRows>" +
          netBody() +
          "</div>"),
    "<div class=item>" +
      buttons + (manager ? btn("Gán vùng","assignNetZone()") : "") +
      (R < 2 || R === 5 ? btn("Xuất Excel", "exportNetwork()") : "") +
      (manager ? btn("Lập báo cáo PDF", "netReport()") : "") +
      "</div>",
  );
}
function netRefresh() {
  $("netRows").innerHTML = netBody();
}
function netDrill(k, v) {
  nf[k] = v;
  netTab = 1;
  go(16);
}
function netBody() {
  const a = netFiltered(),
    cnt = (f) => a.filter(f).length,
    total = sum(a, (x) => x.amount || 0),
    line =
      '<p style="margin:14px 0">' +
      a.length +
      " hồ sơ • " +
      money(total) +
      " có số liệu • " +
      cnt((x) => x.amount === null) +
      " chưa rõ doanh số • " +
      cnt(mismatch) +
      " lệch hạng</p>";
  if (netTab)
    return (
      line +
      table(
        "Đại lý|Nhân viên|Địa bàn|Doanh số|Excel|Web|Thanh toán|Nguy cơ|Theo dõi",
        a.map((x) => [
          b(esc(x.n), "netDetail(" + x.id + ")") +
            (x.dup ? pill("Nghi trùng", "orange") : ""),
          esc(x.rep),
          esc(x.addr),
          netMoney(x.amount),
          esc(x.original || "—"),
          pill(netGrade(x), mismatch(x) ? "orange" : ""),
          pill(payNames[x.pay], ["blue", "", "orange", "red"][x.pay]),
          pill(riskNames[x.risk], ["blue", "", "orange", "red"][x.risk]),
          esc(x.result || reasonNames[x.reason]) +
            (x.due ? "<br>" + vnDate(x.due) : ""),
        ]),
      )
    );
  const reps = [...new Set(a.map((x) => x.rep))];
  return (
    line +
    "<div class=item>" +
    [...tierNames, "?"]
      .map((t) =>
        btn(
          (t === "?" ? "Chưa xếp" : t) + " · " + cnt((x) => netGrade(x) === t),
          "netDrill('tier','" + t + "')",
        ),
      )
      .join("") +
    "</div>" +
    table(
      "Nhân viên|Hồ sơ|VIP|A|B|C|D|?|Doanh số|Cảnh báo",
      reps.map((rep) => {
        let ar = a.filter((x) => x.rep === rep),
          v = sum(ar, (x) => x.amount || 0);
        return [
          b(
            esc(rep),
            "netDrill('rep',network.rows[" +
              ar[0].id +
              "].rep)",
          ),
          ar.length,
          ...[...tierNames, "?"].map(
            (t) => ar.filter((x) => netGrade(x) === t).length,
          ),
          money(v) +
            '<progress value="' +
            v +
            '" max="' +
            (total || 1) +
            '"></progress>',
          ar.filter(netFlag).length,
        ];
      }),
    ) +
    '<h2 style="margin-top:20px">Thanh toán theo hạng web</h2>' +
    table(
      "Hạng|Tốt|Trung bình|Kém|Chưa đánh giá",
      [...tierNames, "?"].map((t) => [
        t,
        ...[1, 2, 3, 0].map((p) =>
          b(
            cnt((x) => netGrade(x) === t && x.pay === p),
            "nf.pay=payNames[" + p + "];netDrill('tier','" + t + "')",
          ),
        ),
      ]),
    ) +
    "<p>Hạng web dựa trên doanh số ghi nhận. Dấu ? là chưa đủ số liệu. Cảnh báo từ ghi chú là gợi ý cần kiểm tra.</p>"
  );
}

function netDetail(i) {
  let x = network.rows[i];
  if (!netBase().includes(x)) return;
  let edit = R === 1 || R === 2 || R === 3,
    fin = R === 5;
  let f = modal(
    esc(x.n),
    (book40()?orderLog40(x):"")+"<p>" +
      [x.rep, x.addr, x.owner, x.phone].map(esc).join(" • ") +
      "</p><p>Doanh số gốc " +
      esc(x.raw || "—") +
      " • Hạng Excel " +
      esc(x.original || "—") +
      " • Hạng web " +
      netGrade(x) +
      "</p><p>" +
      esc(x.memo || "Chưa có ghi chú") +
      "</p>" +
      (fin
        ? field(
            "Doanh số năm (đồng)",
            "amount",
            "number",
            x.amount ?? "",
            0,
            1e13,
          ).replace("required", "") + field("Thanh toán", "pay", payNames)
        : "<p>" + netMoney(x.amount) + " • " + payNames[x.pay] + "</p>") +
      (R === 1
        ? field("Vùng phụ trách", "zone", ["Chưa gán", ...regions]) +
          field("Nhân viên phụ trách", "rep", "text", x.rep)
        : "") +
      (edit
        ? field("Nguy cơ mất khách", "risk", riskNames) +
          field("Lý do cần theo dõi", "reason", reasonNames) +
          field("Người xử lý", "follow", "text", x.follow) +
          field(
            "Ngày ghé gần nhất",
            "last",
            "date",
            x.last,
            "2000-01-01",
            today,
          ).replace("required", "") +
          field(
            "Hạn xử lý",
            "due",
            "date",
            x.due,
            "2000-01-01",
            "2100-01-01",
          ).replace("required", "") +
          docField("Kết quả chăm sóc", "result", x.result) +
          docField("Đề xuất quản lý", "suggest", x.suggest || "")
        : "<p>" +
          [
            riskNames[x.risk],
            reasonNames[x.reason],
            x.follow,
            x.due,
            x.result,
            x.suggest || "",
          ]
            .map(esc)
            .join(" • ") +
          "</p>") +
      table(
        "Thời điểm|Người cập nhật|Hạng",
        x.log.map((v) => [dateAt(v.t), roles[v.role], v.grade]),
      ),
    edit || fin
      ? async (d) => {
          let next = structuredClone(network),
            v = next.rows[i];
          if (fin) {
            v.amount = d.amount === "" ? null : +d.amount;
            v.pay = +d.pay;
          }
          if (edit) {
            Object.assign(v, {
              reason: +d.reason,
              risk: +d.risk,
              follow: d.follow,
              last: d.last,
              due: d.due,
              result: d.result,
              suggest: d.suggest,
            });
          }
          if (R === 1) {
            v.zone = regions[d.zone - 1] || "";
            v.rep = tidy(d.rep) || v.rep;
          }
          v.log.unshift({
            t: Date.now(),
            role: R,
            grade: netGrade(x) + " → " + netGrade(v),
          });
          if (!await persistNet(next)) return false;
          go(16);
          return "skip";
        }
      : null,
  );
  if (edit) {
    f.elements.risk.value = x.risk;
    f.elements.reason.value = x.reason;
  }
  if (R === 1) f.elements.zone.value = regions.indexOf(x.zone) + 1;
  if (fin) f.elements.pay.value = x.pay;
}
function exportNetwork() {
  if (![0, 1, 5].includes(R)) return;
  let a = netTab === 3 ? network.rows : netFiltered();
  const rows = [
    [
      "STT",
      "Tên đại lý",
      "Địa chỉ / Địa bàn",
      "Chủ đại lý",
      "Số điện thoại",
      "Doanh số",
      "Hạng Excel",
      "Thanh toán",
      "Ghi chú",
      "Nhân viên",
      "Hạng web",
      "Nguy cơ",
      "Lý do",
      "Người xử lý",
      "Hạn",
      "Kết quả",
      "Đề xuất",
      "Vùng",
      "Gốc",
      "Ghé gần nhất",
    ],
    ...a.map((x, i) => [
      i + 1,
      x.n,
      x.addr,
      x.owner,
      x.phone,
      x.amount ?? "",
      x.original,
      payNames[x.pay],
      x.memo,
      x.rep,
      netGrade(x),
      riskNames[x.risk],
      reasonNames[x.reason],
      x.follow,
      x.due,
      x.result,
      x.suggest || "",
      x.zone,
      x.raw,
      x.last,
    ]),
  ];
  let ns = "http://schemas.openxmlformats.org/",
    rel = ns + "officeDocument/2006/relationships",
    spread = ns + "spreadsheetml/2006/main",
    mime = "application/vnd.openxmlformats-officedocument.spreadsheetml.";
  let links = (type, path) =>
    '<Relationships xmlns="' +
    ns +
    'package/2006/relationships"><Relationship Id="rId1" Type="' +
    rel +
    "/" +
    type +
    '" Target="' +
    path +
    '"/></Relationships>';
  let book = {
    "[Content_Types].xml":
      '<Types xmlns="' +
      ns +
      'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/xl/workbook.xml" ContentType="' +
      mime +
      'sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="' +
      mime +
      'worksheet+xml"/></Types>',
    "_rels/.rels": links("officeDocument", "xl/workbook.xml"),
    "xl/_rels/workbook.xml.rels": links("worksheet", "worksheets/sheet1.xml"),
    "xl/workbook.xml":
      '<workbook xmlns="' +
      spread +
      '" xmlns:r="' +
      rel +
      '"><sheets><sheet name="Đại lý" sheetId="1" r:id="rId1"/></sheets></workbook>',
    "xl/worksheets/sheet1.xml":
      '<worksheet xmlns="' +
      spread +
      '"><cols><col min="1" max="20" width="24" customWidth="1"/></cols><sheetData>' +
      rows
        .map(
          (r, i) =>
            '<row r="' +
            (i + 1) +
            '">' +
            r
              .map(
                (v, k) =>
                  '<c r="' +
                  String.fromCharCode(65 + k) +
                  (i + 1) +
                  '" ' +
                  (typeof v === "number"
                    ? 't="n"><v>' + v + "</v>"
                    : 't="inlineStr"><is><t>' + esc(v) + "</t></is>") +
                  "</c>",
              )
              .join("") +
            "</row>",
        )
        .join("") +
      '</sheetData><autoFilter ref="A1:T' +
      rows.length +
      '"/></worksheet>',
  };
  const link = document.createElement("a");
  link.download = "SUNRISE-Dai-ly-" + network.y + ".xlsx";
  link.href = URL.createObjectURL(
    new Blob([
      fflate.zipSync(
        Object.fromEntries(
          Object.entries(book).map(([k, v]) => [k, fflate.strToU8(v)]),
        ),
      ),
    ]),
  );
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}
function netReport(old = null) {
  if (R !== 1) return;
  let a = network ? (netTab === 3 ? network.rows : netFiltered()) : [];
  if (!old && !a.length) return no("Chưa có hồ sơ để báo cáo.");
  let reps = [...new Set(a.map((x) => x.rep))],
    tally = reps.map((rep) => {
      let ar = a.filter((x) => x.rep === rep);
      return [
        rep,
        ar.length,
        ...[...tierNames, "?"].map(
          (t) => ar.filter((x) => netGrade(x) === t).length,
        ),
        ar.filter(netFlag).length,
      ];
    }),
    sumByRep = reps
      .map((r) => [
        r,
        sum(
          a.filter((x) => x.rep === r),
          (x) => x.amount || 0,
        ),
      ])
      .sort((x, y) => y[1] - x[1]);
  let data = old?.data || {
    a: today,
    z: today,
    pa: today,
    pz: today,
    graph: {
      label: "Doanh số ghi nhận • tối đa 8 nhân viên cao nhất",
      items: sumByRep.slice(0, 8),
    },
    notes: [
      a.filter(mismatch).length +
        " lệch hạng, " +
        a.filter((x) => x.amount === null).length +
        " thiếu doanh số, " +
        a.filter((x) => x.dup).length +
        " dòng nghi trùng. Số liệu chưa loại trùng.",
    ],
    list: [
      {
        title: "Phân loại đại lý năm " + network.y,
        headers: [
          "Nhân viên",
          "Hồ sơ",
          "VIP",
          "A",
          "B",
          "C",
          "D",
          "?",
          "Cảnh báo",
        ],
        rows: tally,
        info: "Theo hồ sơ chi tiết được chọn. Dấu ? biểu thị thiếu số liệu.",
      },
      {
        title: "Khả năng thanh toán",
        headers: ["Hạng", "Tốt", "TB", "Kém", "Chưa rõ"],
        rows: [...tierNames, "?"].map((t) => [
          t,
          ...[1, 2, 3, 0].map(
            (p) => a.filter((x) => x.pay === p && netGrade(x) === t).length,
          ),
        ]),
        info: "Đánh giá thanh toán độc lập với hạng doanh số.",
      },
      {
        title: "Theo dõi rủi ro",
        headers: [
          "Đại lý",
          "Nhân viên",
          "Thanh toán",
          "Lý do",
          "Phụ trách",
          "Hạn",
        ],
        rows: a
          .filter(netFlag)
          .map((x) => [
            x.n,
            x.rep,
            payNames[x.pay],
            reasonNames[x.reason],
            x.follow,
            x.due || "—",
          ]),
        info: a.filter(netFlag).length + " hồ sơ cần rà soát.",
      },
    ],
  };
  modal(
    "Báo cáo phân loại đại lý",
    "<p>" +
      esc(old?.scope || "Dữ liệu Excel • " + a.length + " hồ sơ đã lọc") +
      "</p>" +
      field("Người lập", "writer", "text", old?.writer || roles[R]) +
      field(
        "Hạn xử lý",
        "deadline",
        "date",
        old?.deadline || dateInput(Date.now() + day * 3),
        today,
        "2100-01-01",
      ) +
      docField("Nhận xét", "comment", old?.comment) +
      docField("Kiến nghị", "request", old?.request),
    async (d) => {
      let docs = deskRead(),
        id = old?.id || Math.max(0, ...docs.map((v) => v.id)) + 1,
        time = Date.now();
      if (
        old &&
        (!editable(old) || docs.find((v) => v.id === id)?.stamp !== old.stamp)
      )
        return no("Hãy mở lại hồ sơ.");
      let rec = {
        ...d,
        network: true,
        id,
        code: old?.code || "BC-" + yearNow + "-" + String(id).padStart(3, "0"),
        type: 1,
        kind: 5,
        scope: old?.scope || "Excel " + network.y + " • " + a.length + " hồ sơ",
        status: old?.status || 0,
        stamp: time,
        created: old?.created || time,
        history: [
          ...(old?.history || []),
          [time, roles[R], old ? "Chỉnh sửa" : "Lưu nháp", ""],
        ],
        data,
      };
      if (!await storeDesk([rec, ...docs.filter((v) => v.id !== id)])) return false;
      setTimeout(() => openDoc(id), 0);
      return "skip";
    },
    "Lưu và xem PDF",
  );
}
pages.push("Đại lý chính");
for (let k of [0, 1, 2, 3, 5])
  rights[k].splice(1, 0, 16);
function assignNetZone(){
 if(R!==1)return
 let list=netTab===3?network.rows:netFiltered()
 if(!list.length)return no('Chưa có hồ sơ phù hợp.')
 modal('Gán vùng phụ trách','<p>Thay đổi vùng cho toàn bộ '+list.length+' hồ sơ đang chọn. Lọc theo nhân viên hoặc địa bàn trước khi gán.</p>'+field('Vùng kinh doanh','z',regions),async d=>{
 if(!confirm('Gán '+list.length+' hồ sơ cho '+regions[d.z]+'?'))return false
 let next=structuredClone(network)
 for(let row of list)next.rows[row.id].zone=regions[d.z]
 if(!await persistNet(next))return false
 nf={};go(16);return 'skip'
 },'Gán vùng')
}

const extra40=[["SIÊU CHUỘT SUNRISE", "Chờ cập nhật", 0, 1], ["RUCSIEE - 50KG", "Chờ cập nhật", 0, 2], ["LÚA CƠI SUNRISE", "Chờ cập nhật", 0, 5], ["MICHEO SUNRISE", "Chờ cập nhật", 0, 6], ["CỎ 5 - 15N", "Chờ cập nhật", 0, 7], ["MUỖI HÀNH - SÂU CUỐN LÁ", "Chờ cập nhật", 1, 11], ["SÂU KHÁNG", "Chờ cập nhật", 1, 12], ["RỒNG LỬA SUNRISE", "Chờ cập nhật", 1, 13], ["SÂU LÁ SUNRISE", "Chờ cập nhật", 1, 14], ["SẠCH SÂU SUNRISE", "Chờ cập nhật", 1, 15], ["RẦY – RỆP – NHỆN", "Chờ cập nhật", 1, 16], ["RẦY SỮA SUNRISE", "Chờ cập nhật", 1, 17], ["XÔNG HƠI SUNRISE", "Chờ cập nhật", 1, 18], ["DIỆT SÂU SUNRISE", "Chờ cập nhật", 1, 19], ["SẠCH BỆNH SUNRISE", "Chờ cập nhật", 2, 20], ["HEXA SUNRISE (Màu Hồng)", "Chờ cập nhật", 2, 24], ["SUNRISE VIL (Màu Cam)", "Chờ cập nhật", 2, 25], ["LASH SUNRISE 300", "Chờ cập nhật", 2, 27], ["TIL SUNRISE", "Chờ cập nhật", 2, 29], ["SẠCH KHUẨN SUNRISE", "Chờ cập nhật", 2, 30], ["NẤM-KHUẨN SUNRISE", "Chờ cập nhật", 2, 31], ["SẠCH NẤM - DIỆT VI KHUẨN", "Chờ cập nhật", 2, 32], ["ĐẠO ÔN – KHUẨN SUNRISE", "Chờ cập nhật", 2, 35], ["CẶP ĐẠO ÔN - VI KHUẨN", "Chờ cập nhật", 2, 36], ["ĐẠO ÔN-KHUẨN- LEM LÉP SUNRISE", "Chờ cập nhật", 2, 37], ["FUVIL SUNRISE", "Chờ cập nhật", 2, 38], ["SUNRISE TOP", "Chờ cập nhật", 2, 39], ["SUNRISE TOP 400", "Chờ cập nhật", 2, 40], ["THÁN THƯ SUNRISE", "Chờ cập nhật", 2, 42], ["VUA TRỊ BỆNH SUNRISE", "Chờ cập nhật", 2, 43], ["SUNRISE SU7", "Chờ cập nhật", 2, 45], ["BRASSINOLIDE SUNRISE", "Chờ cập nhật", 3, 47], ["SUNTONIC 1.8", "Chờ cập nhật", 3, 48], ["SUNTONIC 1.8", "Chờ cập nhật", 3, 49], ["CANXI BO", "Chờ cập nhật", 3, 50], ["KALI SỮA + TE", "Chờ cập nhật", 3, 51], ["BỘT SỦI - SIÊU NĂNG LƯỢNG", "Chờ cập nhật", 3, 52], ["KÍCH RỄ SUNRISE (100g)", "100 g", 3, 53], ["KÍCH RỄ SUNRISE (500 ml)", "500 ml", 3, 54], ["BẬT CHỒI – XANH LÁ SUNRISE", "Chờ cập nhật", 3, 55], ["TẠO NỤ – BUNG BÔNG SUNRISE", "Chờ cập nhật", 3, 56], ["SỮA NUÔI ĐÒNG – TO BÔNG", "Chờ cập nhật", 3, 57], ["SIÊU TRỔ THOÁT DÀI BÔNG", "Chờ cập nhật", 3, 58], ["ĐẸP MÀU – TO TRÁI SUNRISE", "Chờ cập nhật", 3, 59], ["CHUYÊN SẦU RIÊNG SUNRISE", "Chờ cập nhật", 3, 60], ["ÁO GIÁP KẼM SUNRISE", "Chờ cập nhật", 3, 61], ["AMINO SUNRISE (Thái Lan)", "Chờ cập nhật", 3, 62], ["CỨNG CÂY HỮU CƠ SUNRISE", "Chờ cập nhật", 3, 63], ["SIÊU VÔ GẠO SUNRISE", "Chờ cập nhật", 3, 64], ["TRICO SUNRISE", "Chờ cập nhật", 3, 65], ["ỐC850 SUNRISE", "100g", 0, 0], ["TIA CHỚP SUNRISE", "450ml", 1, 0], ["ABA SUNRISE", "450ml", 1, 0], ["3.6 SUNRISE", "450ml", 1, 0], ["SUNRISE-DAN 950", "100g", 1, 0], ["RAM800 SUNRISE", "15.2g", 1, 0], ["RAM800 SUNRISE", "25g", 1, 0], ["PACLO SUNRISE", "1kg", 3, 0], ["PACLO SỮA SUNRISE", "450ml", 3, 0], ["CHÀO LÚA SUNRISE", "100g", 0, 0]],ref40={"3": 19, "4": 18, "8": 24, "9": 23, "10": 22, "21": 7, "22": 8, "23": 3, "26": 0, "28": 5, "33": 6, "34": 10, "41": 9, "44": 11, "46": 12, "1": 26, "2": 27, "5": 28, "6": 29, "7": 30, "11": 31, "12": 32, "13": 33, "14": 34, "15": 35, "16": 36, "17": 37, "18": 38, "19": 39, "20": 40, "24": 41, "25": 42, "27": 43, "29": 44, "30": 45, "31": 46, "32": 47, "35": 48, "36": 49, "37": 50, "38": 51, "39": 52, "40": 53, "42": 54, "43": 55, "45": 56, "47": 57, "48": 58, "49": 59, "50": 60, "51": 61, "52": 62, "53": 63, "54": 64, "55": 65, "56": 66, "57": 67, "58": 68, "59": 69, "60": 70, "61": 71, "62": 72, "63": 73, "64": 74, "65": 75},source40={"1": [0, 131, 19, 151, 57], "2": [0, 226, 16, 243, 49], "3": [0, 312, 53, 366, 49], "4": [0, 435, 23, 459, 49], "5": [0, 527, 14, 542, 44], "6": [0, 604, 18, 623, 157], "7": [0, 794, 34, 829, 101], "8": [0, 949, 16, 966, 95], "9": [0, 1077, 36, 1114, 45], "10": [0, 1172, 22, 1195, 102], "11": [0, 1375, 21, 1397, 65], "12": [0, 1476, 21, 1498, 65], "13": [0, 1584, 25, 1610, 58], "14": [0, 1687, 25, 1713, 20], "15": [0, 1754, 25, 1780, 20], "16": [0, 1821, 27, 1849, 49], "17": [0, 1918, 65, 1984, 56], "18": [0, 2061, 37, 2099, 55], "19": [1, 57, 34, 92, 85], "20": [1, 222, 19, 242, 101], "21": [1, 361, 37, 399, 108], "22": [1, 531, 19, 551, 102], "23": [1, 680, 15, 696, 51], "24": [1, 775, 15, 791, 51], "25": [1, 868, 15, 884, 51], "26": [1, 963, 19, 983, 52], "27": [1, 1056, 40, 1097, 64], "28": [1, 1184, 37, 1222, 46], "29": [1, 1284, 42, 1327, 36], "30": [1, 1386, 17, 1404, 92], "31": [1, 1518, 13, 1532, 60], "32": [1, 1621, 13, 1635, 60], "33": [1, 1710, 67, 1778, 68], "34": [1, 1865, 58, 1924, 52], "35": [1, 2003, 43, 2047, 23], "36": [1, 2096, 60, 2157, 52], "37": [1, 2243, 61, 2305, 65], "38": [2, 54, 45, 100, 60], "39": [2, 176, 60, 237, 45], "40": [2, 302, 40, 343, 77], "41": [2, 440, 36, 477, 114], "42": [2, 612, 41, 654, 117], "43": [2, 796, 36, 833, 49], "44": [2, 899, 53, 953, 59], "45": [2, 1028, 103, 1132, 126], "46": [2, 1350, 138, 1489, 162], "47": [2, 1676, 26, 1703, 63], "48": [2, 1783, 96, 1880, 64], "49": [2, 1961, 35, 1997, 64], "50": [2, 2074, 70, 2145, 117], "51": [2, 2280, 21, 2302, 42], "52": [2, 2374, 61, 2436, 144], "53": [2, 2607, 35, 2643, 174], "54": [3, 65, 102, 168, 174], "55": [3, 373, 91, 465, 123], "56": [3, 619, 73, 693, 98], "57": [3, 819, 79, 899, 48], "58": [3, 975, 91, 1067, 170], "59": [3, 1267, 133, 1401, 120], "60": [3, 1550, 21, 1572, 115], "61": [3, 1711, 25, 1737, 230], "62": [3, 1996, 46, 2043, 188], "63": [3, 2259, 35, 2295, 94], "64": [3, 2413, 99, 2513, 171], "65": [3, 2702, 51, 2754, 240]},priceAliases={"76": ["ỐC850 SUNRISE", "100g"], "20": ["CHÁY CỎ THẾ HỆ MỚI", "900ml"], "21": ["GLU SUNRISE", "900ml"], "25": ["THẦN SẤM SUNRISE", "450ml"], "77": ["TIA CHỚP SUNRISE", "450ml"], "78": ["ABA SUNRISE", "450ml"], "79": ["3.6 SUNRISE", "450ml"], "16": ["PERAN SUNRISE", "450ml"], "17": ["CHECKSAU SUNRISE", "450ml"], "80": ["SUNRISE-DAN 950", "100g"], "14": ["SẠCH SÂU BỌ TRĨ", "50g"], "81": ["RAM800 SUNRISE", "15.2g"], "82": ["RAM800 SUNRISE", "25g"], "15": ["RAM800 SUNRISE", "30g"], "1": ["HEXA SUNRISE 50 (Trắng Sữa)", "1L"], "2": ["HEXA SUNRISE 110 (Trắng Sữa)", "1L"], "83": ["PACLO SUNRISE", "1kg"], "84": ["PACLO SỮA SUNRISE", "450ml"], "85": ["CHÀO LÚA SUNRISE", "100g"]};
let index40=new Map();function bootProducts(){
 if(!db.schema40){
  const old=db.items.slice(26), oldP=db.p
  db.items=db.items.slice(0,26)
  for(const [n,size,family,ref] of extra40)db.items.push({n,size,family,ref,group:-1})
  for(const [ref,i] of Object.entries(ref40))db.items[i].ref=+ref
  db.items.push(...old)
  db.items.forEach((t,i)=>{
   if(t.sku>=4 && oldP[t.sku])t.localPrice=oldP[t.sku][1]
   t.group??=-1
   t.sku=i
  })
  for(const a of db.a)a.k=db.items.map(()=>null)
  for(const k of ['o','crops','lots','moves','awards'])db[k]=[]
  db.schema40=1
  db.inquiries=[]
 }
 db.items.forEach((t,i)=>t.sku=i)
 index40.clear()
 db.items.forEach((t,i)=>{
 const keys=new Set([priceKey(t.n,t.size)])
 if(priceAliases[i]&&priceKey('',t.size)===priceKey('',priceAliases[i][1]))keys.add(priceKey(...priceAliases[i]))
 for(const k of keys)index40.set(k,index40.has(k)?-1:i)
 })
 db.p=db.items.map((t,i)=>[label40(i),t.localPrice||null,familyName(t,i)])
 db.productGroups=db.items.map(t=>t.group??-1)
}
function label40(i){
 const t=db.items[i]
 return catCode(i)+' • '+t.n+(t.size==='Chờ cập nhật'?'':' · '+t.size)
}
function priceKey(n,u){return foldText(n+'|'+u).replace(/lít/g,'l').replace(/lit/g,'l').replace(/\s/g,'')}
function rowSku(n,u){
 const key=priceKey(n,u)
 return index40.get(key)??-1
}
function book40(){return vaultKey&&![4,6].includes(R)?network?.pricing?.active:null}
function row40(i){return book40()?.rows.find(r=>rowSku(...r)===i)}
function price40(i){const r=row40(i);return r?money(r[3])+' · 1T':db.p[i]?.[1]?money(db.p[i][1])+' · bản thử':book40()?'Chờ cập nhật':'Chưa mở bảng giá'}
function linked40(i){
 const t=db.items[i],r=row40(i)

 const data=window.guideUI?.profile(i)
 return '<div style="margin:12px 0;overflow-wrap:anywhere">'+
 (r?'<h3>'+esc(book40().meta[0])+' · '+esc(r[1])+' × '+r[2]+'</h3>'+table('1T|5T|10T|20T',[r.slice(3).map(money)])+'<p>'+esc(book40().meta.slice(2).join(' · '))+'</p>':'')+
 (R===4?'':(data||'')+'<div class=item>'+btn('Tài liệu hướng dẫn','guideUI.product('+i+')')+(t.ref?pill('Bảng hoạt chất · STT '+t.ref):'')+'</div>')+
 '<h3>Chính sách và khuyến mãi</h3>'+CS.linked(i)+
 (book40()?'<p>Tồn kho · '+regions.map((r,j)=>r+' '+(network.pricing.stock?.[j+'-'+i]??'—')).filter((v,j)=>R!==2||!j).join(' · ')+'</p><p>Đã giao trong phạm vi đang xem · '+sum(lines40().filter(l=>l.p===i),l=>l.q)+' đơn vị</p>':'')+'</div>'
}
function openQuote40(i){
 pop.close()
 if(!vaultKey){go(16);return}
 netTab=4;go(16)
 if(i!=null){
 const k=book40()?.rows.findIndex(r=>rowSku(...r)===i)
 const el=document.querySelectorAll('.pQty')[k]
 if(el){el.value=1;priceCalc();el.scrollIntoView({block:'center'});el.focus()}
 }
}
function inquire40(i){
 modal('Yêu cầu báo giá',field('Sản phẩm','p',db.p.map(p=>p[0]))+field('Số lượng dự kiến','q','number',1,1)+'<p>Lưu yêu cầu trên thiết bị. Chưa gửi đến công ty, chưa ghi doanh số.</p>',d=>{
 if(hiddenSku(+d.p))return no('Mã này đang ẩn.')
 db.inquiries.unshift({p:+d.p,q:+d.q,a:R===4?target:null,t:Date.now()})
 }).elements.p.value=i??0
}
function requests40(){
 const rows=db.inquiries.filter(x=>R!==4||x.a===target)
 return rows.length?box('Yêu cầu báo giá trên máy',table('Ngày|Sản phẩm|SL|',rows.map(x=>[date(x.t),esc(label40(x.p)),x.q,R!==4&&row40(x.p)?btn('Lập báo giá','openQuote40('+x.p+')'):'Chờ xử lý']))):''
}
function visible40(){
 if(!book40())return []
 const ids=new Set(netBase().map(d=>d.id+'|'+d.n))
 return network.pricing.orders.filter(o=>ids.has(o.id+'|'+o.name))
}
function lines40(area=0){
 return visible40().filter(o=>o.delivered&&(!area||o.zone===regions[area-1])).flatMap(o=>o.lines.map(([name,boxes,q,unit,base,p])=>({name,boxes,q,unit,p,t:o.delivered,value:q*unit,o})))
}
function rank40(ls){
 const m=new Map()
 for(const l of ls){
 const row=m.get(l.p)||{p:l.p,q:0,v:0}
 row.q+=l.q;row.v+=l.value;m.set(l.p,row)
 }
 return [...m.values()].sort((a,b)=>b.q-a.q||b.v-a.v)
}
function productSummary40(){
 const ls=lines40(region).filter(l=>age(l)<getDays()),rows=rank40(ls)
 const total=sum(ls,l=>l.value),count=new Set(ls.map(l=>l.o)).size
 return box('Đơn nội bộ đã giao · '+getDays()+' ngày','<div class=grid>'+stat('Doanh thu',money(total),19,'Đã thu khi giao','go(1)')+stat('Đơn hàng',count,1,'Đã xác nhận','go(1)')+stat('Sản lượng',sum(ls,l=>l.q),3,'Chai / gói','go(14)')+'</div>'+table('Sản phẩm|Sản lượng|Doanh thu',rows.map(r=>[btn(esc(label40(r.p)),'showPack('+r.p+')'),r.q,money(r.v)])),btn('Tạo đơn','openQuote40()','primary'))
}
function orderLog40(dealer){
 const rows=visible40().filter(o=>!dealer||o.id===dealer.id&&o.name===dealer.n)
 return box('Chứng từ nội bộ',rows.map(o=>'<details><summary>'+esc(o.title+' · '+o.name)+' · '+money(o.total)+' · '+stage40(o)+'</summary>'+priceReceipt(o)+actions40(o)+'</details>').join('')||'<p>Chưa có chứng từ.</p>',btn('Bảng giá & tạo đơn','openQuote40()','primary'))
}
function stage40(o){return o.delivered?'Đã giao và thu tiền':o.cancelled?'Đã hủy':o.kind==='sale'?'Chờ giao':o.kind==='quote'?'Báo giá':'Lưu trữ V3'}
function actions40(o){
 const i=network.pricing.orders.indexOf(o)
 return btn('In / Lưu PDF','pricePrint(this.previousElementSibling)')+
 (o.kind==='sale'&&!o.delivered&&!o.cancelled&&[0,1,5].includes(R)?btn('Xác nhận giao & thu tiền','complete40('+i+')','primary')+btn('Hủy đơn','complete40('+i+',true)'):'')
}
function stock40(){
 const st=network.pricing.stock||{}
 return box('Kho nội bộ · đơn vị lẻ','<p>Chỉ trừ kho khi xác nhận giao và thu tiền. Dấu — là chưa kiểm kê.</p>'+table('Sản phẩm|'+regions.join('|'),db.p.map(([n],i)=>[esc(n),...regions.map((r,j)=>R===2&&j!==0?'—':st[j+'-'+i]??'—')])),[0,1,5].includes(R)?btn('Kiểm kê kho','adjust40()','primary'):'')
}
function adjust40(){
 if(!book40()||![0,1,5].includes(R))return
 const f=modal('Kiểm kê kho nội bộ',field('Vùng','r',regions)+field('Mã sản phẩm','p',db.p.map(p=>p[0]))+field('Tồn thực tế (đơn vị lẻ)','q','number','',0,1e9),async d=>{
 const p=network.pricing,k=d.r+'-'+d.p
 if(!Number.isInteger(+d.q)||!confirm('Ghi nhận tồn '+d.q+' đơn vị cho '+label40(+d.p)+'?'))return false
 if(!await persistNet({...network,pricing:{...p,stock:{...p.stock,[k]:+d.q},checks:[{k,t:Date.now(),q:+d.q,prev:p.stock?.[k]},...p.checks||[]]}}))return false
 go(3);return 'skip'
 })
 f.onchange=e=>{if(e.target!==f.q)f.q.value=network.pricing.stock?.[f.r.value+'-'+f.p.value]??''}
}
async function complete40(i,cancel=false){
 if(!book40()||![0,1,5].includes(R))return
 const p=network.pricing,o=p.orders[i]
 if(o?.kind!=='sale'||o.cancelled||o.delivered||!visible40().includes(o))return
 const next=structuredClone(p),x=next.orders[i]
 if(cancel)x.cancelled=Date.now()
 else{
 const j=regions.indexOf(x.zone)
 if(j<0)return no('Chưa có vùng xuất kho.')
 for(const [name,b,q,v,base,k] of x.lines){
 const id=j+'-'+k
 if(!(next.stock?.[id]>=q))return no('Kiểm tra tồn kho '+x.zone+' · '+name)
 next.stock[id]-=q
 }
 if(!CS.takeGifts(x,next,j))return
 x.delivered=Date.now()
 }
 if(!confirm(cancel?'Hủy đơn này?':'Xác nhận đã giao đủ và thu '+money(o.total)+'? Kho '+o.zone+' sẽ được trừ theo đơn.'))return
 if(await persistNet({...network,pricing:next}))go(page)
}
function rewards40(){
 const ls=lines40(region).filter(l=>age(l)<getDays()),m=new Map()
 for(const l of ls){let r=m.get(l.o.id)||[esc(l.o.name),0,0];r[1]+=l.q;r[2]+=l.value;m.set(l.o.id,r)}
 return box('Thi đua đại lý · '+getDays()+' ngày',table('Đại lý|Sản lượng|Doanh thu',[...m.values()].sort((a,b)=>b[2]-a[2]).map(([n,q,v])=>[n,q,money(v)]))+'<p>Chỉ tính đơn nội bộ đã giao. Chưa áp dụng mức thưởng tự động.</p>')
}
function report40(a,z,r){
 const ls=lines40(r).filter(l=>dateInput(l.t)>=a&&dateInput(l.t)<=z)
 return rank40(ls).map(x=>[label40(x.p),groups[db.productGroups[x.p]]||'Chờ cập nhật',x.q,x.v])
}

bootProducts()
try{localStorage.setItem("sunV4",JSON.stringify(db))}catch{}
const CS = (() => {
  const types = [
    "Bán hàng phổ thông",
    "Hàng chiến lược",
    "Khuyến mãi",
    "Công nợ",
    "Thanh toán sớm",
    "Quyền lợi đại lý",
    "Hoa hồng nhân viên",
    "Thi đua và khen thưởng",
    "Hỗ trợ thị trường",
    "Đổi trả hàng",
  ];
  const stages = [
    "Bản nháp",
    "Chờ duyệt",
    "Cần điều chỉnh",
    "Đã duyệt",
    "Đã ban hành",
    "Đã dừng",
    "Đã thay thế",
  ];
  const dateNow = () => dateInput(Date.now()),
    privateMode = () => !!(network && vaultKey);
  const storeKey =
    location.protocol === "file:" ? "sr.rules.offline41" : "sr.rules.web41";
  const records = () =>
    privateMode()
      ? network.rules41 || []
      : JSON.parse(localStorage.getItem(storeKey) || "[]");
  const people = () =>
    privateMode()
      ? network.rows.map((x) => ({
          id: String(x.id),
          n: x.n,
          zone: x.zone,
          tier: netGrade(x),
          pay: x.pay,
        }))
      : db.a.map((x, i) => ({
          id: String(i),
          n: x.n,
          zone: regions[x.r],
          tier: dealerTier(dealerVolume(i)),
        }));
  const ref = (p) => p.code + " v" + p.v,
    active = (p) =>
      p.state === 4 && p.start <= dateNow() && (!p.end || p.end >= dateNow());
  const state = (p) =>
    p.state !== 4
      ? stages[p.state]
      : p.start > dateNow()
        ? "Sắp áp dụng"
        : active(p)
          ? "Đang áp dụng"
          : "Hết hạn";
  const expires = (p) =>
    active(p) && p.end && Date.parse(p.end) - Date.parse(dateNow()) <= 7 * day;
  const matches = (p, d) =>
    (!p.zone || d.zone === p.zone) &&
    (!p.tier || p.tier === d.tier) &&
    (!p.dealer || (p.dealer === String(d.id) && p.dealerName === d.n));
  const skuOK = (p, i) =>
    !!db.items[i] &&
    (p.family === "" || +p.family === categoryOf(db.items[i], i)) &&
    (p.sku === "" || +p.sku === i) &&
    (p.type > 1 || db.items[i].group === p.type);
  const eligible = (p) => {
    if (R < 2) return true;
    if (!active(p)) return false;
    if (R === 4)
      return p.publish && p.type !== 6 && matches(p, people()[target]);
    if (R === 6) return [2, 9].includes(p.type);
    if (R === 3 && privateMode())
      return (
        (!p.zone && !p.dealer) ||
        netBase().some((d) => matches(p, { ...d, tier: netGrade(d) }))
      );
    if (R === 2 || R === 3)
      return (
        (!p.zone || p.zone === regions[0]) &&
        (!p.dealer ||
          people().some((d) => matches(p, d) && d.zone === regions[0]))
      );
    return true;
  };
  const control = (name, label, value = "", type = "text", attr = "") =>
    `<label>${label}<input name="${name}" type="${type}" value="${esc(value ?? "")}" ${attr}></label>`;
  const num = (name, label, v = "", max = 1e12, step = 1) =>
    control(name, label, v, "number", `min="0" max="${max}" step="${step}"`);
  const sel = (name, label, v, arr, all = "") =>
    `<label>${label}<select name="${name}" style="min-width:0;max-width:100%">${all ? '<option value="">' + all + "</option>" : ""}${arr
      .map((x, i) => {
        let [k, l] = Array.isArray(x) ? x : [i, x];
        return (
          '<option value="' +
          esc(k) +
          '" ' +
          (String(k) === String(v) ? "selected" : "") +
          ">" +
          esc(l) +
          "</option>"
        );
      })
      .join("")}</select></label>`;
  const area = (name, label, v, req = "") =>
    `<label>${label}<textarea name="${name}" maxlength="3000" ${req}>${esc(v || "")}</textarea></label>`;
  const check = (name, label, v) =>
    `<label class=item><input type=checkbox style="width:auto" name="${name}" ${v ? "checked" : ""}>${label}</label>`;
  const act = (title, fn, style = "") => btn(title, "CS." + fn, style);
  const tag = (title) =>
    '<h3 style="color:#086643;margin:18px 0 8px">' + title + "</h3>";
  let mode = false,
    tab = "all",
    kind = "",
    account = "",
    role = -1;
  function reset() {
    tab = "all";
    kind = "";
    account = "";
    role = R;
    mode = privateMode();
  }
  function scope(p, mask = false) {
    return [
      p.term,
      p.zone || "Mọi vùng",
      p.tier ? "Hạng " + p.tier : "Mọi hạng",
      !mask && p.dealerName,
      p.family !== "" && families[p.family],
      p.sku !== "" && label40(+p.sku),
      p.start + " → " + (p.end || "Đến thông báo mới"),
    ]
      .filter(Boolean)
      .join(" · ");
  }
  function terms(p, mask = false) {
    return [
      p.min && "Từ " + p.min + " thùng đủ điều kiện",
      p.discount && "Chiết khấu " + p.discount + "%",
      p.giftQty && "Tặng " + p.giftQty + " × " + label40(+p.gift),
      !mask && p.comm && "Hoa hồng " + p.comm + "%",
      p.limit && "Hạn mức " + money(p.limit),
      p.days && "Hạn trả " + p.days + " ngày",
      p.early?.map((x) => "≤ " + x[0] + " ngày giảm " + x[1] + "%").join(" · "),
      p.stack ? "Cho cộng dồn" : "Không cộng dồn",
      "Ưu tiên " + p.priority,
    ]
      .filter(Boolean)
      .join(" · ");
  }
  function events(p) {
    return table(
      "Thời điểm|Người xử lý|Thao tác|Ý kiến",
      p.log.map(([t, r, a, n]) => [dateAt(t), roles[r], esc(a), esc(n)]),
    );
  }
  function card(p) {
    const id = p.id,
      editor = R === 1 && [0, 2].includes(p.state);
    const buttons = [
      editor
        ? act("Chỉnh sửa", "edit(" + id + ")") +
          act("Trình Tổng giám đốc", "move(" + id + ",1)", "primary")
        : "",
      R === 0 && p.state === 3
        ? act("Yêu cầu sửa", "move(" + id + ",2)")
        : R === 0 && p.state === 1
          ? act("Phê duyệt", "move(" + id + ",3)", "primary") +
            act("Yêu cầu sửa", "move(" + id + ",2)")
          : "",
      R === 1 && p.state === 3
        ? act("Ban hành", "move(" + id + ",4)", "primary")
        : "",
      R === 0 && p.state === 4 ? act("Dừng áp dụng", "move(" + id + ",5)") : "",
      R === 1 && [4, 5].includes(p.state)
        ? act("Tạo phiên bản mới", "edit(" + id + ",true)")
        : "",
      R === 2 ? act("Đề xuất điều chỉnh", "suggest(" + id + ")") : "",
      R < 2 ? act("Xuất PDF", "pdf(" + id + ")") : "",
      p.file && R !== 4 ? act("Xem tệp gốc", "attachment(" + id + ")") : "",
    ].join("");
    const orders =
      R < 2 || R === 5
        ? visible40().filter(
            (o) => o.delivered && o.rules?.some((x) => x.id === id),
          )
        : [];
    const stats = orders.map((o) => o.rules.find((x) => x.id === id));
    return `<details class=chip style="margin-top:10px;overflow-wrap:anywhere"><summary style="cursor:pointer"><b>${esc(p.title)}</b> ${pill(state(p), p.state === 1 ? "orange" : "blue")} ${expires(p) ? pill("Hết hạn trong 7 ngày", "orange") : ""}<p>${ref(p)} · ${types[p.type]}</p></summary><p>${esc(scope(p, R === 4))}</p><p>${esc(terms(p, R === 4))}</p><p style="white-space:pre-wrap">${esc(R === 4 ? p.notice : p.body)}</p>${p.issued ? "<p>Ban hành " + dateAt(p.issued) + "</p>" : ""}${R < 2 && p.publish ? "<p>Công bố cho đại lý · " + esc(p.notice) + "</p>" : ""}${R < 2 || R === 5 ? "<p>Đã giao " + orders.length + " đơn · Giảm " + money(sum(stats, (x) => x.discount)) + " · Hoa hồng " + money(sum(stats, (x) => x.comm)) + " · Quà " + sum(stats, (x) => x.giftQty) + "</p>" : ""}<div class=item>${buttons}</div>${R < 2 ? events(p) : ""}</details>`;
  }
  function render() {
    if (role !== R || mode !== privateMode()) reset();
    const list = records().filter(eligible);
    const pending = list.filter((p) => p.state === 1).length;
    let rows = list.filter((p) => kind === "" || p.type === +kind);
    const chosen =
      R === 4 || R === 6 ? null : people().find((d) => d.id === account);
    if (chosen) rows = rows.filter((p) => matches(p, chosen));
    if (tab === "live") rows = rows.filter(active);
    if (tab === "wait") rows = rows.filter((p) => p.state === 1);
    if (tab === "soon") rows = rows.filter(expires);
    const tabs = [
      ["all", "Tất cả"],
      ["live", "Hiệu lực · " + list.filter(active).length],
      ["soon", "Sắp hết hạn · " + list.filter(expires).length],
      ...(R < 2 ? [["wait", "Chờ duyệt · " + pending]] : []),
    ];
    return (
      box(
        "Trung tâm chính sách",
        `<p>${privateMode() ? "Nội bộ · Áp dụng cho đơn theo bảng giá đã mở." : R === 4 ? "Chính sách công bố cho " + esc(db.a[target].n) : "Bản thử lưu riêng trên thiết bị. Mở dữ liệu đại lý chính để làm việc nội bộ."}</p>
 <div class=item>${tabs.map(([k, n]) => act(n, "filter('" + k + "')", tab === k ? "on" : "")).join("")}</div>
 <div class=two>${sel("kind", "Nhóm chính sách", kind, types, "Cả 10 nhóm").replace("<select", '<select onchange="CS.kind(this.value)"')}${
   R !== 4 && R !== 6
     ? sel(
         "customer",
         "Đối chiếu theo đại lý",
         account,
         people()
           .filter((d) =>
             R === 3 && privateMode()
               ? netBase().some((x) => String(x.id) === d.id)
               : ![2, 3].includes(R) || d.zone === regions[0],
           )
           .map((d) => [d.id, d.n + " · " + d.tier]),
         "Tất cả đại lý",
       ).replace("<select", '<select onchange="CS.who(this.value)"')
     : ""
 }</div>
 ${chosen ? "<p>" + esc(chosen.n) + " · Hạng " + chosen.tier + " · " + esc(chosen.zone || "Chưa gán vùng") + "</p>" : ""}
 ${rows.map(card).join("") || "<p>Chưa có chính sách phù hợp.</p>"}`,
        "<div class=item>" +
          (R === 1 && privateMode()
            ? act("Bản công bố riêng", "share()")
            : "") +
          ([4, 6].includes(R)
            ? act("Mở bản công bố riêng", "unlockNotice()")
            : "") +
          (R === 1 ? act("＋ Soạn chính sách", "edit()", "primary") : "") +
          ([0, 1, 5].includes(R) ? act("Đối soát", "settle()") : "") +
          (R < 2 ? act("So sánh A/B", "sim()") : "") +
          (!privateMode() && rights[R].includes(16)
            ? btn("Mở dữ liệu", "go(16)")
            : "") +
          "</div>",
      ) +
      (R < 2 && !privateMode() && (publications.length || db.policy.length)
        ? box(
            "Lưu trữ V4.0",
            "<p>Giữ để đối chiếu. Chưa áp dụng vào đơn.</p>" +
              publications
                .map(
                  (d) =>
                    "<details><summary>" +
                    esc(d.title) +
                    "</summary>" +
                    policyContent(d) +
                    btn("Tải bản cũ", "getOriginal(" + d.id + ")") +
                    "</details>",
                )
                .join("") +
              db.policy.map((d) => "<p>" + esc(d.n) + "</p>").join(""),
          )
        : "")
    );
  }
  async function persist(rows) {
    if (privateMode()) return persistNet({ ...network, rules41: rows });
    try {
      localStorage.setItem(storeKey, JSON.stringify(rows));
      return true;
    } catch {
      return no("Không đủ dung lượng để lưu.");
    }
  }
  function get(id) {
    return records().find((x) => x.id === id);
  }
  function edit(id, copy = false) {
    if (R !== 1) return;
    const p = get(id) || {},
      secret = vaultKey,
      dbStart = records();
    if (id && !(copy ? [4, 5] : [0, 2]).includes(p.state)) return;
    if (copy && dbStart.some((x) => x.code === p.code && x.v > p.v))
      return no("Đã có phiên bản mới hơn.");
    const code =
      p.code ||
      "CS-" +
        dateNow().slice(0, 4) +
        "-" +
        String(dbStart.length + 1).padStart(3, "0");
    const v = (p.v || 1) + (copy ? 1 : 0);
    const early = p.early || [];
    const f = modal(
      ref({ code, v }),
      control(
        "title",
        "Tên chính sách",
        p.title,
        "text",
        "required maxlength=150",
      ) +
        "<div class=two>" +
        sel("type", "Nhóm", p.type ?? kind, types) +
        sel(
          "term",
          "Kỳ",
          p.term,
          ["Tháng", "Vụ", "Năm", "Theo thông báo"].map((t) => [t, t]),
        ) +
        control(
          "start",
          "Hiệu lực từ",
          p.start || dateNow(),
          "date",
          "required",
        ) +
        control("end", "Hết hạn (có thể để trống)", p.end, "date") +
        sel(
          "zone",
          "Vùng",
          p.zone,
          regions.map((t) => [t, t]),
          "Mọi vùng",
        ) +
        sel(
          "tier",
          "Hạng đại lý",
          p.tier,
          tierNames.map((t) => [t, t]),
          "Mọi hạng",
        ) +
        sel(
          "dealer",
          "Đại lý",
          p.dealer,
          people().map((d) => [d.id, d.n + " · " + d.tier]),
          "Theo phạm vi",
        ) +
        sel("family", "Nhóm thuốc", p.family, families, "Tất cả A–D") +
        sel(
          "sku",
          "Mã sản phẩm",
          p.sku,
          db.p.map((t) => t[0]),
          "Tất cả mã phù hợp",
        ) +
        num("priority", "Ưu tiên (số lớn trước)", p.priority ?? 0, 999) +
        "</div>" +
        "<p>Nhóm phổ thông và chiến lược chỉ khớp mã đã phân loại. Ngưỡng tính trên tổng thùng phù hợp trong một lần nhận.</p>" +
        area("body", "Nội dung và điều kiện", p.body, "required") +
        tag("Điều kiện tính tự động") +
        "<p>Bỏ trống nếu không áp dụng. Không cộng thêm giảm giá hoặc quà vào bảng giá tiền mặt ĐX2627DSK2.</p><div class=two>" +
        num("min", "Tối thiểu (thùng)", p.min || "", 99999) +
        num("discount", "Giảm giá (%)", p.discount || "", 100, 0.01) +
        sel(
          "gift",
          "Quà tặng theo mã",
          p.gift,
          db.p.map((t) => t[0]),
          "Không tặng",
        ) +
        num("giftQty", "Số đơn vị tặng mỗi lần", p.giftQty || "", 99999) +
        num(
          "comm",
          "Hoa hồng trên tiền sau giảm (%)",
          p.comm || "",
          100,
          0.01,
        ) +
        num("limit", "Hạn mức công nợ (đ)", p.limit || "") +
        num("days", "Thời hạn nợ (ngày)", p.days || "", 3650) +
        "</div>" +
        "<details><summary>Chiết khấu thanh toán theo số ngày</summary><p>Áp dụng khi đối soát công nợ. Nhập ngày 0 cho thanh toán ngay.</p>" +
        Array.from(
          { length: 5 },
          (_, i) =>
            "<div class=two>" +
            num("day" + i, "Đến ngày", early[i]?.[0], 3650) +
            num("pct" + i, "Giảm (%)", early[i]?.[1], 100, 0.01) +
            "</div>",
        ).join("") +
        "</details>" +
        check(
          "stack",
          "Cho cộng dồn khi tất cả chính sách cùng cho phép",
          p.stack,
        ) +
        tag("Công bố và tệp đính kèm") +
        check("publish", "Cho đại lý phù hợp xem bản công bố", p.publish) +
        area("notice", "Nội dung công bố riêng cho đại lý", p.notice) +
        '<label>Word, Excel hoặc PDF · tối đa 5 MB<input name=attach type=file accept=".docx,.xlsx,.pdf"></label><div id=csPreview></div>' +
        (p.file ? check("remove", "Bỏ tệp cũ · " + esc(p.filename)) : ""),
      async (d) => {
        if (R !== 1 || secret !== vaultKey || !f.isConnected) return false;
        const current = records();
        if (JSON.stringify(current) !== JSON.stringify(dbStart))
          return no("Dữ liệu đã đổi. Hãy mở lại.");
        if (!d.title.trim() || !d.body.trim() || (d.end && d.end < d.start))
          return no("Kiểm tra tên, nội dung và ngày hiệu lực.");
        if (d.publish && (!d.notice.trim() || +d.type === 6))
          return no("Cần bản công bố riêng. Không công bố hoa hồng nhân viên.");
        if ((d.gift !== "") !== !!+d.giftQty)
          return no("Chọn cả mã quà và số lượng.");
        const x = {
          id: copy || !id ? Date.now() : id,
          code,
          v,
          state: 0,
          log: copy || !id ? [] : p.log,
          early: [],
        };
        for (const k of [
          "title",
          "term",
          "body",
          "start",
          "end",
          "zone",
          "tier",
          "dealer",
          "family",
          "sku",
          "gift",
          "notice",
        ])
          x[k] = d[k].trim();
        for (const k of [
          "type",
          "priority",
          "min",
          "discount",
          "giftQty",
          "comm",
          "days",
          "limit",
        ])
          x[k] = +d[k];
        x.stack = !!d.stack;
        x.publish = !!d.publish;
        x.dealerName = people().find((y) => y.id === d.dealer)?.n || "";
        if (x.sku !== "" && !skuOK(x, +x.sku))
          return no("Mã không thuộc nhóm thuốc hoặc nhóm kinh doanh đã chọn.");
        if (x.type === 6 && (x.giftQty || x.discount || x.days || x.limit))
          return no("Tách chính sách nhân viên khỏi quyền lợi đại lý.");
        if (x.comm && x.type !== 6)
          return no("Chọn nhóm Hoa hồng nhân viên để nhập tỷ lệ này.");
        for (let i = 0; i < 5; i++) {
          const a = d["day" + i],
            b = d["pct" + i];
          if (!a && !b) continue;
          if (a === "" || b === "" || x.early.some((y) => y[0] === +a))
            return no("Mốc ngày phải khác nhau và đủ tỷ lệ.");
          x.early.push([+a, +b]);
        }
        x.early.sort((a, b) => a[0] - b[0]);
        const file = f.elements.attach.files[0];
        if (file) {
          try {
            await preview(file);
            if (secret !== vaultKey || R !== 1 || !f.isConnected) return false;
            x.file = await saveFile(file, secret);
            x.filename = file.name;
          } catch {
            return no("Không lưu được tệp. Kiểm tra định dạng và dung lượng.");
          }
        } else if (!d.remove && p.file) {
          x.file = p.file;
          x.filename = p.filename;
        }
        if (secret !== vaultKey || R !== 1 || !f.isConnected) return false;
        x.log.push([
          Date.now(),
          R,
          copy ? "Tạo phiên bản" : id ? "Cập nhật" : "Soạn thảo",
          x.title,
        ]);
        if (!(await persist([x, ...current.filter((y) => y.id !== x.id)])))
          return false;
        reset();
        go(9);
        return "skip";
      },
      "Lưu bản nháp",
    );
    pop.style.width = "min(92vw,850px)";
    f.elements.attach.onchange = async () => {
      const el = $("csPreview");
      el.textContent = "Đang kiểm tra…";
      try {
        el.innerHTML = await preview(f.elements.attach.files[0]);
      } catch {
        el.textContent = "Tệp không đọc được hoặc vượt 5 MB.";
      }
    };
  }

  async function preview(file) {
    if (!file || file.size > 5242880 || !file.size) throw Error();
    const ext = file.name.split(".").pop().toLowerCase(),
      bytes = new Uint8Array(await file.arrayBuffer());
    if (
      ext === "pdf" &&
      new TextDecoder().decode(bytes.slice(0, 5)) === "%PDF-"
    )
      return "<p>PDF · " + esc(file.name) + "</p>";
    if (!["docx", "xlsx"].includes(ext)) throw Error();
    const parts = parseOffice(bytes, ext);
    if (!parts.length) throw Error();
    return policyContent({ parts });
  }
  function fileDB(method, val) {
    return new Promise((ok, fail) => {
      const r = indexedDB.open("SR41-files", 1);
      r.onupgradeneeded = () =>
        r.result.createObjectStore("data", { autoIncrement: true });
      r.onerror = fail;
      r.onsuccess = () => {
        const db = r.result,
          tx = db.transaction(
            "data",
            method === "get" ? "readonly" : "readwrite",
          ),
          job = tx.objectStore("data")[method](val);
        tx.oncomplete = () => {
          db.close();
          ok(job.result);
        };
        tx.onabort = fail;
      };
    });
  }
  async function saveFile(file, key) {
    const iv = crypto.getRandomValues(new Uint8Array(12)),
      bytes = await file.arrayBuffer();
    return fileDB("add", {
      iv,
      data: key
        ? await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, bytes)
        : bytes,
    });
  }
  async function attachment(id) {
    const p = get(id),
      key = vaultKey,
      r = R;
    if (!p || !eligible(p) || R === 4 || !p.file) return;
    try {
      const { iv, data } = await fileDB("get", p.file);
      const file = new File(
        [
          key
            ? await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data)
            : data,
        ],
        p.filename,
        {
          type: /\.pdf$/i.test(p.filename)
            ? "application/pdf"
            : "application/octet-stream",
        },
      );
      const content = await preview(file);
      if (key !== vaultKey || r !== R) return;
      const url = URL.createObjectURL(file);
      pop.addEventListener(
        "close",
        () => {
          URL.revokeObjectURL(url);
        },
        { once: true },
      );
      panel(
        esc(p.title),
        '<a href="' +
          url +
          '" download="' +
          esc(p.filename) +
          '">Tải tệp gốc</a>' +
          content,
      );
    } catch {
      no("Không mở được tệp trên trình duyệt này.");
    }
  }
  async function move(id, state) {
    const rows = structuredClone(records()),
      p = rows.find((x) => x.id === id);
    if (
      !p ||
      !{
        1: R === 1 && [0, 2].includes(p.state),
        2: R === 0 && [1, 3].includes(p.state),
        3: R === 0 && p.state === 1,
        4: R === 1 && p.state === 3,
        5: R === 0 && p.state === 4,
      }[state]
    )
      return;
    let comment = "";
    if ([2, 5].includes(state)) {
      comment = prompt("Nhập lý do")?.trim();
      if (!comment) return;
    }
    if (state === 4 && p.end && p.end < dateNow())
      return no("Đã hết hạn, cần điều chỉnh thời gian.");
    if (
      state === 4 &&
      p.start > dateNow() &&
      rows.some((x) => x.code === p.code && active(x))
    )
      return no(
        "Bản cũ đang áp dụng. Ban hành bản thay thế vào ngày hiệu lực.",
      );
    if (state === 3 && p.end && p.end < dateNow())
      return no("Đã hết hạn. Yêu cầu chỉnh sửa trước khi duyệt.");
    if (!confirm(ref(p) + " · " + stages[state] + "?")) return;
    if (state === 4) {
      p.issued = Date.now();
      for (const x of rows)
        if (x.state === 4 && x.code === p.code) {
          x.state = 6;
          x.log.push([Date.now(), R, "Đã thay thế", ref(p)]);
        }
    }
    p.state = state;
    p.log.push([Date.now(), R, stages[state], comment]);
    if (await persist(rows)) {
      if (privateMode())
        for (const n of [4, 6]) sessionStorage.removeItem("sr41-share-" + n);
      tab = "all";
      go(9);
    }
  }
  async function suggest(id) {
    const rows = structuredClone(records()),
      p = rows.find((x) => x.id === id);
    if (R !== 2 || !p || !eligible(p)) return;
    const t = prompt(
      "Nội dung đề xuất gửi GĐ kinh doanh trên thiết bị này",
    )?.trim();
    if (t) {
      p.log.push([Date.now(), R, "Đề xuất điều chỉnh", t]);
      if (await persist(rows)) go(9);
    }
  }
  function pdf(id) {
    const p = get(id);
    if (!p || R > 1) return;
    printPDF(ref(p), p.title, [
      types[p.type],
      scope(p),
      p.body,
      terms(p),
      p.publish ? "Nội dung công bố · " + p.notice : "Nội bộ",
      ...p.log.map(
        ([t, r, a, n]) => dateAt(t) + " · " + roles[r] + " · " + a + " " + n,
      ),
    ]);
  }
  function printPDF(code, title, text, grid = []) {
    const doc = {
      code,
      title,
      meta: ["Trình Tổng Giám đốc · " + dateNow()],
      content: text.map((t) => ["", t]),
      status: 0,
      history: [[Date.now(), R, "Xuất hồ sơ", ""]],
      data: {
        graph: { label: "", items: [] },
        list: grid.map((g) => ({
          ...g,
          title: "Dự toán hai phương án",
          info: g.info || "",
        })),
      },
    };
    return pdfDoc(null, doc);
  }
  function sim() {
    if (R > 1) return;
    const option = (i) =>
      "<div class=chip><h3>Phương án " +
      i +
      "</h3>" +
      num(i + "qty", "Số lượng", "", 1e8) +
      num(i + "price", "Giá bán mỗi đơn vị (đ)") +
      num(i + "cost", "Giá vốn mỗi đơn vị (đ)") +
      num(i + "percent", "Chiết khấu (%)", "", 100, 0.01) +
      num(i + "commission", "Hoa hồng sau giảm (%)", "", 100, 0.01) +
      num(i + "gift", "Ngân sách quà tặng (đ)") +
      num(i + "fee", "Chi phí khác (đ)") +
      "</div>";
    panel(
      "Mô phỏng chính sách",
      sel(
        "sku",
        "Sản phẩm",
        -1,
        db.p.map((t) => t[0]),
        "Chọn mã hoặc mô phỏng chung",
      ) +
        num("goal", "Mục tiêu lợi nhuận (đ)") +
        "<div class=two>" +
        option("A") +
        option("B") +
        "</div><p>Không nhập giá vốn sẽ chưa tính lợi nhuận. Chi phí tùy chọn để trống tính bằng 0. Kết quả không làm thay đổi giá bán.</p><div id=simResults></div>" +
        act("Xuất PDF trình Tổng giám đốc", "compare(true)", "primary"),
    );
    pop.style.width = "min(92vw,850px)";
    const f = pop.querySelector("form");
    f.oninput = () => compare();
    f.elements.sku.onchange = () => {
      const v = f.elements.sku.value;
      for (const i of ["A", "B"])
        f.elements[i + "price"].value = v === "" ? "" : row40(+v)?.[3] || "";
      compare();
    };
    compare();
  }
  function compare(pdf = false) {
    if (R > 1 || !$("simResults")) return;
    const f = pop.querySelector("form"),
      d = Object.fromEntries(new FormData(f)),
      out = $("simResults");
    if (
      !f.checkValidity() ||
      !["A", "B"].every((i) => +d[i + "qty"] > 0 && +d[i + "price"] > 0)
    ) {
      out.textContent = "Nhập số lượng và giá bán dương cho cả hai phương án.";
      return;
    }
    const values = ["A", "B"].map((i) => {
      const n = (k) => +d[i + k],
        qty = n("qty"),
        gross = qty * n("price"),
        discount = Math.round((gross * n("percent")) / 100),
        net = gross - discount,
        comm = Math.round((net * n("commission")) / 100),
        fixed = n("gift") + n("fee"),
        cost = n("cost"),
        known = d[i + "cost"] !== "",
        profit = net - comm - fixed - qty * cost,
        margin =
          n("price") * (1 - n("percent") / 100) * (1 - n("commission") / 100) -
          cost;
      return [
        qty,
        money(n("price")),
        money(gross),
        money(discount),
        money(net),
        money(comm),
        money(n("gift")),
        money(n("fee")),
        known ? money(cost * qty) : "Chưa nhập",
        known ? money(profit) : "Chưa đủ dữ liệu",
        !known || d.goal === ""
          ? "—"
          : margin > 0
            ? fmt(Math.ceil((fixed + +d.goal) / margin))
            : "Không khả thi",
      ];
    });
    const rows = [
      "Sản lượng",
      "Đơn giá",
      "Doanh số",
      "Chiết khấu",
      "Doanh thu sau giảm",
      "Hoa hồng",
      "Khuyến mãi",
      "Chi khác",
      "Tổng giá vốn",
      "Lợi nhuận dự kiến",
      "SL để đạt mục tiêu",
    ].map((s, j) => [s, values[0][j], values[1][j]]);
    out.innerHTML = table("Chỉ tiêu|A|B", rows);
    if (pdf)
      printPDF(
        "PA-" + dateNow(),
        "So sánh chính sách A và B",
        [
          d.sku === "" ? "Mô phỏng chung" : label40(+d.sku),
          "Mục tiêu lợi nhuận · " +
            (d.goal === "" ? "Chưa đặt" : money(+d.goal)),
          "Giả định ngân sách quà và chi khác cố định. Chưa tính thuế.",
        ],
        [{ headers: ["Chỉ tiêu", "A", "B"], rows }],
      );
  }

  function apply(o, d, code) {
    const grade = netGrade(d),
      lock = foldText(code)
        .replace(/[^a-z0-9]/g, "")
        .includes("dx2627dsk2");
    const sorted = records()
      .filter((p) => active(p) && matches(p, { ...d, tier: grade }))
      .sort(
        (a, b) => b.priority - a.priority || b.issued - a.issued || b.id - a.id,
      );
    const used = [],
      notes = [],
      picked = [],
      rates = o.lines.map(() => 0);
    for (const p of sorted) {
      const ids = o.lines.flatMap((l, i) => (skuOK(p, l[5]) ? [i] : []));
      if (!ids.length) continue;
      const n = sum(ids, (i) => o.lines[i][1]);
      if (n < p.min) {
        notes.push(ref(p) + " · Cần thêm " + (p.min - n) + " thùng phù hợp");
        continue;
      }
      if (
        lock &&
        (p.discount || p.giftQty || p.early.length || p.limit || p.days)
      ) {
        notes.push(ref(p) + " · Không áp dụng thêm trên bảng tiền mặt");
        continue;
      }
      if (
        used.some(
          (x) => (!x.p.stack || !p.stack) && x.ids.some((i) => ids.includes(i)),
        )
      ) {
        notes.push(ref(p) + " · Không cộng dồn với chính sách ưu tiên trước");
        continue;
      }
      if (
        ids.some(
          (i) =>
            rates[i] + p.discount > 100 ||
            sum(
              used.filter((x) => x.ids.includes(i)),
              (x) => x.p.comm,
            ) +
              p.comm >
              100,
        )
      ) {
        notes.push(ref(p) + " · Tổng tỷ lệ vượt 100%, đã bỏ qua");
        continue;
      }
      const item = {
        id: p.id,
        code: ref(p),
        title: p.title,
        discount: 0,
        comm: 0,
        giftQty: p.giftQty,
        gift: p.gift,
        giftName: p.giftQty ? label40(+p.gift) : "",
        visible: p.publish,
      };
      for (const i of ids) {
        const l = o.lines[i],
          base = (l[6] ??= l[3]);
        rates[i] += p.discount;
        const price = Math.round(base * (1 - rates[i] / 100));
        item.discount += (l[3] - price) * l[2];
        l[3] = price;
      }
      used.push({ p, ids, item });
      picked.push(item);
    }
    for (const { p, ids, item } of used)
      item.comm = Math.round(
        (sum(ids, (i) => o.lines[i][3] * o.lines[i][2]) * p.comm) / 100,
      );
    o.grade = grade;
    o.rules = picked;
    o.total = sum(o.lines, (l) => l[2] * l[3]);
    if (lock)
      notes.unshift(
        "Bảng tiền mặt · Giữ giá theo bậc, không cộng ưu đãi khác.",
      );
    if (d.pay === 3 || d.reason === reasonNames.length - 1)
      notes.push("Cảnh báo thanh toán · Kiểm tra với kế toán trước khi giao.");
    const flags = used.filter((x) => x.p.limit && o.total > x.p.limit);
    if (flags.length)
      notes.push(
        "Giá trị đơn vượt hạn mức tham chiếu. Cần đối soát với kế toán.",
      );
    return (
      "<div class=chip><b>Hạng " +
      esc(grade) +
      " · " +
      money(o.total) +
      "</b><p>" +
      esc(payNames[d.pay] || "Chưa đánh giá") +
      " · Chưa có số dư công nợ đồng bộ</p>" +
      used
        .map(
          ({ p, item }) =>
            "<p>" +
            esc(ref(p) + " · " + p.title + " · " + terms(p)) +
            " · Giảm " +
            money(item.discount) +
            (item.comm ? " · Hoa hồng " + money(item.comm) : "") +
            "</p>",
        )
        .join("") +
      notes.map((n) => "<p>" + esc(n) + "</p>").join("") +
      "</div>"
    );
  }
  function receipt(o) {
    return (o.rules || [])
      .map((x) =>
        x.visible || x.discount || x.giftQty
          ? "<p>" +
            esc(x.visible ? x.code + " · " + x.title : "Ưu đãi") +
            " · Giảm " +
            money(x.discount) +
            (x.giftQty
              ? " · Tặng " + x.giftQty + " × " + esc(x.giftName)
              : "") +
            "</p>"
          : "",
      )
      .join("");
  }
  function takeGifts(x, next, j) {
    for (const rule of x.rules || [])
      if (rule.giftQty) {
        const k = j + "-" + rule.gift;
        if (!(next.stock?.[k] >= rule.giftQty))
          return no("Chưa đủ tồn quà tặng " + rule.giftName);
        next.stock[k] -= rule.giftQty;
      }
    return true;
  }
  function linked(i) {
    return (
      records()
        .filter((p) => eligible(p) && active(p) && skuOK(p, i))
        .map(
          (p) =>
            "<details><summary>" +
            esc(p.title) +
            "</summary>" +
            esc(R === 4 ? p.notice : p.body) +
            "<p>" +
            esc(terms(p, R === 4)) +
            "</p></details>",
        )
        .join("") || "Chưa có chính sách liên kết"
    );
  }
  function settle() {
    if (![0, 1, 5].includes(R)) return;
    const list = records().filter(
      (x) => active(x) && (x.early.length || x.limit || x.days),
    );
    const dealers = people();
    panel(
      "Đối soát công nợ",
      sel(
        "buyer",
        "Đại lý",
        0,
        dealers.map((x) => x.n + " · " + x.tier),
      ) +
        sel(
          "prod",
          "Sản phẩm",
          0,
          db.p.map((x) => x[0]),
        ) +
        num("boxes", "Số thùng đủ điều kiện") +
        num("amount", "Số tiền phải trả (đ)") +
        num("debt", "Dư nợ khác (đ)") +
        num("days", "Số ngày đến lúc trả", 0, 3650) +
        "<div id=csPay></div><p>Đối chiếu từng chính sách riêng, không hạch toán và không áp dụng cho đơn tiền mặt.</p>",
    );
    const f = pop.querySelector("form");
    f.oninput = () => {
      const d = Object.fromEntries(new FormData(f)),
        buyer = dealers[+d.buyer];
      if (!buyer || !f.checkValidity() || !+d.amount) {
        $("csPay").textContent = "Nhập số tiền và thông tin hợp lệ.";
        return;
      }
      $("csPay").innerHTML = table(
        "Chính sách|Giảm|Cần trả|Cảnh báo",
        list
          .filter(
            (x) => matches(x, buyer) && skuOK(x, +d.prod) && +d.boxes >= x.min,
          )
          .map((p) => {
            const pct = p.early.find((x) => +d.days <= x[0])?.[1] || 0;
            return [
              ref(p),
              pct + "%",
              money(+d.amount - Math.round((d.amount * pct) / 100)),
              [
                p.limit && +d.debt + +d.amount > p.limit ? "Vượt hạn mức" : "",
                p.days && +d.days > p.days ? "Quá hạn" : "",
              ]
                .filter(Boolean)
                .join(" · ") || "—",
            ];
          }),
      );
    };
    f.oninput();
  }
  function share() {
    if (R !== 1 || !privateMode()) return;
    const all = people();
    const f = modal(
      "Tạo bản công bố riêng",
      sel("person", "Người nhận", "wh", [
        ["wh", "Thủ kho"],
        ...all.map((d) => [d.id, d.n + " · " + d.tier]),
      ]) +
        "<p>Chỉ gồm chính sách còn hiệu lực. Mã dùng một lần trong cùng thẻ trình duyệt, hết hạn sau 15 phút. Có thể in bản công bố để chuyển riêng cho người nhận.</p>",
      async (d) => {
        const wh = d.person === "wh",
          person = all.find((x) => x.id === d.person);
        const rows = records().filter(
          (p) =>
            active(p) &&
            (wh
              ? [2, 9].includes(p.type)
              : p.publish && p.type !== 6 && person && matches(p, person)),
        );
        if (!rows.length) return no("Không có chính sách công bố phù hợp.");
        const notice = rows.map((p) => [
          ref(p),
          p.title,
          scope(p, true),
          terms(p, true),
          wh ? p.body : p.notice,
        ]);
        const key = crypto.getRandomValues(new Uint8Array(16)),
          iv = crypto.getRandomValues(new Uint8Array(12)),
          secret = vaultKey;
        const info = {
          role: wh ? 6 : 4,
          recipient: wh ? "Thủ kho" : person.n,
          expires: Date.now() + 900000,
          notice,
        };
        const data = await crypto.subtle.encrypt(
          { name: "AES-GCM", iv },
          await crypto.subtle.importKey("raw", key, "AES-GCM", false, [
            "encrypt",
          ]),
          utf8.encode(JSON.stringify(info)),
        );
        if (R !== 1 || secret !== vaultKey || !f.isConnected) return false;
        const code = Array.from(key, (n) =>
          n.toString(16).padStart(2, "0"),
        ).join("");
        const slot = "sr41-share-" + info.role;
        sessionStorage.setItem(
          slot,
          JSON.stringify([Array.from(iv), Array.from(new Uint8Array(data))]),
        );
        pop.close();
        panel(
          "Bản công bố · " + esc(info.recipient),
          "<p>Mã một lần cho vai trò " +
            roles[info.role] +
            ' trên thẻ này. Mã mới thay mã trước.</p><input readonly onclick="this.select()" value="' +
            code +
            '">' +
            noticeHTML(info) +
            btn("In / Lưu PDF", "pricePrint(this.previousElementSibling)"),
        );
        return false;
      },
      "Tạo mã",
    );
  }
  function noticeHTML(info) {
    return (
      "<div><h2>SUNRISE · " +
      esc(info.recipient) +
      "</h2>" +
      info.notice
        .map(
          ([code, title, s, t, n]) =>
            "<h3>" +
            esc(code + " · " + title) +
            "</h3><p>" +
            esc(s) +
            "</p><p>" +
            esc(t) +
            '</p><p style="white-space:pre-wrap">' +
            esc(n) +
            "</p>",
        )
        .join("") +
      "</div>"
    );
  }
  function unlockNotice() {
    if (![4, 6].includes(R)) return;
    const role = R,
      slot = "sr41-share-" + role;
    const form = modal(
      "Mở bản công bố riêng",
      control(
        "pass",
        "Mã một lần từ GĐ kinh doanh",
        "",
        "password",
        "required maxlength=32",
      ),
      async (d) => {
        try {
          if (!/^[a-f0-9]{32}$/i.test(d.pass)) throw Error();
          const [iv, data] = JSON.parse(sessionStorage.getItem(slot));
          const key = Uint8Array.from(d.pass.match(/../g), (c) =>
            parseInt(c, 16),
          );
          const secret = await crypto.subtle.importKey(
            "raw",
            key,
            "AES-GCM",
            false,
            ["decrypt"],
          );
          const info = JSON.parse(
            new TextDecoder().decode(
              await crypto.subtle.decrypt(
                { name: "AES-GCM", iv: new Uint8Array(iv) },
                secret,
                new Uint8Array(data),
              ),
            ),
          );
          if (
            role !== R ||
            info.role !== role ||
            Date.now() > info.expires ||
            !form.isConnected
          )
            throw Error();
          sessionStorage.removeItem(slot);
          pop.close();
          panel("Bản công bố", noticeHTML(info));
          const node = pop.querySelector("form");
          setTimeout(() => {
            if (node.isConnected) {
              pop.close();
              pop.replaceChildren();
            }
          }, info.expires - Date.now());
          return false;
        } catch {
          return no("Mã không đúng, đã dùng hoặc hết hạn trên thẻ này.");
        }
      },
      "Mở",
    );
  }

  return {
    share,
    unlockNotice,
    render,
    reset,
    apply,
    receipt,
    takeGifts,
    edit,
    move,
    attachment,
    sim,
    compare,
    pdf,
    linked,
    suggest,
    settle,
    filter(x) {
      tab = x;
      go(9);
    },
    kind(x) {
      kind = x;
      go(9);
    },
    who(x) {
      account = x;
      go(9);
    },
  };
})();

let baseline = snapshot(),
  changeSource = "Đơn hàng";
start();readPolicies();
window.onhashchange = start;
if ("serviceWorker" in navigator && location.protocol === "https:")
  navigator.serviceWorker.register("./sw.js").catch(() => {});

/*MIT License

Copyright (c) 2018 gitlab.com/catamphetamine

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
MIT License

Copyright (c) 2020 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
(()=>{var ae={createDocument:function(e){return new DOMParser().parseFromString(e.trim(),"text/xml")}};var A=Uint8Array,R=Uint16Array,ue=Uint32Array,fe=new A([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),le=new A([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),tt=new A([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),se=function(r,e){for(var t=new R(31),n=0;n<31;++n)t[n]=e+=1<<r[n-1];for(var o=new ue(t[30]),n=1;n<30;++n)for(var i=t[n];i<t[n+1];++i)o[i]=i-t[n]<<5|n;return[t,o]},ce=se(fe,2),pe=ce[0],nt=ce[1];pe[28]=258,nt[258]=28;var ve=se(le,0),ot=ve[0],Un=ve[1],Sr=new R(32768);for(v=0;v<32768;++v)N=(v&43690)>>>1|(v&21845)<<1,N=(N&52428)>>>2|(N&13107)<<2,N=(N&61680)>>>4|(N&3855)<<4,Sr[v]=((N&65280)>>>8|(N&255)<<8)>>>1;var N,v,Q=(function(r,e,t){for(var n=r.length,o=0,i=new R(e);o<n;++o)r[o]&&++i[r[o]-1];var f=new R(e);for(o=0;o<e;++o)f[o]=f[o-1]+i[o-1]<<1;var a;if(t){a=new R(1<<e);var u=15-e;for(o=0;o<n;++o)if(r[o])for(var l=o<<4|r[o],s=e-r[o],c=f[r[o]-1]++<<s,p=c|(1<<s)-1;c<=p;++c)a[Sr[c]>>>u]=l}else for(a=new R(n),o=0;o<n;++o)r[o]&&(a[o]=Sr[f[r[o]-1]++]>>>15-r[o]);return a}),rr=new A(288);for(v=0;v<144;++v)rr[v]=8;var v;for(v=144;v<256;++v)rr[v]=9;var v;for(v=256;v<280;++v)rr[v]=7;var v;for(v=280;v<288;++v)rr[v]=8;var v,he=new A(32);for(v=0;v<32;++v)he[v]=5;var v;var it=Q(rr,9,1);var at=Q(he,5,1),br=function(r){for(var e=r[0],t=1;t<r.length;++t)r[t]>e&&(e=r[t]);return e},T=function(r,e,t){var n=e/8|0;return(r[n]|r[n+1]<<8)>>(e&7)&t},dr=function(r,e){var t=e/8|0;return(r[t]|r[t+1]<<8|r[t+2]<<16)>>(e&7)},ut=function(r){return(r+7)/8|0},xr=function(r,e,t){(e==null||e<0)&&(e=0),(t==null||t>r.length)&&(t=r.length);var n=new(r.BYTES_PER_ELEMENT==2?R:r.BYTES_PER_ELEMENT==4?ue:A)(t-e);return n.set(r.subarray(e,t)),n};var ft=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],j=function(r,e,t){var n=new Error(e||ft[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,j),!t)throw n;return n},lt=function(r,e,t){var n=r.length;if(!n||t&&t.f&&!t.l)return e||new A(0);var o=!e||t,i=!t||t.i;t||(t={}),e||(e=new A(n*3));var f=function(ne){var oe=e.length;if(ne>oe){var ie=new A(Math.max(oe*2,ne));ie.set(e),e=ie}},a=t.f||0,u=t.p||0,l=t.b||0,s=t.l,c=t.d,p=t.m,y=t.n,O=n*8;do{if(!s){a=T(r,u,1);var E=T(r,u+1,3);if(u+=3,E)if(E==1)s=it,c=at,p=9,y=5;else if(E==2){var K=T(r,u,31)+257,sr=T(r,u+10,15)+4,_=K+T(r,u+5,31)+1;u+=14;for(var U=new A(_),W=new A(19),h=0;h<sr;++h)W[tt[h]]=T(r,u+h*3,7);u+=sr*3;for(var w=br(W),H=(1<<w)-1,B=Q(W,w,1),h=0;h<_;){var P=B[T(r,u,H)];u+=P&15;var m=P>>>4;if(m<16)U[h++]=m;else{var x=0,V=0;for(m==16?(V=3+T(r,u,3),u+=2,x=U[h-1]):m==17?(V=3+T(r,u,7),u+=3):m==18&&(V=11+T(r,u,127),u+=7);V--;)U[h++]=x}}var S=U.subarray(0,K),g=U.subarray(K);p=br(S),y=br(g),s=Q(S,p,1),c=Q(g,y,1)}else j(1);else{var m=ut(u)+4,d=r[m-4]|r[m-3]<<8,D=m+d;if(D>n){i&&j(0);break}o&&f(l+d),e.set(r.subarray(m,D),l),t.b=l+=d,t.p=u=D*8,t.f=a;continue}if(u>O){i&&j(0);break}}o&&f(l+131072);for(var $=(1<<p)-1,q=(1<<y)-1,Y=u;;Y=u){var x=s[dr(r,u)&$],F=x>>>4;if(u+=x&15,u>O){i&&j(0);break}if(x||j(2),F<256)e[l++]=F;else if(F==256){Y=u,s=null;break}else{var J=F-254;if(F>264){var h=F-257,M=fe[h];J=T(r,u,(1<<M)-1)+pe[h],u+=M}var yr=c[dr(r,u)&q],gr=yr>>>4;yr||j(3),u+=yr&15;var g=ot[gr];if(gr>3){var M=le[gr];g+=dr(r,u)&(1<<M)-1,u+=M}if(u>O){i&&j(0);break}o&&f(l+131072);for(var te=l+J;l<te;l+=4)e[l]=e[l-g],e[l+1]=e[l+1-g],e[l+2]=e[l+2-g],e[l+3]=e[l+3-g];l=te}}t.l=s,t.p=Y,t.b=l,t.f=a,s&&(a=1,t.m=p,t.d=c,t.n=y)}while(!a);return l==e.length?e:xr(e,0,l)};var st=new A(0);var z=function(r,e){return r[e]|r[e+1]<<8},I=function(r,e){return(r[e]|r[e+1]<<8|r[e+2]<<16|r[e+3]<<24)>>>0},wr=function(r,e){return I(r,e)+I(r,e+4)*4294967296};function ct(r,e){return lt(r,e)}var Or=typeof TextDecoder<"u"&&new TextDecoder,pt=0;try{Or.decode(st,{stream:!0}),pt=1}catch{}var vt=function(r){for(var e="",t=0;;){var n=r[t++],o=(n>127)+(n>223)+(n>239);if(t+o>r.length)return[e,xr(r,t-1)];o?o==3?(n=((n&15)<<18|(r[t++]&63)<<12|(r[t++]&63)<<6|r[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):o&1?e+=String.fromCharCode((n&31)<<6|r[t++]&63):e+=String.fromCharCode((n&15)<<12|(r[t++]&63)<<6|r[t++]&63):e+=String.fromCharCode(n)}};function Ar(r,e){if(e){for(var t="",n=0;n<r.length;n+=16384)t+=String.fromCharCode.apply(null,r.subarray(n,n+16384));return t}else{if(Or)return Or.decode(r);var o=vt(r),i=o[0],f=o[1];return f.length&&j(8),i}}var ht=function(r,e){return e+30+z(r,e+26)+z(r,e+28)},mt=function(r,e,t){var n=z(r,e+28),o=z(r,e+30),i=Ar(r.subarray(e+46,e+46+n),!(z(r,e+8)&2048)),f=e+46+n,a=I(r,e+20),u=t&&a==4294967295?yt(r,f,o):[a,I(r,e+24),I(r,e+42)],l=u[0],s=u[1],c=u[2];return[z(r,e+10),l,s,i,f+o+z(r,e+32),c]},yt=function(r,e,t){for(var n=e+t;z(r,e)!=1;e+=4+z(r,e+2))e+4>n&&j(13);return[wr(r,e+12),wr(r,e+4),wr(r,e+20)]};function me(r,e){for(var t={},n=r.length-22;I(r,n)!=101010256;--n)(!n||r.length-n>65558)&&j(13);var o=z(r,n+8);if(!o)return{};var i=I(r,n+16),f=i==4294967295||o==65535;if(f){var a=I(r,n-12);f=I(r,a)==101075792,f&&(o=I(r,a+32),i=I(r,a+48))}for(var u=e&&e.filter,l=0;l<o;++l){var s=mt(r,i,f),c=s[0],p=s[1],y=s[2],O=s[3],E=s[4],m=s[5],d=ht(r,m);i=E,(!u||u({name:O,size:p,originalSize:y,compression:c}))&&(c?c==8?t[O]=ct(r.subarray(d,d+p),new A(y)):j(14,"unknown compression type "+c):t[O]=xr(r,d,d+p))}return t}function jr(r){return r instanceof File||r instanceof Blob?r.arrayBuffer().then(Pr):Pr(r)}function Pr(r){var e=new Uint8Array(r),t=me(e);return Promise.resolve(gt(t))}function gt(r){for(var e=[],t=0,n=Object.keys(r);t<n.length;t++){var o=n[t];e[o]=Ar(r[o])}return e}function C(r,e){for(var t=0;t<r.childNodes.length;){var n=r.childNodes[t];if(n.nodeType===1&&k(n)===e)return n;t++}}function L(r,e){for(var t=[],n=0;n<r.childNodes.length;){var o=r.childNodes[n];o.nodeType===1&&k(o)===e&&t.push(o),n++}return t}function er(r,e,t){for(var n=0;n<r.childNodes.length;){var o=r.childNodes[n];e?o.nodeType===1&&k(o)===e&&t(o,n):t(o,n),n++}}function ye(r,e,t){var n=[];return er(r,e,function(o,i){n.push(t(o,i))}),n}var bt=/.+\:/;function k(r){return r.tagName.replace(bt,"")}function Er(r){if(r.nodeType!==1)return r.textContent;for(var e="<"+k(r),t=0;t<r.attributes.length;)e+=" "+r.attributes[t].name+'="'+r.attributes[t].value+'"',t++;e+=">";for(var n=0;n<r.childNodes.length;)e+=Er(r.childNodes[n]),n++;return e+="</"+k(r)+">",e}function ge(r){var e=r.documentElement,t=C(e,"sheetData"),n=[];return er(t,"row",function(o){er(o,"c",function(i){n.push(i)})}),n}function be(r,e){return C(e,"v")}function de(r,e){if(e.firstChild&&k(e.firstChild)==="is"&&e.firstChild.firstChild&&k(e.firstChild.firstChild)==="t")return e.firstChild.firstChild.textContent}function we(r){var e=r.documentElement,t=C(e,"dimension");if(t)return t.getAttribute("ref")}function Se(r){var e=r.documentElement,t=C(e,"cellStyleXfs");return t?L(t,"xf"):[]}function Oe(r){var e=r.documentElement,t=C(e,"cellXfs");return t?L(t,"xf"):[]}function xe(r){var e=r.documentElement,t=[],n=C(e,"numFmts");return n?L(n,"numFmt"):[]}function Ae(r){var e=r.documentElement;return ye(e,"si",function(t){var n=C(t,"t");if(n)return n.textContent;var o="";return er(t,"r",function(i){o+=C(i,"t").textContent}),o})}function Pe(r){var e=r.documentElement;return C(e,"workbookPr")}function je(r){var e=r.documentElement;return L(e,"Relationship")}function Ee(r){var e=r.documentElement,t=C(e,"sheets");return L(t,"sheet")}function Tr(r,e){var t=e.createDocument(r),n={},o=Pe(t);o&&o.getAttribute("date1904")==="1"&&(n.epoch1904=!0),n.sheets=[];var i=function(a){a.getAttribute("name")&&n.sheets.push({id:a.getAttribute("sheetId"),name:a.getAttribute("name"),relationId:a.getAttribute("r:id")})};return Ee(t).forEach(i),n}function Cr(r,e){var t=e.createDocument(r),n={sheets:{},sharedStrings:void 0,styles:void 0},o=function(f){var a=f.getAttribute("Target"),u=f.getAttribute("Type");switch(u){case"http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles":n.styles=Ir(a);break;case"http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings":n.sharedStrings=Ir(a);break;case"http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet":n.sheets[f.getAttribute("Id")]=Ir(a);break}};return je(t).forEach(o),n}function Ir(r){return r[0]==="/"?r.slice(1):"xl/"+r}function tr(r){"@babel/helpers - typeof";return tr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},tr(r)}function Te(r,e){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);e&&(n=n.filter(function(o){return Object.getOwnPropertyDescriptor(r,o).enumerable})),t.push.apply(t,n)}return t}function Ie(r){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Te(Object(t),!0).forEach(function(n){dt(r,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):Te(Object(t)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(t,n))})}return r}function dt(r,e,t){return e=wt(e),e in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}function wt(r){var e=St(r,"string");return tr(e)==="symbol"?e:String(e)}function St(r,e){if(tr(r)!=="object"||r===null)return r;var t=r[Symbol.toPrimitive];if(t!==void 0){var n=t.call(r,e||"default");if(tr(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(r)}function Fr(r,e){if(!r)return{};var t=e.createDocument(r),n=Se(t).map(Dr),o=xe(t).map(Ot).reduce(function(f,a){return f[a.id]=a,f},[]),i=function(a){return a.hasAttribute("xfId")?Ie(Ie({},n[a.xfId]),Dr(a,o)):Dr(a,o)};return Oe(t).map(i)}function Ot(r){return{id:r.getAttribute("numFmtId"),template:r.getAttribute("formatCode")}}function Dr(r,e){var t={};if(r.hasAttribute("numFmtId")){var n=r.getAttribute("numFmtId");e[n]?t.numberFormat=e[n]:t.numberFormat={id:n}}return t}function Mr(r,e){return r?Ae(e.createDocument(r)):[]}function nr(r,e){e&&e.epoch1904&&(r+=1462);var t=70*365+19,n=3600*1e3;return new Date(Math.round((r-t)*24*n))}function xt(r,e){var t=typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(t)return(t=t.call(r)).next.bind(t);if(Array.isArray(r)||(t=At(r))||e&&r&&typeof r.length=="number"){t&&(r=t);var n=0;return function(){return n>=r.length?{done:!0}:{done:!1,value:r[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function At(r,e){if(r){if(typeof r=="string")return Ce(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);if(t==="Object"&&r.constructor&&(t=r.constructor.name),t==="Map"||t==="Set")return Array.from(r);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Ce(r,e)}}function Ce(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=new Array(e);t<e;t++)n[t]=r[t];return n}function zr(r,e,t){if(r){var n=e[r];if(!n)throw new Error("Cell style not found: ".concat(r));if(!n.numberFormat)return!1;if(Pt.indexOf(Number(n.numberFormat.id))>=0||t.dateFormat&&n.numberFormat.template===t.dateFormat||t.smartDateParser!==!1&&n.numberFormat.template&&Tt(n.numberFormat.template))return!0}}var Pt=[14,15,16,17,18,19,20,21,22,27,30,36,45,46,47,50,57],jt=/^\[\$-414\]/,Et=/;@$/;function Tt(r){r=r.toLowerCase(),r=r.replace(jt,""),r=r.replace(Et,"");for(var e=r.split(/\W+/),t=xt(e),n;!(n=t()).done;){var o=n.value;if(It.indexOf(o)<0)return!1}return!0}var It=["ss","mm","h","hh","am","pm","d","dd","m","mm","mmm","mmmm","yy","yyyy","e"];function Vr(r,e,t){var n=t.getInlineStringValue,o=t.getInlineStringXml,i=t.getStyleId,f=t.styles,a=t.values,u=t.properties,l=t.options;switch(e||(e="n"),e){case"str":r=Nr(r,l);break;case"inlineStr":if(r=n(),r===void 0)throw new Error('Unsupported "inline string" cell value structure: '.concat(o()));r=Nr(r,l);break;case"s":var s=Number(r);if(isNaN(s))throw new Error('Invalid "shared" string index: '.concat(r));if(s>=a.length)throw new Error('An out-of-bounds "shared" string index: '.concat(r));r=a[s],r=Nr(r,l);break;case"b":if(r==="1")r=!0;else if(r==="0")r=!1;else throw new Error('Unsupported "boolean" cell value: '.concat(r));break;case"z":r=void 0;break;case"e":r=Ct(r);break;case"d":if(r===void 0)break;var c=new Date(r);if(isNaN(c.valueOf()))throw new Error('Unsupported "date" cell value: '.concat(r));r=c;break;case"n":if(r===void 0)break;var p=zr(i(),f,l);p?(r=De(r),r=nr(r,u)):r=(l.parseNumber||De)(r);break;default:throw new TypeError("Cell type not supported: ".concat(e))}return r===void 0&&(r=null),r}function Ct(r){switch(r){case 0:return"#NULL!";case 7:return"#DIV/0!";case 15:return"#VALUE!";case 23:return"#REF!";case 29:return"#NAME?";case 36:return"#NUM!";case 42:return"#N/A";case 43:return"#GETTING_DATA";default:return"#ERROR_".concat(r)}}function Nr(r,e){return e.trim!==!1&&(r=r.trim()),r===""&&(r=void 0),r}function De(r){var e=Number(r);if(isNaN(e))throw new Error('Invalid "numeric" cell value: '.concat(r));return e}var Dt=["","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];function Fe(r){var e=function(l,s){return l-s},t=r.map(function(u){return u.row}).sort(e),n=r.map(function(u){return u.column}).sort(e),o=t[0],i=t[t.length-1],f=n[0],a=n[n.length-1];return[{row:o,column:f},{row:i,column:a}]}function Ft(r){for(var e=0,t=0;t<r.length;)e*=26,e+=Dt.indexOf(r[t]),t++;return e}function cr(r){return r=r.split(/(\d+)/),[parseInt(r[1]),Ft(r[0].trim())]}function kr(r,e,t,n,o,i,f){var a=cr(r.getAttribute("r")),u=be(e,r),l=u&&u.textContent,s;return r.hasAttribute("t")&&(s=r.getAttribute("t")),{row:a[0],column:a[1],value:Vr(l,s,{getInlineStringValue:function(){return de(e,r)},getInlineStringXml:function(){return Er(r)},getStyleId:function(){return r.getAttribute("s")},styles:o,values:n,properties:i,options:f})}}function Ur(r,e,t,n,o,i){var f=ge(r);return f.length===0?[]:f.map(function(a){return kr(a,r,e,t,n,o,i)})}function Mt(r,e){return kt(r)||Vt(r,e)||Nt(r,e)||zt()}function zt(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Nt(r,e){if(r){if(typeof r=="string")return Me(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);if(t==="Object"&&r.constructor&&(t=r.constructor.name),t==="Map"||t==="Set")return Array.from(r);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Me(r,e)}}function Me(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=new Array(e);t<e;t++)n[t]=r[t];return n}function Vt(r,e){var t=r==null?null:typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(t!=null){var n,o,i,f,a=[],u=!0,l=!1;try{if(i=(t=t.call(r)).next,e===0){if(Object(t)!==t)return;u=!1}else for(;!(u=(n=i.call(t)).done)&&(a.push(n.value),a.length!==e);u=!0);}catch(s){l=!0,o=s}finally{try{if(!u&&t.return!=null&&(f=t.return(),Object(f)!==f))return}finally{if(l)throw o}}return a}}function kt(r){if(Array.isArray(r))return r}function Rr(r){var e=we(r);if(e)return e=e.split(":").map(cr).map(function(t){var n=Mt(t,2),o=n[0],i=n[1];return{row:o,column:i}}),e.length===1&&(e=[e[0],e[0]]),e}function _r(r,e,t,n,o,i){var f=e.createDocument(r),a=Ur(f,e,t,n,o,i),u=Rr(f)||Fe(a);return{cells:a,dimensions:u}}function Ut(r,e){var t=typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(t)return(t=t.call(r)).next.bind(t);if(Array.isArray(r)||(t=Rt(r))||e&&r&&typeof r.length=="number"){t&&(r=t);var n=0;return function(){return n>=r.length?{done:!0}:{done:!1,value:r[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Rt(r,e){if(r){if(typeof r=="string")return ze(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);if(t==="Object"&&r.constructor&&(t=r.constructor.name),t==="Map"||t==="Set")return Array.from(r);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return ze(r,e)}}function ze(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=new Array(e);t<e;t++)n[t]=r[t];return n}function Br(r){for(var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=e.rowIndexMap,n=e.accessor,o=n===void 0?function(c){return c}:n,i=e.onlyTrimAtTheEnd,f=r.length-1;f>=0;){for(var a=!0,u=Ut(r[f]),l;!(l=u()).done;){var s=l.value;if(o(s)!==null){a=!1;break}}if(a)r.splice(f,1),t&&t.splice(f,1);else if(i)break;f--}return r}function _t(r,e){var t=typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(t)return(t=t.call(r)).next.bind(t);if(Array.isArray(r)||(t=Bt(r))||e&&r&&typeof r.length=="number"){t&&(r=t);var n=0;return function(){return n>=r.length?{done:!0}:{done:!1,value:r[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Bt(r,e){if(r){if(typeof r=="string")return Ne(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);if(t==="Object"&&r.constructor&&(t=r.constructor.name),t==="Map"||t==="Set")return Array.from(r);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Ne(r,e)}}function Ne(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=new Array(e);t<e;t++)n[t]=r[t];return n}function Lr(r){for(var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=e.accessor,n=t===void 0?function(c){return c}:t,o=e.onlyTrimAtTheEnd,i=r[0].length-1;i>=0;){for(var f=!0,a=_t(r),u;!(u=a()).done;){var l=u.value;if(n(l[i])!==null){f=!1;break}}if(f)for(var s=0;s<r.length;)r[s].splice(i,1),s++;else if(o)break;i--}return r}function Lt(r,e){var t=typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(t)return(t=t.call(r)).next.bind(t);if(Array.isArray(r)||(t=ke(r))||e&&r&&typeof r.length=="number"){t&&(r=t);var n=0;return function(){return n>=r.length?{done:!0}:{done:!1,value:r[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Xt(r,e){return Kt(r)||Gt(r,e)||ke(r,e)||Zt()}function Zt(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function ke(r,e){if(r){if(typeof r=="string")return Ve(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);if(t==="Object"&&r.constructor&&(t=r.constructor.name),t==="Map"||t==="Set")return Array.from(r);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Ve(r,e)}}function Ve(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=new Array(e);t<e;t++)n[t]=r[t];return n}function Gt(r,e){var t=r==null?null:typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(t!=null){var n,o,i,f,a=[],u=!0,l=!1;try{if(i=(t=t.call(r)).next,e===0){if(Object(t)!==t)return;u=!1}else for(;!(u=(n=i.call(t)).done)&&(a.push(n.value),a.length!==e);u=!0);}catch(s){l=!0,o=s}finally{try{if(!u&&t.return!=null&&(f=t.return(),Object(f)!==f))return}finally{if(l)throw o}}return a}}function Kt(r){if(Array.isArray(r))return r}function Xr(r,e){var t=r.dimensions,n=r.cells;if(n.length===0)return[];for(var o=Xt(t,2),i=o[0],f=o[1],a=f.column,u=f.row,l=new Array(u),s=0;s<u;){l[s]=new Array(a);for(var c=0;c<a;)l[s][c]=null,c++;s++}for(var p=Lt(n),y;!(y=p()).done;){var O=y.value,E=O.row-1,m=O.column-1;m<a&&E<u&&(l[E][m]=O.value)}var d=e.rowMap;if(d)for(var D=0;D<l.length;)d[D]=D,D++;return l=Br(Lr(l,{onlyTrimAtTheEnd:!0}),{onlyTrimAtTheEnd:!0,rowIndexMap:d}),e.transformData&&(l=e.transformData(l)),l}function or(r){"@babel/helpers - typeof";return or=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},or(r)}function Wt(r,e){var t=typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(t)return(t=t.call(r)).next.bind(t);if(Array.isArray(r)||(t=Ht(r))||e&&r&&typeof r.length=="number"){t&&(r=t);var n=0;return function(){return n>=r.length?{done:!0}:{done:!1,value:r[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Ht(r,e){if(r){if(typeof r=="string")return Ue(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);if(t==="Object"&&r.constructor&&(t=r.constructor.name),t==="Map"||t==="Set")return Array.from(r);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Ue(r,e)}}function Ue(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=new Array(e);t<e;t++)n[t]=r[t];return n}function Re(r,e){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);e&&(n=n.filter(function(o){return Object.getOwnPropertyDescriptor(r,o).enumerable})),t.push.apply(t,n)}return t}function _e(r){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Re(Object(t),!0).forEach(function(n){$t(r,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):Re(Object(t)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(t,n))})}return r}function $t(r,e,t){return e=qt(e),e in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}function qt(r){var e=Yt(r,"string");return or(e)==="symbol"?e:String(e)}function Yt(r,e){if(or(r)!=="object"||r===null)return r;var t=r[Symbol.toPrimitive];if(t!==void 0){var n=t.call(r,e||"default");if(or(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(r)}function Zr(r,e){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{};t.sheet||(t=_e({sheet:1},t));var n=function(p){if(!r[p])throw new Error('"'.concat(p,'" file not found inside the *.xlsx file zip archive'));return r[p]},o=Cr(n("xl/_rels/workbook.xml.rels"),e),i=o.sharedStrings?Mr(n(o.sharedStrings),e):[],f=o.styles?Fr(n(o.styles),e):{},a=Tr(n("xl/workbook.xml"),e);if(t.getSheets)return a.sheets.map(function(c){var p=c.name;return{name:p}});var u=Jt(t.sheet,a.sheets);if(!u||!o.sheets[u])throw Qt(t.sheet,a.sheets);var l=_r(n(o.sheets[u]),e,i,f,a,t);t=_e({rowMap:[]},t);var s=Xr(l,t);return t.properties?{data:s,properties:a}:s}function Jt(r,e){if(typeof r=="number"){var t=e[r-1];return t&&t.relationId}for(var n=Wt(e),o;!(o=n()).done;){var i=o.value;if(i.name===r)return i.relationId}}function Qt(r,e){var t=e&&e.map(function(n,o){return'"'.concat(n.name,'" (#').concat(o+1,")")}).join(", ");return new Error("Sheet ".concat(typeof r=="number"?"#"+r:'"'+r+'"'," not found in the *.xlsx file.").concat(e?" Available sheets: "+t+".":""))}function X(r){"@babel/helpers - typeof";return X=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},X(r)}function Be(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,en(n.key),n)}}function rn(r,e,t){return e&&Be(r.prototype,e),t&&Be(r,t),Object.defineProperty(r,"prototype",{writable:!1}),r}function en(r){var e=tn(r,"string");return X(e)==="symbol"?e:String(e)}function tn(r,e){if(X(r)!=="object"||r===null)return r;var t=r[Symbol.toPrimitive];if(t!==void 0){var n=t.call(r,e||"default");if(X(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(r)}function nn(r,e){if(!(r instanceof e))throw new TypeError("Cannot call a class as a function")}function on(r,e){if(typeof e!="function"&&e!==null)throw new TypeError("Super expression must either be null or a function");r.prototype=Object.create(e&&e.prototype,{constructor:{value:r,writable:!0,configurable:!0}}),Object.defineProperty(r,"prototype",{writable:!1}),e&&ir(r,e)}function an(r){var e=Le();return function(){var n=ar(r),o;if(e){var i=ar(this).constructor;o=Reflect.construct(n,arguments,i)}else o=n.apply(this,arguments);return un(this,o)}}function un(r,e){if(e&&(X(e)==="object"||typeof e=="function"))return e;if(e!==void 0)throw new TypeError("Derived constructors may only return object or undefined");return fn(r)}function fn(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Gr(r){var e=typeof Map=="function"?new Map:void 0;return Gr=function(n){if(n===null||!ln(n))return n;if(typeof n!="function")throw new TypeError("Super expression must either be null or a function");if(typeof e<"u"){if(e.has(n))return e.get(n);e.set(n,o)}function o(){return pr(n,arguments,ar(this).constructor)}return o.prototype=Object.create(n.prototype,{constructor:{value:o,enumerable:!1,writable:!0,configurable:!0}}),ir(o,n)},Gr(r)}function pr(r,e,t){return Le()?pr=Reflect.construct.bind():pr=function(o,i,f){var a=[null];a.push.apply(a,i);var u=Function.bind.apply(o,a),l=new u;return f&&ir(l,f.prototype),l},pr.apply(null,arguments)}function Le(){if(typeof Reflect>"u"||!Reflect.construct||Reflect.construct.sham)return!1;if(typeof Proxy=="function")return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){})),!0}catch{return!1}}function ln(r){return Function.toString.call(r).indexOf("[native code]")!==-1}function ir(r,e){return ir=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(n,o){return n.__proto__=o,n},ir(r,e)}function ar(r){return ar=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(t){return t.__proto__||Object.getPrototypeOf(t)},ar(r)}var b=(function(r){on(t,r);var e=an(t);function t(n){var o;return nn(this,t),o=e.call(this,"invalid"),o.reason=n,o}return rn(t)})(Gr(Error));function Kr(r){if(typeof r=="string"){var e=r;if(r=Number(r),String(r)!==e)throw new b("not_a_number")}if(typeof r!="number")throw new b("not_a_number");if(isNaN(r))throw new b("invalid_number");if(!isFinite(r))throw new b("out_of_bounds");return r}function Wr(r){if(typeof r=="string")return r;if(typeof r=="number"){if(isNaN(r))throw new b("invalid_number");if(!isFinite(r))throw new b("out_of_bounds");return String(r)}throw new b("not_a_string")}function Hr(r){if(typeof r=="boolean")return r;throw new b("not_a_boolean")}function $r(r,e){var t=e.properties;if(r instanceof Date){if(isNaN(r.valueOf()))throw new b("out_of_bounds");return r}if(typeof r=="number"){if(isNaN(r))throw new b("invalid_number");if(!isFinite(r))throw new b("out_of_bounds");var n=nr(r,t);if(isNaN(n.valueOf()))throw new b("out_of_bounds");return n}throw new b("not_a_date")}function sn(r,e){return vn(r)||pn(r,e)||He(r,e)||cn()}function cn(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function pn(r,e){var t=r==null?null:typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(t!=null){var n,o,i,f,a=[],u=!0,l=!1;try{if(i=(t=t.call(r)).next,e===0){if(Object(t)!==t)return;u=!1}else for(;!(u=(n=i.call(t)).done)&&(a.push(n.value),a.length!==e);u=!0);}catch(s){l=!0,o=s}finally{try{if(!u&&t.return!=null&&(f=t.return(),Object(f)!==f))return}finally{if(l)throw o}}return a}}function vn(r){if(Array.isArray(r))return r}function G(r){"@babel/helpers - typeof";return G=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},G(r)}function hn(r,e){var t=typeof Symbol<"u"&&r[Symbol.iterator]||r["@@iterator"];if(t)return(t=t.call(r)).next.bind(t);if(Array.isArray(r)||(t=He(r))||e&&r&&typeof r.length=="number"){t&&(r=t);var n=0;return function(){return n>=r.length?{done:!0}:{done:!1,value:r[n++]}}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function He(r,e){if(r){if(typeof r=="string")return Xe(r,e);var t=Object.prototype.toString.call(r).slice(8,-1);if(t==="Object"&&r.constructor&&(t=r.constructor.name),t==="Map"||t==="Set")return Array.from(r);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Xe(r,e)}}function Xe(r,e){(e==null||e>r.length)&&(e=r.length);for(var t=0,n=new Array(e);t<e;t++)n[t]=r[t];return n}function Ze(r,e){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);e&&(n=n.filter(function(o){return Object.getOwnPropertyDescriptor(r,o).enumerable})),t.push.apply(t,n)}return t}function Ge(r){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Ze(Object(t),!0).forEach(function(n){mn(r,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):Ze(Object(t)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(t,n))})}return r}function mn(r,e,t){return e=yn(e),e in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}function yn(r){var e=gn(r,"string");return G(e)==="symbol"?e:String(e)}function gn(r,e){if(G(r)!=="object"||r===null)return r;var t=r[Symbol.toPrimitive];if(t!==void 0){var n=t.call(r,e||"default");if(G(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(r)}var Ke={schemaPropertyValueForMissingColumn:void 0,schemaPropertyValueForUndefinedCellValue:void 0,schemaPropertyValueForNullCellValue:null,schemaPropertyShouldSkipRequiredValidationForMissingColumn:function(){return!1},getEmptyObjectValue:function(){return null},getEmptyArrayValue:function(){return null},isColumnOriented:!1,arrayValueSeparator:","};function Yr(r,e,t){t?t=Ge(Ge({},Ke),t):t=Ke;var n=t,o=n.isColumnOriented,i=n.rowIndexMap;Sn(e),o&&(r=wn(r));for(var f=r[0],a=[],u=[],l=1;l<r.length;l++){var s=$e(e,r[l],l,void 0,f,u,t);a.push(s)}if(i)for(var c=hn(u),p;!(p=c()).done;){var y=p.value;y.row=i[y.row-1]+1}return{rows:a,errors:u}}function $e(r,e,t,n,o,i,f){for(var a={},u=!0,l=function(h){var w=h.column,H=h.value,B=h.error,P=h.reason,x={error:B,row:t+1,column:w,value:H};return P&&(x.reason=P),r[w].type&&(x.type=r[w].type),x},s=[],c=function(){var h=y[p],w=r[h],H=G(w.type)==="object"&&!Array.isArray(w.type),B="".concat(n||"",".").concat(w.prop),P,x=o.indexOf(h),V=x<0;V||(P=e[x]);var S,g,$;if(H)S=$e(w.type,e,t,B,o,i,f);else if(V)S=f.schemaPropertyValueForMissingColumn;else if(P===void 0)S=f.schemaPropertyValueForUndefinedCellValue;else if(P===null)S=f.schemaPropertyValueForNullCellValue;else if(Array.isArray(w.type)){var q=dn(P,f.arrayValueSeparator).map(function(J){if(!g){var M=We(J,w,f);return M.error&&(S=J,g=M.error,$=M.reason),M.value}});if(!g){var Y=q.every(qr);S=Y?f.getEmptyArrayValue(q,{path:B}):q}}else{var F=We(P,w,f);g=F.error,$=F.reason,S=g?P:F.value}!g&&qr(S)&&w.required&&s.push({column:h,value:S,isMissingColumn:V}),g?i.push(l({column:h,value:S,error:g,reason:$})):(u&&!qr(S)&&(u=!1),S!==void 0&&(a[w.prop]=S))},p=0,y=Object.keys(r);p<y.length;p++)c();if(u)return f.getEmptyObjectValue(a,{path:n});for(var O=0,E=s;O<E.length;O++){var m=E[O],d=m.column,D=m.value,K=m.isMissingColumn,sr=K&&f.schemaPropertyShouldSkipRequiredValidationForMissingColumn(d,{object:a});if(!sr){var _=r[d].required,U=typeof _=="boolean"?_:_(a);U&&i.push(l({column:d,value:D,error:"required"}))}}return a}function We(r,e,t){if(r===null)return{value:null};var n;if(e.parse?n=Z(r,e.parse):e.type?n=bn(r,Array.isArray(e.type)?e.type[0]:e.type,t):n={value:r},n.error)return n;if(n.value!==null){if(e.oneOf&&e.oneOf.indexOf(n.value)<0)return{error:"invalid",reason:"unknown"};if(e.validate)try{e.validate(n.value)}catch(o){return{error:o.message}}}return n}function Z(r,e){try{var t=e(r);return t===void 0?{value:null}:{value:t}}catch(o){var n={error:o.message};return o.reason&&(n.reason=o.reason),n}}function bn(r,e,t){switch(e){case String:return Z(r,Wr);case Number:return Z(r,Kr);case Date:return Z(r,function(n){return $r(n,{properties:t.properties})});case Boolean:return Z(r,Hr);default:if(typeof e=="function")return Z(r,e);throw new Error("Unsupported schema type: ".concat(e&&e.name||e))}}function qe(r,e,t){for(var n=0,o="",i;t+n<r.length;){var f=r[t+n];if(f===e)return[o,n];if(f==='"'){var a=qe(r,'"',t+n+1);o+=a[0],n+=1+a[1]+1}else o+=f,n++}return[o,n]}function dn(r,e){for(var t=[],n=0;n<r.length;){var o=qe(r,e,n),i=sn(o,2),f=i[0],a=i[1];n+=a+e.length,t.push(f.trim())}return t}var wn=function(e){return e[0].map(function(t,n){return e.map(function(o){return o[n]})})};function Sn(r){for(var e=0,t=Object.keys(r);e<t.length;e++){var n=t[e],o=r[n];if(!o.prop)throw new Error('"prop" not defined for schema entry "'.concat(n,'".'))}}function qr(r){return r==null}function ur(r){"@babel/helpers - typeof";return ur=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},ur(r)}function Ye(r,e){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);e&&(n=n.filter(function(o){return Object.getOwnPropertyDescriptor(r,o).enumerable})),t.push.apply(t,n)}return t}function Je(r){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Ye(Object(t),!0).forEach(function(n){On(r,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):Ye(Object(t)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(t,n))})}return r}function On(r,e,t){return e=xn(e),e in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}function xn(r){var e=An(r,"string");return ur(e)==="symbol"?e:String(e)}function An(r,e){if(ur(r)!=="object"||r===null)return r;var t=r[Symbol.toPrimitive];if(t!==void 0){var n=t.call(r,e||"default");if(ur(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(r)}function Jr(r,e){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},n=t.includeNullValues,o=t.ignoreEmptyRows,i=t.isColumnOriented,f=t.rowMap,a={schemaPropertyValueForMissingColumn:void 0,schemaPropertyValueForUndefinedCellValue:void 0,schemaPropertyValueForNullCellValue:void 0,schemaPropertyShouldSkipRequiredValidationForMissingColumn:function(s,c){var p=c.path;return!1},getEmptyObjectValue:function(s,c){var p=c.path;return p?void 0:null},getEmptyArrayValue:function(){return null},arrayValueSeparator:","};n&&(a.schemaPropertyValueForMissingColumn=null,a.schemaPropertyValueForUndefinedCellValue=null,a.schemaPropertyValueForNullCellValue=null,a.getEmptyObjectValue=function(l,s){var c=s.path;return null});var u=Yr(r,e,Je(Je({},a),{},{rowIndexMap:f,isColumnOriented:i}));return o!==!1&&(u.rows=u.rows.filter(function(l){return l!==a.getEmptyObjectValue(l,{path:void 0})})),u}function fr(r){"@babel/helpers - typeof";return fr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},fr(r)}var Pn=["schemaPropertyValueForEmptyCell"];function Qe(r,e){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);e&&(n=n.filter(function(o){return Object.getOwnPropertyDescriptor(r,o).enumerable})),t.push.apply(t,n)}return t}function rt(r){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Qe(Object(t),!0).forEach(function(n){jn(r,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):Qe(Object(t)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(t,n))})}return r}function jn(r,e,t){return e=En(e),e in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}function En(r){var e=Tn(r,"string");return fr(e)==="symbol"?e:String(e)}function Tn(r,e){if(fr(r)!=="object"||r===null)return r;var t=r[Symbol.toPrimitive];if(t!==void 0){var n=t.call(r,e||"default");if(fr(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(r)}function In(r,e){if(r==null)return{};var t=Cn(r,e),n,o;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(r);for(o=0;o<i.length;o++)n=i[o],!(e.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(r,n)&&(t[n]=r[n])}return t}function Cn(r,e){if(r==null)return{};var t={},n=Object.keys(r),o,i;for(i=0;i<n.length;i++)o=n[i],!(e.indexOf(o)>=0)&&(t[o]=r[o]);return t}function Qr(r,e,t){var n=arguments.length>3&&arguments[3]!==void 0?arguments[3]:{},o=n.schemaPropertyValueForEmptyCell,i=In(n,Pn);return r(e,t,rt(rt({},i),{},{schemaPropertyValueForNullCellValue:o}))}function re(r){"@babel/helpers - typeof";return re=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},re(r)}function vr(r){for(var e={},t=0,n=Object.keys(r);t<n.length;t++){var o=n[t],i=r[o],f=void 0;re(i)==="object"&&(i=Object.keys(r[o])[0],f=vr(r[o][i])),e[o]={prop:i},f&&(e[o].type=f)}return e}function lr(r){"@babel/helpers - typeof";return lr=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},lr(r)}var Dn=["schema","map"];function et(r,e){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);e&&(n=n.filter(function(o){return Object.getOwnPropertyDescriptor(r,o).enumerable})),t.push.apply(t,n)}return t}function hr(r){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?et(Object(t),!0).forEach(function(n){Fn(r,n,t[n])}):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):et(Object(t)).forEach(function(n){Object.defineProperty(r,n,Object.getOwnPropertyDescriptor(t,n))})}return r}function Fn(r,e,t){return e=Mn(e),e in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}function Mn(r){var e=zn(r,"string");return lr(e)==="symbol"?e:String(e)}function zn(r,e){if(lr(r)!=="object"||r===null)return r;var t=r[Symbol.toPrimitive];if(t!==void 0){var n=t.call(r,e||"default");if(lr(n)!=="object")return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(r)}function Nn(r,e){if(r==null)return{};var t=Vn(r,e),n,o;if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(r);for(o=0;o<i.length;o++)n=i[o],!(e.indexOf(n)>=0)&&Object.prototype.propertyIsEnumerable.call(r,n)&&(t[n]=r[n])}return t}function Vn(r,e){if(r==null)return{};var t={},n=Object.keys(r),o,i;for(i=0;i<n.length;i++)o=n[i],!(e.indexOf(o)>=0)&&(t[o]=r[o]);return t}function ee(r,e,t){var n=t.schema,o=t.map,i=Nn(t,Dn);!n&&o&&(n=vr(o));var f=Zr(r,e,hr(hr({},i),{},{properties:n||i.properties}));return n?Qr(Jr,f.data,n,hr(hr({},i),{},{properties:f.properties})):f}function mr(r){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return jr(r).then(function(t){return ee(t,ae,e)})}window.readSRExcel=mr;})();

/*                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "{}"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright (C) 2013-present   SheetJS LLC

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var officeLib=(()=>{var tr=Object.create;var Ue=Object.defineProperty;var ar=Object.getOwnPropertyDescriptor;var ir=Object.getOwnPropertyNames;var sr=Object.getPrototypeOf,ur=Object.prototype.hasOwnProperty;var hr=(u,h)=>()=>{try{return h||u((h={exports:{}}).exports,h),h.exports}catch(l){throw h=0,l}},or=(u,h)=>{for(var l in h)Ue(u,l,{get:h[l],enumerable:!0})},Re=(u,h,l,p)=>{if(h&&typeof h=="object"||typeof h=="function")for(let w of ir(h))!ur.call(u,w)&&w!==l&&Ue(u,w,{get:()=>h[w],enumerable:!(p=ar(h,w))||p.enumerable});return u};var cr=(u,h,l)=>(l=u!=null?tr(sr(u)):{},Re(h||!u||!u.__esModule?Ue(l,"default",{value:u,enumerable:!0}):l,u)),lr=u=>Re(Ue({},"__esModule",{value:!0}),u);var rr=hr((Ur,Ne)=>{var er={},mr=function(h){h.version="0.11.2";function l(r){for(var e="",n=r.length-1;n>=0;)e+=r.charAt(n--);return e}function p(r,e){for(var n="";n.length<e;)n+=r;return n}function w(r,e){var n=""+r;return n.length>=e?n:p("0",e-n.length)+n}function D(r,e){var n=""+r;return n.length>=e?n:p(" ",e-n.length)+n}function U(r,e){var n=""+r;return n.length>=e?n:n+p(" ",e-n.length)}function H(r,e){var n=""+Math.round(r);return n.length>=e?n:p("0",e-n.length)+n}function A(r,e){var n=""+r;return n.length>=e?n:p("0",e-n.length)+n}var m=Math.pow(2,32);function C(r,e){if(r>m||r<-m)return H(r,e);var n=Math.round(r);return A(n,e)}function G(r,e){return e=e||0,r.length>=7+e&&(r.charCodeAt(e)|32)===103&&(r.charCodeAt(e+1)|32)===101&&(r.charCodeAt(e+2)|32)===110&&(r.charCodeAt(e+3)|32)===101&&(r.charCodeAt(e+4)|32)===114&&(r.charCodeAt(e+5)|32)===97&&(r.charCodeAt(e+6)|32)===108}var N=[["Sun","Sunday"],["Mon","Monday"],["Tue","Tuesday"],["Wed","Wednesday"],["Thu","Thursday"],["Fri","Friday"],["Sat","Saturday"]],j=[["J","Jan","January"],["F","Feb","February"],["M","Mar","March"],["A","Apr","April"],["M","May","May"],["J","Jun","June"],["J","Jul","July"],["A","Aug","August"],["S","Sep","September"],["O","Oct","October"],["N","Nov","November"],["D","Dec","December"]];function ee(r){r[0]="General",r[1]="0",r[2]="0.00",r[3]="#,##0",r[4]="#,##0.00",r[9]="0%",r[10]="0.00%",r[11]="0.00E+00",r[12]="# ?/?",r[13]="# ??/??",r[14]="m/d/yy",r[15]="d-mmm-yy",r[16]="d-mmm",r[17]="mmm-yy",r[18]="h:mm AM/PM",r[19]="h:mm:ss AM/PM",r[20]="h:mm",r[21]="h:mm:ss",r[22]="m/d/yy h:mm",r[37]="#,##0 ;(#,##0)",r[38]="#,##0 ;[Red](#,##0)",r[39]="#,##0.00;(#,##0.00)",r[40]="#,##0.00;[Red](#,##0.00)",r[45]="mm:ss",r[46]="[h]:mm:ss",r[47]="mmss.0",r[48]="##0.0E+0",r[49]="@",r[56]='"\u4E0A\u5348/\u4E0B\u5348 "hh"\u6642"mm"\u5206"ss"\u79D2 "'}var R={};ee(R);var S=[],x=0;for(x=5;x<=8;++x)S[x]=32+x;for(x=23;x<=26;++x)S[x]=0;for(x=27;x<=31;++x)S[x]=14;for(x=50;x<=58;++x)S[x]=14;for(x=59;x<=62;++x)S[x]=x-58;for(x=67;x<=68;++x)S[x]=x-58;for(x=72;x<=75;++x)S[x]=x-58;for(x=67;x<=68;++x)S[x]=x-57;for(x=76;x<=78;++x)S[x]=x-56;for(x=79;x<=81;++x)S[x]=x-34;var Z=[];Z[5]=Z[63]='"$"#,##0_);\\("$"#,##0\\)',Z[6]=Z[64]='"$"#,##0_);[Red]\\("$"#,##0\\)',Z[7]=Z[65]='"$"#,##0.00_);\\("$"#,##0.00\\)',Z[8]=Z[66]='"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',Z[41]='_(* #,##0_);_(* \\(#,##0\\);_(* "-"_);_(@_)',Z[42]='_("$"* #,##0_);_("$"* \\(#,##0\\);_("$"* "-"_);_(@_)',Z[43]='_(* #,##0.00_);_(* \\(#,##0.00\\);_(* "-"??_);_(@_)',Z[44]='_("$"* #,##0.00_);_("$"* \\(#,##0.00\\);_("$"* "-"??_);_(@_)';function ie(r,e,n){for(var d=r<0?-1:1,a=r*d,y=0,i=1,v=0,k=1,g=0,E=0,z=Math.floor(a);g<e&&(z=Math.floor(a),v=z*i+y,E=z*g+k,!(a-z<5e-8));)a=1/(a-z),y=i,i=v,k=g,g=E;if(E>e&&(g>e?(E=k,v=y):(E=g,v=i)),!n)return[0,d*v,E];var W=Math.floor(d*v/E);return[W,d*v-W*E,E]}function se(r,e,n){if(r>2958465||r<0)return null;var d=r|0,a=Math.floor(86400*(r-d)),y=0,i=[],v={D:d,T:a,u:86400*(r-d)-a,y:0,m:0,d:0,H:0,M:0,S:0,q:0};if(Math.abs(v.u)<1e-6&&(v.u=0),e&&e.date1904&&(d+=1462),v.u>.9999&&(v.u=0,++a==86400&&(v.T=a=0,++d,++v.D)),d===60)i=n?[1317,10,29]:[1900,2,29],y=3;else if(d===0)i=n?[1317,8,29]:[1900,1,0],y=6;else{d>60&&--d;var k=new Date(1900,0,1);k.setDate(k.getDate()+d-1),i=[k.getFullYear(),k.getMonth()+1,k.getDate()],y=k.getDay(),d<60&&(y=(y+6)%7),n&&(y=Ce(k,i))}return v.y=i[0],v.m=i[1],v.d=i[2],v.S=a%60,a=Math.floor(a/60),v.M=a%60,a=Math.floor(a/60),v.H=a,v.q=y,v}h.parse_date_code=se;var we=new Date(1899,11,31,0,0,0),he=we.getTime(),de=new Date(1900,2,1,0,0,0);function L(r,e){var n=r.getTime();return e?n-=1262304e5:r>=de&&(n+=864e5),(n-(he+(r.getTimezoneOffset()-we.getTimezoneOffset())*6e4))/864e5}function me(r){return r.toString(10)}h._general_int=me;var _e=(function(){var e=/(?:\.0*|(\.\d*[1-9])0+)$/;function n(g){return g.indexOf(".")==-1?g:g.replace(e,"$1")}var d=/(?:\.0*|(\.\d*[1-9])0+)[Ee]/,a=/(E[+-])(\d)$/;function y(g){return g.indexOf("E")==-1?g:g.replace(d,"$1E").replace(a,"$10$2")}function i(g){var E=g<0?12:11,z=n(g.toFixed(12));return z.length<=E||(z=g.toPrecision(10),z.length<=E)?z:g.toExponential(5)}function v(g){var E=n(g.toFixed(11));return E.length>(g<0?12:11)||E==="0"||E==="-0"?g.toPrecision(6):E}function k(g){var E=Math.floor(Math.log(Math.abs(g))*Math.LOG10E),z;return E>=-4&&E<=-1?z=g.toPrecision(10+E):Math.abs(E)<=9?z=i(g):E===10?z=g.toFixed(10).substr(0,12):z=v(g),n(y(z.toUpperCase()))}return k})();h._general_num=_e;function fe(r,e){switch(typeof r){case"string":return r;case"boolean":return r?"TRUE":"FALSE";case"number":return(r|0)===r?r.toString(10):_e(r);case"undefined":return"";case"object":if(r==null)return"";if(r instanceof Date)return Me(14,L(r,e&&e.date1904),e)}throw new Error("unsupported value in General format: "+r)}h._general=fe;function Ce(r,e){e[0]-=581;var n=r.getDay();return r<60&&(n=(n+6)%7),n}var oe="\u0E50\u0E51\u0E52\u0E53\u0E54\u0E55\u0E56\u0E57\u0E58\u0E59".split("");function ve(r,e,n,d){var a="",y=0,i=0,v=n.y,k,g=0;switch(r){case 98:v=n.y+543;case 121:switch(e.length){case 1:case 2:k=v%100,g=2;break;default:k=v%1e4,g=4;break}break;case 109:switch(e.length){case 1:case 2:k=n.m,g=e.length;break;case 3:return j[n.m-1][1];case 5:return j[n.m-1][0];default:return j[n.m-1][2]}break;case 100:switch(e.length){case 1:case 2:k=n.d,g=e.length;break;case 3:return N[n.q][0];default:return N[n.q][1]}break;case 104:switch(e.length){case 1:case 2:k=1+(n.H+11)%12,g=e.length;break;default:throw"bad hour format: "+e}break;case 72:switch(e.length){case 1:case 2:k=n.H,g=e.length;break;default:throw"bad hour format: "+e}break;case 77:switch(e.length){case 1:case 2:k=n.M,g=e.length;break;default:throw"bad minute format: "+e}break;case 115:if(e!="s"&&e!="ss"&&e!=".0"&&e!=".00"&&e!=".000")throw"bad second format: "+e;return n.u===0&&(e=="s"||e=="ss")?w(n.S,e.length):(d>=2?i=d===3?1e3:100:i=d===1?10:1,y=Math.round(i*(n.S+n.u)),y>=60*i&&(y=0),e==="s"?y===0?"0":""+y/i:(a=w(y,2+d),e==="ss"?a.substr(0,2):"."+a.substr(2,e.length-1)));case 90:switch(e){case"[h]":case"[hh]":k=n.D*24+n.H;break;case"[m]":case"[mm]":k=(n.D*24+n.H)*60+n.M;break;case"[s]":case"[ss]":k=((n.D*24+n.H)*60+n.M)*60+Math.round(n.S+n.u);break;default:throw"bad abstime format: "+e}g=e.length===3?1:2;break;case 101:k=v,g=1;break}var E=g>0?w(k,g):"";return E}function Q(r){var e=3;if(r.length<=e)return r;for(var n=r.length%e,d=r.substr(0,n);n!=r.length;n+=e)d+=(d.length>0?",":"")+r.substr(n,e);return d}var B=(function(){var e=/%/g;function n(f,t,s){var M=t.replace(e,""),o=t.length-M.length;return B(f,M,s*Math.pow(10,2*o))+p("%",o)}function d(f,t,s){for(var M=t.length-1;t.charCodeAt(M-1)===44;)--M;return B(f,t.substr(0,M),s/Math.pow(10,3*(t.length-M)))}function a(f,t){var s,M=f.indexOf("E")-f.indexOf(".")-1;if(f.match(/^#+0.0E\+0$/)){if(t==0)return"0.0E+0";if(t<0)return"-"+a(f,-t);var o=f.indexOf(".");o===-1&&(o=f.indexOf("E"));var c=Math.floor(Math.log(t)*Math.LOG10E)%o;if(c<0&&(c+=o),s=(t/Math.pow(10,c)).toPrecision(M+1+(o+c)%o),s.indexOf("e")===-1){var $=Math.floor(Math.log(t)*Math.LOG10E);for(s.indexOf(".")===-1?s=s.charAt(0)+"."+s.substr(1)+"E+"+($-s.length+c):s+="E+"+($-c);s.substr(0,2)==="0.";)s=s.charAt(0)+s.substr(2,o)+"."+s.substr(2+o),s=s.replace(/^0+([1-9])/,"$1").replace(/^0+\./,"0.");s=s.replace(/\+-/,"-")}s=s.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/,function(F,I,P,O){return I+P+O.substr(0,(o+c)%o)+"."+O.substr(c)+"E"})}else s=t.toExponential(M);return f.match(/E\+00$/)&&s.match(/e[+-]\d$/)&&(s=s.substr(0,s.length-1)+"0"+s.charAt(s.length-1)),f.match(/E\-/)&&s.match(/e\+/)&&(s=s.replace(/e\+/,"e")),s.replace("e","E")}var y=/# (\?+)( ?)\/( ?)(\d+)/;function i(f,t,s){var M=parseInt(f[4],10),o=Math.round(t*M),c=Math.floor(o/M),$=o-c*M,F=M;return s+(c===0?"":""+c)+" "+($===0?p(" ",f[1].length+1+f[4].length):D($,f[1].length)+f[2]+"/"+f[3]+w(F,f[4].length))}function v(f,t,s){return s+(t===0?"":""+t)+p(" ",f[1].length+2+f[4].length)}var k=/^#*0*\.([0#]+)/,g=/\).*[0#]/,E=/\(###\) ###\\?-####/;function z(f){for(var t="",s,M=0;M!=f.length;++M)switch(s=f.charCodeAt(M)){case 35:break;case 63:t+=" ";break;case 48:t+="0";break;default:t+=String.fromCharCode(s)}return t}function W(f,t){var s=Math.pow(10,t);return""+Math.round(f*s)/s}function ce(f,t){var s=f-Math.floor(f),M=Math.pow(10,t);return t<(""+Math.round(s*M)).length?0:Math.round(s*M)}function Fe(f,t){return t<(""+Math.round((f-Math.floor(f))*Math.pow(10,t))).length?1:0}function q(f){return f<2147483647&&f>-2147483648?""+(f>=0?f|0:f-1|0):""+Math.floor(f)}function T(f,t,s){if(f.charCodeAt(0)===40&&!t.match(g)){var M=t.replace(/\( */,"").replace(/ \)/,"").replace(/\)/,"");return s>=0?T("n",M,s):"("+T("n",M,-s)+")"}if(t.charCodeAt(t.length-1)===44)return d(f,t,s);if(t.indexOf("%")!==-1)return n(f,t,s);if(t.indexOf("E")!==-1)return a(t,s);if(t.charCodeAt(0)===36)return"$"+T(f,t.substr(t.charAt(1)==" "?2:1),s);var o,c,$,F,I=Math.abs(s),P=s<0?"-":"";if(t.match(/^00+$/))return P+C(I,t.length);if(t.match(/^[#?]+$/))return o=C(s,0),o==="0"&&(o=""),o.length>t.length?o:z(t.substr(0,t.length-o.length))+o;if(c=t.match(y))return i(c,I,P);if(t.match(/^#+0+$/))return P+C(I,t.length-t.indexOf("0"));if(c=t.match(k))return o=W(s,c[1].length).replace(/^([^\.]+)$/,"$1."+z(c[1])).replace(/\.$/,"."+z(c[1])).replace(/\.(\d*)$/,function(J,$e){return"."+$e+p("0",z(c[1]).length-$e.length)}),t.indexOf("0.")!==-1?o:o.replace(/^0\./,".");if(t=t.replace(/^#+([0.])/,"$1"),c=t.match(/^(0*)\.(#*)$/))return P+W(I,c[2].length).replace(/\.(\d*[1-9])0*$/,".$1").replace(/^(-?\d*)$/,"$1.").replace(/^0\./,c[1].length?"0.":".");if(c=t.match(/^#{1,3},##0(\.?)$/))return P+Q(C(I,0));if(c=t.match(/^#,##0\.([#0]*0)$/))return s<0?"-"+T(f,t,-s):Q(""+(Math.floor(s)+Fe(s,c[1].length)))+"."+w(ce(s,c[1].length),c[1].length);if(c=t.match(/^#,#*,#0/))return T(f,t.replace(/^#,#*,/,""),s);if(c=t.match(/^([0#]+)(\\?-([0#]+))+$/))return o=l(T(f,t.replace(/[\\-]/g,""),s)),$=0,l(l(t.replace(/\\/g,"")).replace(/[0#]/g,function(J){return $<o.length?o.charAt($++):J==="0"?"0":""}));if(t.match(E))return o=T(f,"##########",s),"("+o.substr(0,3)+") "+o.substr(3,3)+"-"+o.substr(6);var O="";if(c=t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))return $=Math.min(c[4].length,7),F=ie(I,Math.pow(10,$)-1,!1),o=""+P,O=B("n",c[1],F[1]),O.charAt(O.length-1)==" "&&(O=O.substr(0,O.length-1)+"0"),o+=O+c[2]+"/"+c[3],O=U(F[2],$),O.length<c[4].length&&(O=z(c[4].substr(c[4].length-O.length))+O),o+=O,o;if(c=t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))return $=Math.min(Math.max(c[1].length,c[4].length),7),F=ie(I,Math.pow(10,$)-1,!0),P+(F[0]||(F[1]?"":"0"))+" "+(F[1]?D(F[1],$)+c[2]+"/"+c[3]+U(F[2],$):p(" ",2*$+1+c[2].length+c[3].length));if(c=t.match(/^[#0?]+$/))return o=C(s,0),t.length<=o.length?o:z(t.substr(0,t.length-o.length))+o;if(c=t.match(/^([#0?]+)\.([#0]+)$/)){o=""+s.toFixed(Math.min(c[2].length,10)).replace(/([^0])0+$/,"$1"),$=o.indexOf(".");var ke=t.indexOf(".")-$,Ge=t.length-o.length-ke;return z(t.substr(0,ke)+o+t.substr(t.length-Ge))}if(c=t.match(/^00,000\.([#0]*0)$/))return $=ce(s,c[1].length),s<0?"-"+T(f,t,-s):Q(q(s)).replace(/^\d,\d{3}$/,"0$&").replace(/^\d*$/,function(J){return"00,"+(J.length<3?w(0,3-J.length):"")+J})+"."+w($,c[1].length);switch(t){case"###,##0.00":return T(f,"#,##0.00",s);case"###,###":case"##,###":case"#,###":var Ee=Q(C(I,0));return Ee!=="0"?P+Ee:"";case"###,###.00":return T(f,"###,##0.00",s).replace(/^0\./,".");case"#,###.00":return T(f,"#,##0.00",s).replace(/^0\./,".");default:}throw new Error("unsupported format |"+t+"|")}function be(f,t,s){for(var M=t.length-1;t.charCodeAt(M-1)===44;)--M;return B(f,t.substr(0,M),s/Math.pow(10,3*(t.length-M)))}function Se(f,t,s){var M=t.replace(e,""),o=t.length-M.length;return B(f,M,s*Math.pow(10,2*o))+p("%",o)}function te(f,t){var s,M=f.indexOf("E")-f.indexOf(".")-1;if(f.match(/^#+0.0E\+0$/)){if(t==0)return"0.0E+0";if(t<0)return"-"+te(f,-t);var o=f.indexOf(".");o===-1&&(o=f.indexOf("E"));var c=Math.floor(Math.log(t)*Math.LOG10E)%o;if(c<0&&(c+=o),s=(t/Math.pow(10,c)).toPrecision(M+1+(o+c)%o),!s.match(/[Ee]/)){var $=Math.floor(Math.log(t)*Math.LOG10E);s.indexOf(".")===-1?s=s.charAt(0)+"."+s.substr(1)+"E+"+($-s.length+c):s+="E+"+($-c),s=s.replace(/\+-/,"-")}s=s.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/,function(F,I,P,O){return I+P+O.substr(0,(o+c)%o)+"."+O.substr(c)+"E"})}else s=t.toExponential(M);return f.match(/E\+00$/)&&s.match(/e[+-]\d$/)&&(s=s.substr(0,s.length-1)+"0"+s.charAt(s.length-1)),f.match(/E\-/)&&s.match(/e\+/)&&(s=s.replace(/e\+/,"e")),s.replace("e","E")}function b(f,t,s){if(f.charCodeAt(0)===40&&!t.match(g)){var M=t.replace(/\( */,"").replace(/ \)/,"").replace(/\)/,"");return s>=0?b("n",M,s):"("+b("n",M,-s)+")"}if(t.charCodeAt(t.length-1)===44)return be(f,t,s);if(t.indexOf("%")!==-1)return Se(f,t,s);if(t.indexOf("E")!==-1)return te(t,s);if(t.charCodeAt(0)===36)return"$"+b(f,t.substr(t.charAt(1)==" "?2:1),s);var o,c,$,F,I=Math.abs(s),P=s<0?"-":"";if(t.match(/^00+$/))return P+w(I,t.length);if(t.match(/^[#?]+$/))return o=""+s,s===0&&(o=""),o.length>t.length?o:z(t.substr(0,t.length-o.length))+o;if(c=t.match(y))return v(c,I,P);if(t.match(/^#+0+$/))return P+w(I,t.length-t.indexOf("0"));if(c=t.match(k))return o=(""+s).replace(/^([^\.]+)$/,"$1."+z(c[1])).replace(/\.$/,"."+z(c[1])),o=o.replace(/\.(\d*)$/,function(J,$e){return"."+$e+p("0",z(c[1]).length-$e.length)}),t.indexOf("0.")!==-1?o:o.replace(/^0\./,".");if(t=t.replace(/^#+([0.])/,"$1"),c=t.match(/^(0*)\.(#*)$/))return P+(""+I).replace(/\.(\d*[1-9])0*$/,".$1").replace(/^(-?\d*)$/,"$1.").replace(/^0\./,c[1].length?"0.":".");if(c=t.match(/^#{1,3},##0(\.?)$/))return P+Q(""+I);if(c=t.match(/^#,##0\.([#0]*0)$/))return s<0?"-"+b(f,t,-s):Q(""+s)+"."+p("0",c[1].length);if(c=t.match(/^#,#*,#0/))return b(f,t.replace(/^#,#*,/,""),s);if(c=t.match(/^([0#]+)(\\?-([0#]+))+$/))return o=l(b(f,t.replace(/[\\-]/g,""),s)),$=0,l(l(t.replace(/\\/g,"")).replace(/[0#]/g,function(J){return $<o.length?o.charAt($++):J==="0"?"0":""}));if(t.match(E))return o=b(f,"##########",s),"("+o.substr(0,3)+") "+o.substr(3,3)+"-"+o.substr(6);var O="";if(c=t.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))return $=Math.min(c[4].length,7),F=ie(I,Math.pow(10,$)-1,!1),o=""+P,O=B("n",c[1],F[1]),O.charAt(O.length-1)==" "&&(O=O.substr(0,O.length-1)+"0"),o+=O+c[2]+"/"+c[3],O=U(F[2],$),O.length<c[4].length&&(O=z(c[4].substr(c[4].length-O.length))+O),o+=O,o;if(c=t.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))return $=Math.min(Math.max(c[1].length,c[4].length),7),F=ie(I,Math.pow(10,$)-1,!0),P+(F[0]||(F[1]?"":"0"))+" "+(F[1]?D(F[1],$)+c[2]+"/"+c[3]+U(F[2],$):p(" ",2*$+1+c[2].length+c[3].length));if(c=t.match(/^[#0?]+$/))return o=""+s,t.length<=o.length?o:z(t.substr(0,t.length-o.length))+o;if(c=t.match(/^([#0]+)\.([#0]+)$/)){o=""+s.toFixed(Math.min(c[2].length,10)).replace(/([^0])0+$/,"$1"),$=o.indexOf(".");var ke=t.indexOf(".")-$,Ge=t.length-o.length-ke;return z(t.substr(0,ke)+o+t.substr(t.length-Ge))}if(c=t.match(/^00,000\.([#0]*0)$/))return s<0?"-"+b(f,t,-s):Q(""+s).replace(/^\d,\d{3}$/,"0$&").replace(/^\d*$/,function(J){return"00,"+(J.length<3?w(0,3-J.length):"")+J})+"."+w(0,c[1].length);switch(t){case"###,###":case"##,###":case"#,###":var Ee=Q(""+I);return Ee!=="0"?P+Ee:"";default:if(t.match(/\.[0#?]*$/))return b(f,t.slice(0,t.lastIndexOf(".")),s)+z(t.slice(t.lastIndexOf(".")))}throw new Error("unsupported format |"+t+"|")}return function(t,s,M){return(M|0)===M?b(t,s,M):T(t,s,M)}})();function Te(r){for(var e=[],n=!1,d=0,a=0;d<r.length;++d)switch(r.charCodeAt(d)){case 34:n=!n;break;case 95:case 42:case 92:++d;break;case 59:e[e.length]=r.substr(a,d-a),a=d+1}if(e[e.length]=r.substr(a),n===!0)throw new Error("Format |"+r+"| unterminated string ");return e}h._split=Te;var De=/\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;function ge(r){for(var e=0,n="",d="";e<r.length;)switch(n=r.charAt(e)){case"G":G(r,e)&&(e+=6),e++;break;case'"':for(;r.charCodeAt(++e)!==34&&e<r.length;);++e;break;case"\\":e+=2;break;case"_":e+=2;break;case"@":++e;break;case"B":case"b":if(r.charAt(e+1)==="1"||r.charAt(e+1)==="2")return!0;case"M":case"D":case"Y":case"H":case"S":case"E":case"m":case"d":case"y":case"h":case"s":case"e":case"g":return!0;case"A":case"a":case"\u4E0A":if(r.substr(e,3).toUpperCase()==="A/P"||r.substr(e,5).toUpperCase()==="AM/PM"||r.substr(e,5).toUpperCase()==="\u4E0A\u5348/\u4E0B\u5348")return!0;++e;break;case"[":for(d=n;r.charAt(e++)!=="]"&&e<r.length;)d+=r.charAt(e);if(d.match(De))return!0;break;case".":case"0":case"#":for(;e<r.length&&("0#?.,E+-%".indexOf(n=r.charAt(++e))>-1||n=="\\"&&r.charAt(e+1)=="-"&&"0#".indexOf(r.charAt(e+2))>-1););break;case"?":for(;r.charAt(++e)===n;);break;case"*":++e,(r.charAt(e)==" "||r.charAt(e)=="*")&&++e;break;case"(":case")":++e;break;case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(;e<r.length&&"0123456789".indexOf(r.charAt(++e))>-1;);break;case" ":++e;break;default:++e;break}return!1}h.is_date=ge;function ne(r,e,n,d){for(var a=[],y="",i=0,v="",k="t",g,E,z,W="H";i<r.length;)switch(v=r.charAt(i)){case"G":if(!G(r,i))throw new Error("unrecognized character "+v+" in "+r);a[a.length]={t:"G",v:"General"},i+=7;break;case'"':for(y="";(z=r.charCodeAt(++i))!==34&&i<r.length;)y+=String.fromCharCode(z);a[a.length]={t:"t",v:y},++i;break;case"\\":var ce=r.charAt(++i),Fe=ce==="("||ce===")"?ce:"t";a[a.length]={t:Fe,v:ce},++i;break;case"_":a[a.length]={t:"t",v:" "},i+=2;break;case"@":a[a.length]={t:"T",v:e},++i;break;case"B":case"b":if(r.charAt(i+1)==="1"||r.charAt(i+1)==="2"){if(g==null&&(g=se(e,n,r.charAt(i+1)==="2"),g==null))return"";a[a.length]={t:"X",v:r.substr(i,2)},k=v,i+=2;break}case"M":case"D":case"Y":case"H":case"S":case"E":v=v.toLowerCase();case"m":case"d":case"y":case"h":case"s":case"e":case"g":if(e<0||g==null&&(g=se(e,n),g==null))return"";for(y=v;++i<r.length&&r.charAt(i).toLowerCase()===v;)y+=v;v==="m"&&k.toLowerCase()==="h"&&(v="M"),v==="h"&&(v=W),a[a.length]={t:v,v:y},k=v;break;case"A":case"a":case"\u4E0A":var q={t:v,v};if(g==null&&(g=se(e,n)),r.substr(i,3).toUpperCase()==="A/P"?(g!=null&&(q.v=g.H>=12?"P":"A"),q.t="T",W="h",i+=3):r.substr(i,5).toUpperCase()==="AM/PM"?(g!=null&&(q.v=g.H>=12?"PM":"AM"),q.t="T",i+=5,W="h"):r.substr(i,5).toUpperCase()==="\u4E0A\u5348/\u4E0B\u5348"?(g!=null&&(q.v=g.H>=12?"\u4E0B\u5348":"\u4E0A\u5348"),q.t="T",i+=5,W="h"):(q.t="t",++i),g==null&&q.t==="T")return"";a[a.length]=q,k=v;break;case"[":for(y=v;r.charAt(i++)!=="]"&&i<r.length;)y+=r.charAt(i);if(y.slice(-1)!=="]")throw'unterminated "[" block: |'+y+"|";if(y.match(De)){if(g==null&&(g=se(e,n),g==null))return"";a[a.length]={t:"Z",v:y.toLowerCase()},k=y.charAt(1)}else y.indexOf("$")>-1&&(y=(y.match(/\$([^-\[\]]*)/)||[])[1]||"$",ge(r)||(a[a.length]={t:"t",v:y}));break;case".":if(g!=null){for(y=v;++i<r.length&&(v=r.charAt(i))==="0";)y+=v;a[a.length]={t:"s",v:y};break}case"0":case"#":for(y=v;++i<r.length&&"0#?.,E+-%".indexOf(v=r.charAt(i))>-1;)y+=v;a[a.length]={t:"n",v:y};break;case"?":for(y=v;r.charAt(++i)===v;)y+=v;a[a.length]={t:v,v:y},k=v;break;case"*":++i,(r.charAt(i)==" "||r.charAt(i)=="*")&&++i;break;case"(":case")":a[a.length]={t:d===1?"t":v,v},++i;break;case"1":case"2":case"3":case"4":case"5":case"6":case"7":case"8":case"9":for(y=v;i<r.length&&"0123456789".indexOf(r.charAt(++i))>-1;)y+=r.charAt(i);a[a.length]={t:"D",v:y};break;case" ":a[a.length]={t:v,v},++i;break;case"$":a[a.length]={t:"t",v:"$"},++i;break;default:if(",$-+/():!^&'~{}<>=\u20ACacfijklopqrtuvwxzP".indexOf(v)===-1)throw new Error("unrecognized character "+v+" in "+r);a[a.length]={t:"t",v},++i;break}var T=0,be=0,Se;for(i=a.length-1,k="t";i>=0;--i)switch(a[i].t){case"h":case"H":a[i].t=W,k="h",T<1&&(T=1);break;case"s":(Se=a[i].v.match(/\.0+$/))&&(be=Math.max(be,Se[0].length-1)),T<3&&(T=3);case"d":case"y":case"M":case"e":k=a[i].t;break;case"m":k==="s"&&(a[i].t="M",T<2&&(T=2));break;case"X":break;case"Z":T<1&&a[i].v.match(/[Hh]/)&&(T=1),T<2&&a[i].v.match(/[Mm]/)&&(T=2),T<3&&a[i].v.match(/[Ss]/)&&(T=3)}switch(T){case 0:break;case 1:g.u>=.5&&(g.u=0,++g.S),g.S>=60&&(g.S=0,++g.M),g.M>=60&&(g.M=0,++g.H);break;case 2:g.u>=.5&&(g.u=0,++g.S),g.S>=60&&(g.S=0,++g.M);break}var te="",b;for(i=0;i<a.length;++i)switch(a[i].t){case"t":case"T":case" ":case"D":break;case"X":a[i].v="",a[i].t=";";break;case"d":case"m":case"y":case"h":case"H":case"M":case"s":case"e":case"b":case"Z":a[i].v=ve(a[i].t.charCodeAt(0),a[i].v,g,be),a[i].t="t";break;case"n":case"?":for(b=i+1;a[b]!=null&&((v=a[b].t)==="?"||v==="D"||(v===" "||v==="t")&&a[b+1]!=null&&(a[b+1].t==="?"||a[b+1].t==="t"&&a[b+1].v==="/")||a[i].t==="("&&(v===" "||v==="n"||v===")")||v==="t"&&(a[b].v==="/"||a[b].v===" "&&a[b+1]!=null&&a[b+1].t=="?"));)a[i].v+=a[b].v,a[b]={v:"",t:";"},++b;te+=a[i].v,i=b-1;break;case"G":a[i].t="t",a[i].v=fe(e,n);break}var f="",t,s;if(te.length>0){te.charCodeAt(0)==40?(t=e<0&&te.charCodeAt(0)===45?-e:e,s=B("n",te,t)):(t=e<0&&d>1?-e:e,s=B("n",te,t),t<0&&a[0]&&a[0].t=="t"&&(s=s.substr(1),a[0].v="-"+a[0].v)),b=s.length-1;var M=a.length;for(i=0;i<a.length;++i)if(a[i]!=null&&a[i].t!="t"&&a[i].v.indexOf(".")>-1){M=i;break}var o=a.length;if(M===a.length&&s.indexOf("E")===-1){for(i=a.length-1;i>=0;--i)a[i]==null||"n?".indexOf(a[i].t)===-1||(b>=a[i].v.length-1?(b-=a[i].v.length,a[i].v=s.substr(b+1,a[i].v.length)):b<0?a[i].v="":(a[i].v=s.substr(0,b+1),b=-1),a[i].t="t",o=i);b>=0&&o<a.length&&(a[o].v=s.substr(0,b+1)+a[o].v)}else if(M!==a.length&&s.indexOf("E")===-1){for(b=s.indexOf(".")-1,i=M;i>=0;--i)if(!(a[i]==null||"n?".indexOf(a[i].t)===-1)){for(E=a[i].v.indexOf(".")>-1&&i===M?a[i].v.indexOf(".")-1:a[i].v.length-1,f=a[i].v.substr(E+1);E>=0;--E)b>=0&&(a[i].v.charAt(E)==="0"||a[i].v.charAt(E)==="#")&&(f=s.charAt(b--)+f);a[i].v=f,a[i].t="t",o=i}for(b>=0&&o<a.length&&(a[o].v=s.substr(0,b+1)+a[o].v),b=s.indexOf(".")+1,i=M;i<a.length;++i)if(!(a[i]==null||"n?(".indexOf(a[i].t)===-1&&i!==M)){for(E=a[i].v.indexOf(".")>-1&&i===M?a[i].v.indexOf(".")+1:0,f=a[i].v.substr(0,E);E<a[i].v.length;++E)b<s.length&&(f+=s.charAt(b++));a[i].v=f,a[i].t="t",o=i}}}for(i=0;i<a.length;++i)a[i]!=null&&"n?".indexOf(a[i].t)>-1&&(t=d>1&&e<0&&i>0&&a[i-1].v==="-"?-e:e,a[i].v=B(a[i].t,a[i].v,t),a[i].t="t");var c="";for(i=0;i!==a.length;++i)a[i]!=null&&(c+=a[i].v);return c}h._eval=ne;var xe=/\[[=<>]/,ue=/\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;function pe(r,e){if(e==null)return!1;var n=parseFloat(e[2]);switch(e[1]){case"=":if(r==n)return!0;break;case">":if(r>n)return!0;break;case"<":if(r<n)return!0;break;case"<>":if(r!=n)return!0;break;case">=":if(r>=n)return!0;break;case"<=":if(r<=n)return!0;break}return!1}function ye(r,e){var n=Te(r),d=n.length,a=n[d-1].indexOf("@");if(d<4&&a>-1&&--d,n.length>4)throw new Error("cannot find right format for |"+n.join("|")+"|");if(typeof e!="number")return[4,n.length===4||a>-1?n[n.length-1]:"@"];switch(n.length){case 1:n=a>-1?["General","General","General",n[0]]:[n[0],n[0],n[0],"@"];break;case 2:n=a>-1?[n[0],n[0],n[0],n[1]]:[n[0],n[1],n[0],"@"];break;case 3:n=a>-1?[n[0],n[1],n[0],n[2]]:[n[0],n[1],n[2],"@"];break;case 4:break}var y=e>0?n[0]:e<0?n[1]:n[2];if(n[0].indexOf("[")===-1&&n[1].indexOf("[")===-1)return[d,y];if(n[0].match(xe)!=null||n[1].match(xe)!=null){var i=n[0].match(ue),v=n[1].match(ue);return pe(e,i)?[d,n[0]]:pe(e,v)?[d,n[1]]:[d,n[i!=null&&v!=null?2:1]]}return[d,y]}function Me(r,e,n){n==null&&(n={});var d="";switch(typeof r){case"string":r=="m/d/yy"&&n.dateNF?d=n.dateNF:d=r;break;case"number":r==14&&n.dateNF?d=n.dateNF:d=(n.table!=null?n.table:R)[r],d==null&&(d=n.table&&n.table[S[r]]||R[S[r]]),d==null&&(d=Z[r]||"General");break}if(G(d,0))return fe(e,n);e instanceof Date&&(e=L(e,n.date1904));var a=ye(d,e);if(G(a[1]))return fe(e,n);if(e===!0)e="TRUE";else if(e===!1)e="FALSE";else if(e===""||e==null)return"";return ne(a[1],e,n,a[0])}function Ae(r,e){if(typeof e!="number"){e=+e||-1;for(var n=0;n<392;++n){if(R[n]==null){e<0&&(e=n);continue}if(R[n]==r){e=n;break}}e<0&&(e=391)}return R[e]=r,e}h.load=Ae,h._table=R,h.get_table=function(){return R},h.load_table=function(e){for(var n=0;n!=392;++n)e[n]!==void 0&&Ae(e[n],n)},h.init_table=ee,h.format=Me};mr(er);typeof Ne<"u"&&typeof DO_NOT_EXPORT_SSF>"u"&&(Ne.exports=er)});var Cr={};or(Cr,{format:()=>_r,unzipSync:()=>Ke});var Y=Uint8Array,le=Uint16Array,Je=Uint32Array,Ye=new Y([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),je=new Y([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),fr=new Y([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Xe=function(u,h){for(var l=new le(31),p=0;p<31;++p)l[p]=h+=1<<u[p-1];for(var w=new Je(l[30]),p=1;p<30;++p)for(var D=l[p];D<l[p+1];++D)w[D]=D-l[p]<<5|p;return[l,w]},Qe=Xe(Ye,2),We=Qe[0],vr=Qe[1];We[28]=258,vr[258]=28;var qe=Xe(je,0),gr=qe[0],Dr=qe[1],Be=new le(32768);for(_=0;_<32768;++_)ae=(_&43690)>>>1|(_&21845)<<1,ae=(ae&52428)>>>2|(ae&13107)<<2,ae=(ae&61680)>>>4|(ae&3855)<<4,Be[_]=((ae&65280)>>>8|(ae&255)<<8)>>>1;var ae,_,ze=(function(u,h,l){for(var p=u.length,w=0,D=new le(h);w<p;++w)u[w]&&++D[u[w]-1];var U=new le(h);for(w=0;w<h;++w)U[w]=U[w-1]+D[w-1]<<1;var H;if(l){H=new le(1<<h);var A=15-h;for(w=0;w<p;++w)if(u[w])for(var m=w<<4|u[w],C=h-u[w],G=U[u[w]-1]++<<C,N=G|(1<<C)-1;G<=N;++G)H[Be[G]>>>A]=m}else for(H=new le(p),w=0;w<p;++w)u[w]&&(H[w]=Be[U[u[w]-1]++]>>>15-u[w]);return H}),Oe=new Y(288);for(_=0;_<144;++_)Oe[_]=8;var _;for(_=144;_<256;++_)Oe[_]=9;var _;for(_=256;_<280;++_)Oe[_]=7;var _;for(_=280;_<288;++_)Oe[_]=8;var _,Ve=new Y(32);for(_=0;_<32;++_)Ve[_]=5;var _;var pr=ze(Oe,9,1);var wr=ze(Ve,5,1),Ie=function(u){for(var h=u[0],l=1;l<u.length;++l)u[l]>h&&(h=u[l]);return h},V=function(u,h,l){var p=h/8|0;return(u[p]|u[p+1]<<8)>>(h&7)&l},Pe=function(u,h){var l=h/8|0;return(u[l]|u[l+1]<<8|u[l+2]<<16)>>(h&7)},dr=function(u){return(u+7)/8|0},Le=function(u,h,l){(h==null||h<0)&&(h=0),(l==null||l>u.length)&&(l=u.length);var p=new(u.BYTES_PER_ELEMENT==2?le:u.BYTES_PER_ELEMENT==4?Je:Y)(l-h);return p.set(u.subarray(h,l)),p};var xr=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],X=function(u,h,l){var p=new Error(h||xr[u]);if(p.code=u,Error.captureStackTrace&&Error.captureStackTrace(p,X),!l)throw p;return p},yr=function(u,h,l){var p=u.length;if(!p||l&&l.f&&!l.l)return h||new Y(0);var w=!h||l,D=!l||l.i;l||(l={}),h||(h=new Y(p*3));var U=function(Ae){var r=h.length;if(Ae>r){var e=new Y(Math.max(r*2,Ae));e.set(h),h=e}},H=l.f||0,A=l.p||0,m=l.b||0,C=l.l,G=l.d,N=l.m,j=l.n,ee=p*8;do{if(!C){H=V(u,A,1);var R=V(u,A+1,3);if(A+=3,R)if(R==1)C=pr,G=wr,N=9,j=5;else if(R==2){var ie=V(u,A,31)+257,se=V(u,A+10,15)+4,we=ie+V(u,A+5,31)+1;A+=14;for(var he=new Y(we),de=new Y(19),L=0;L<se;++L)de[fr[L]]=V(u,A+L*3,7);A+=se*3;for(var me=Ie(de),_e=(1<<me)-1,fe=ze(de,me,1),L=0;L<we;){var Ce=fe[V(u,A,_e)];A+=Ce&15;var S=Ce>>>4;if(S<16)he[L++]=S;else{var oe=0,ve=0;for(S==16?(ve=3+V(u,A,3),A+=2,oe=he[L-1]):S==17?(ve=3+V(u,A,7),A+=3):S==18&&(ve=11+V(u,A,127),A+=7);ve--;)he[L++]=oe}}var Q=he.subarray(0,ie),B=he.subarray(ie);N=Ie(Q),j=Ie(B),C=ze(Q,N,1),G=ze(B,j,1)}else X(1);else{var S=dr(A)+4,x=u[S-4]|u[S-3]<<8,Z=S+x;if(Z>p){D&&X(0);break}w&&U(m+x),h.set(u.subarray(S,Z),m),l.b=m+=x,l.p=A=Z*8,l.f=H;continue}if(A>ee){D&&X(0);break}}w&&U(m+131072);for(var Te=(1<<N)-1,De=(1<<j)-1,ge=A;;ge=A){var oe=C[Pe(u,A)&Te],ne=oe>>>4;if(A+=oe&15,A>ee){D&&X(0);break}if(oe||X(2),ne<256)h[m++]=ne;else if(ne==256){ge=A,C=null;break}else{var xe=ne-254;if(ne>264){var L=ne-257,ue=Ye[L];xe=V(u,A,(1<<ue)-1)+We[L],A+=ue}var pe=G[Pe(u,A)&De],ye=pe>>>4;pe||X(3),A+=pe&15;var B=gr[ye];if(ye>3){var ue=je[ye];B+=Pe(u,A)&(1<<ue)-1,A+=ue}if(A>ee){D&&X(0);break}w&&U(m+131072);for(var Me=m+xe;m<Me;m+=4)h[m]=h[m-B],h[m+1]=h[m+1-B],h[m+2]=h[m+2-B],h[m+3]=h[m+3-B];m=Me}}l.l=C,l.p=ge,l.b=m,l.f=H,C&&(H=1,l.m=N,l.d=G,l.n=j)}while(!H);return m==h.length?h:Le(h,0,m)};var Mr=new Y(0);var re=function(u,h){return u[h]|u[h+1]<<8},K=function(u,h){return(u[h]|u[h+1]<<8|u[h+2]<<16|u[h+3]<<24)>>>0},He=function(u,h){return K(u,h)+K(u,h+4)*4294967296};function Ar(u,h){return yr(u,h)}var Ze=typeof TextDecoder<"u"&&new TextDecoder,br=0;try{Ze.decode(Mr,{stream:!0}),br=1}catch{}var kr=function(u){for(var h="",l=0;;){var p=u[l++],w=(p>127)+(p>223)+(p>239);if(l+w>u.length)return[h,Le(u,l-1)];w?w==3?(p=((p&15)<<18|(u[l++]&63)<<12|(u[l++]&63)<<6|u[l++]&63)-65536,h+=String.fromCharCode(55296|p>>10,56320|p&1023)):w&1?h+=String.fromCharCode((p&31)<<6|u[l++]&63):h+=String.fromCharCode((p&15)<<12|(u[l++]&63)<<6|u[l++]&63):h+=String.fromCharCode(p)}};function Er(u,h){if(h){for(var l="",p=0;p<u.length;p+=16384)l+=String.fromCharCode.apply(null,u.subarray(p,p+16384));return l}else{if(Ze)return Ze.decode(u);var w=kr(u),D=w[0],U=w[1];return U.length&&X(8),D}}var $r=function(u,h){return h+30+re(u,h+26)+re(u,h+28)},zr=function(u,h,l){var p=re(u,h+28),w=re(u,h+30),D=Er(u.subarray(h+46,h+46+p),!(re(u,h+8)&2048)),U=h+46+p,H=K(u,h+20),A=l&&H==4294967295?Or(u,U,w):[H,K(u,h+24),K(u,h+42)],m=A[0],C=A[1],G=A[2];return[re(u,h+10),m,C,D,U+w+re(u,h+32),G]},Or=function(u,h,l){for(var p=h+l;re(u,h)!=1;h+=4+re(u,h+2))h+4>p&&X(13);return[He(u,h+12),He(u,h+4),He(u,h+20)]};function Ke(u,h){for(var l={},p=u.length-22;K(u,p)!=101010256;--p)(!p||u.length-p>65558)&&X(13);var w=re(u,p+8);if(!w)return{};var D=K(u,p+16),U=D==4294967295||w==65535;if(U){var H=K(u,p-12);U=K(u,H)==101075792,U&&(w=K(u,H+32),D=K(u,H+48))}for(var A=h&&h.filter,m=0;m<w;++m){var C=zr(u,D,U),G=C[0],N=C[1],j=C[2],ee=C[3],R=C[4],S=C[5],x=$r(u,S);D=R,(!A||A({name:ee,size:N,originalSize:j,compression:G}))&&(G?G==8?l[ee]=Ar(u.subarray(x,x+N),new Y(j)):X(14,"unknown compression type "+G):l[ee]=Le(u,x,x+N))}return l}var nr=cr(rr()),_r=nr.default.format;return lr(Cr);})();

/*MIT License

Copyright (c) 2020 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/
!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(f):(typeof self!='undefined'?self:this).fflate=f()}(function(){var _e={};"use strict";var t=(typeof module!='undefined'&&typeof exports=='object'?function(_f){"use strict";var e,t=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{e=require("worker_threads").Worker}catch(e){}exports.default=e?function(r,n,o,a,s){var u=!1,i=new e(r+t,{eval:!0}).on("error",function(e){return s(e,null)}).on("message",function(e){return s(null,e)}).on("exit",function(e){e&&!u&&s(Error("exited with code "+e),null)});return i.postMessage(o,a),i.terminate=function(){return u=!0,e.prototype.terminate.call(i)},i}:function(e,t,r,n,o){setImmediate(function(){return o(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var a=function(){};return{terminate:a,postMessage:a}};return _f}:function(_f){"use strict";var e={};_f.default=function(r,t,s,a,n){var o=new Worker(e[t]||(e[t]=URL.createObjectURL(new Blob([r+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return o.onmessage=function(e){var r=e.data,t=r.$e$;if(t){var s=Error(t[0]);s.code=t[1],s.stack=t[2],n(s,null)}else n(null,r)},o.postMessage(s,a),o};return _f})({}),n=Uint8Array,r=Uint16Array,e=Uint32Array,i=new n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),o=new n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),a=new n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),s=function(t,n){for(var i=new r(31),o=0;o<31;++o)i[o]=n+=1<<t[o-1];var a=new e(i[30]);for(o=1;o<30;++o)for(var s=i[o];s<i[o+1];++s)a[s]=s-i[o]<<5|o;return[i,a]},u=s(i,2),f=u[0],h=u[1];f[28]=258,h[258]=28;for(var c=s(o,0),l=c[0],p=c[1],v=new r(32768),d=0;d<32768;++d){var g=(43690&d)>>>1|(21845&d)<<1;v[d]=((65280&(g=(61680&(g=(52428&g)>>>2|(13107&g)<<2))>>>4|(3855&g)<<4))>>>8|(255&g)<<8)>>>1}var y=function(t,n,e){for(var i=t.length,o=0,a=new r(n);o<i;++o)t[o]&&++a[t[o]-1];var s,u=new r(n);for(o=0;o<n;++o)u[o]=u[o-1]+a[o-1]<<1;if(e){s=new r(1<<n);var f=15-n;for(o=0;o<i;++o)if(t[o])for(var h=o<<4|t[o],c=n-t[o],l=u[t[o]-1]++<<c,p=l|(1<<c)-1;l<=p;++l)s[v[l]>>>f]=h}else for(s=new r(i),o=0;o<i;++o)t[o]&&(s[o]=v[u[t[o]-1]++]>>>15-t[o]);return s},m=new n(288);for(d=0;d<144;++d)m[d]=8;for(d=144;d<256;++d)m[d]=9;for(d=256;d<280;++d)m[d]=7;for(d=280;d<288;++d)m[d]=8;var w=new n(32);for(d=0;d<32;++d)w[d]=5;var x=y(m,9,0),b=y(m,9,1),z=y(w,5,0),k=y(w,5,1),M=function(t){for(var n=t[0],r=1;r<t.length;++r)t[r]>n&&(n=t[r]);return n},S=function(t,n,r){var e=n/8|0;return(t[e]|t[e+1]<<8)>>(7&n)&r},T=function(t,n){var r=n/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(7&n)},A=function(t){return(t+7)/8|0},E=function(t,i,o){(null==i||i<0)&&(i=0),(null==o||o>t.length)&&(o=t.length);var a=new(2==t.BYTES_PER_ELEMENT?r:4==t.BYTES_PER_ELEMENT?e:n)(o-i);return a.set(t.subarray(i,o)),a};_e.FlateErrorCode={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,ExtraFieldTooLong:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14};var D=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],C=function(t,n,r){var e=Error(n||D[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,C),!r)throw e;return e},U=function(t,r,e){var s=t.length;if(!s||e&&e.f&&!e.l)return r||new n(0);var u=!r||e,h=!e||e.i;e||(e={}),r||(r=new n(3*s));var c=function(t){var e=r.length;if(t>e){var i=new n(Math.max(2*e,t));i.set(r),r=i}},p=e.f||0,v=e.p||0,d=e.b||0,g=e.l,m=e.d,w=e.m,x=e.n,z=8*s;do{if(!g){p=S(t,v,1);var D=S(t,v+1,3);if(v+=3,!D){var U=t[(B=A(v)+4)-4]|t[B-3]<<8,I=B+U;if(I>s){h&&C(0);break}u&&c(d+U),r.set(t.subarray(B,I),d),e.b=d+=U,e.p=v=8*I,e.f=p;continue}if(1==D)g=b,m=k,w=9,x=5;else if(2==D){var F=S(t,v,31)+257,Z=S(t,v+10,15)+4,O=F+S(t,v+5,31)+1;v+=14;for(var G=new n(O),L=new n(19),N=0;N<Z;++N)L[a[N]]=S(t,v+3*N,7);v+=3*Z;var P=M(L),_=(1<<P)-1,q=y(L,P,1);for(N=0;N<O;){var B,H=q[S(t,v,_)];if(v+=15&H,(B=H>>>4)<16)G[N++]=B;else{var Y=0,j=0;for(16==B?(j=3+S(t,v,3),v+=2,Y=G[N-1]):17==B?(j=3+S(t,v,7),v+=3):18==B&&(j=11+S(t,v,127),v+=7);j--;)G[N++]=Y}}var R=G.subarray(0,F),J=G.subarray(F);w=M(R),x=M(J),g=y(R,w,1),m=y(J,x,1)}else C(1);if(v>z){h&&C(0);break}}u&&c(d+131072);for(var K=(1<<w)-1,Q=(1<<x)-1,V=v;;V=v){var W=(Y=g[T(t,v)&K])>>>4;if((v+=15&Y)>z){h&&C(0);break}if(Y||C(2),W<256)r[d++]=W;else{if(256==W){V=v,g=null;break}var X=W-254;W>264&&(X=S(t,v,(1<<(nt=i[N=W-257]))-1)+f[N],v+=nt);var $=m[T(t,v)&Q],tt=$>>>4;if($||C(3),v+=15&$,J=l[tt],tt>3){var nt=o[tt];J+=T(t,v)&(1<<nt)-1,v+=nt}if(v>z){h&&C(0);break}u&&c(d+131072);for(var rt=d+X;d<rt;d+=4)r[d]=r[d-J],r[d+1]=r[d+1-J],r[d+2]=r[d+2-J],r[d+3]=r[d+3-J];d=rt}}e.l=g,e.p=V,e.b=d,e.f=p,g&&(p=1,e.m=w,e.d=m,e.n=x)}while(!p);return d==r.length?r:E(r,0,d)},I=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>>8},F=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>>8,t[e+2]|=r>>>16},Z=function(t,e){for(var i=[],o=0;o<t.length;++o)t[o]&&i.push({s:o,f:t[o]});var a=i.length,s=i.slice();if(!a)return[q,0];if(1==a){var u=new n(i[0].s+1);return u[i[0].s]=1,[u,1]}i.sort(function(t,n){return t.f-n.f}),i.push({s:-1,f:25001});var f=i[0],h=i[1],c=0,l=1,p=2;for(i[0]={s:-1,f:f.f+h.f,l:f,r:h};l!=a-1;)f=i[i[c].f<i[p].f?c++:p++],h=i[c!=l&&i[c].f<i[p].f?c++:p++],i[l++]={s:-1,f:f.f+h.f,l:f,r:h};var v=s[0].s;for(o=1;o<a;++o)s[o].s>v&&(v=s[o].s);var d=new r(v+1),g=O(i[l-1],d,0);if(g>e){o=0;var y=0,m=g-e,w=1<<m;for(s.sort(function(t,n){return d[n.s]-d[t.s]||t.f-n.f});o<a;++o){var x=s[o].s;if(!(d[x]>e))break;y+=w-(1<<g-d[x]),d[x]=e}for(y>>>=m;y>0;){var b=s[o].s;d[b]<e?y-=1<<e-d[b]++-1:++o}for(;o>=0&&y;--o){var z=s[o].s;d[z]==e&&(--d[z],++y)}g=e}return[new n(d),g]},O=function(t,n,r){return-1==t.s?Math.max(O(t.l,n,r+1),O(t.r,n,r+1)):n[t.s]=r},G=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,o=t[0],a=1,s=function(t){e[i++]=t},u=1;u<=n;++u)if(t[u]==o&&u!=n)++a;else{if(!o&&a>2){for(;a>138;a-=138)s(32754);a>2&&(s(a>10?a-11<<5|28690:a-3<<5|12305),a=0)}else if(a>3){for(s(o),--a;a>6;a-=6)s(8304);a>2&&(s(a-3<<5|8208),a=0)}for(;a--;)s(o);a=1,o=t[u]}return[e.subarray(0,i),n]},L=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},N=function(t,n,r){var e=r.length,i=A(n+2);t[i]=255&e,t[i+1]=e>>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var o=0;o<e;++o)t[i+o+4]=r[o];return 8*(i+4+e)},P=function(t,n,e,s,u,f,h,c,l,p,v){I(n,v++,e),++u[256];for(var d=Z(u,15),g=d[0],b=d[1],k=Z(f,15),M=k[0],S=k[1],T=G(g),A=T[0],E=T[1],D=G(M),C=D[0],U=D[1],O=new r(19),P=0;P<A.length;++P)O[31&A[P]]++;for(P=0;P<C.length;++P)O[31&C[P]]++;for(var _=Z(O,7),q=_[0],B=_[1],H=19;H>4&&!q[a[H-1]];--H);var Y,j,R,J,K=p+5<<3,Q=L(u,m)+L(f,w)+h,V=L(u,g)+L(f,M)+h+14+3*H+L(O,q)+(2*O[16]+3*O[17]+7*O[18]);if(K<=Q&&K<=V)return N(n,v,t.subarray(l,l+p));if(I(n,v,1+(V<Q)),v+=2,V<Q){Y=y(g,b,0),j=g,R=y(M,S,0),J=M;var W=y(q,B,0);for(I(n,v,E-257),I(n,v+5,U-1),I(n,v+10,H-4),v+=14,P=0;P<H;++P)I(n,v+3*P,q[a[P]]);v+=3*H;for(var X=[A,C],$=0;$<2;++$){var tt=X[$];for(P=0;P<tt.length;++P)I(n,v,W[nt=31&tt[P]]),v+=q[nt],nt>15&&(I(n,v,tt[P]>>>5&127),v+=tt[P]>>>12)}}else Y=x,j=m,R=z,J=w;for(P=0;P<c;++P)if(s[P]>255){var nt;F(n,v,Y[257+(nt=s[P]>>>18&31)]),v+=j[nt+257],nt>7&&(I(n,v,s[P]>>>23&31),v+=i[nt]);var rt=31&s[P];F(n,v,R[rt]),v+=J[rt],rt>3&&(F(n,v,s[P]>>>5&8191),v+=o[rt])}else F(n,v,Y[s[P]]),v+=j[s[P]];return F(n,v,Y[256]),v+j[256]},_=new e([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),q=new n(0),B=function(t,a,s,u,f,c){var l=t.length,v=new n(u+l+5*(1+Math.ceil(l/7e3))+f),d=v.subarray(u,v.length-f),g=0;if(!a||l<8)for(var y=0;y<=l;y+=65535){var m=y+65535;m>=l&&(d[g>>3]=c),g=N(d,g+1,t.subarray(y,m))}else{for(var w=_[a-1],x=w>>>13,b=8191&w,z=(1<<s)-1,k=new r(32768),M=new r(z+1),S=Math.ceil(s/3),T=2*S,D=function(n){return(t[n]^t[n+1]<<S^t[n+2]<<T)&z},C=new e(25e3),U=new r(288),I=new r(32),F=0,Z=0,O=(y=0,0),G=0,L=0;y<l;++y){var B=D(y),H=32767&y,Y=M[B];if(k[H]=Y,M[B]=H,G<=y){var j=l-y;if((F>7e3||O>24576)&&j>423){g=P(t,d,0,C,U,I,Z,O,L,y-L,g),O=F=Z=0,L=y;for(var R=0;R<286;++R)U[R]=0;for(R=0;R<30;++R)I[R]=0}var J=2,K=0,Q=b,V=H-Y&32767;if(j>2&&B==D(y-V))for(var W=Math.min(x,j)-1,X=Math.min(32767,y),$=Math.min(258,j);V<=X&&--Q&&H!=Y;){if(t[y+J]==t[y+J-V]){for(var tt=0;tt<$&&t[y+tt]==t[y+tt-V];++tt);if(tt>J){if(J=tt,K=V,tt>W)break;var nt=Math.min(V,tt-2),rt=0;for(R=0;R<nt;++R){var et=y-V+R+32768&32767,it=et-k[et]+32768&32767;it>rt&&(rt=it,Y=et)}}}V+=(H=Y)-(Y=k[H])+32768&32767}if(K){C[O++]=268435456|h[J]<<18|p[K];var ot=31&h[J],at=31&p[K];Z+=i[ot]+o[at],++U[257+ot],++I[at],G=y+J,++F}else C[O++]=t[y],++U[t[y]]}}g=P(t,d,c,C,U,I,Z,O,L,y-L,g),!c&&7&g&&(g=N(d,g+1,q))}return E(v,0,u+A(g)+f)},H=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),Y=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=H[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}},j=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,o=0|r.length,a=0;a!=o;){for(var s=Math.min(a+2655,o);a<s;++a)i+=e+=r[a];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|t>>>8<<16|(255&(n%=65521))<<8|n>>>8}}},R=function(t,n,r,e,i){return B(t,null==n.level?6:n.level,null==n.mem?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(t.length)))):12+n.mem,r,e,!i)},J=function(t,n){var r={};for(var e in t)r[e]=t[e];for(var e in n)r[e]=n[e];return r},K=function(t,n,r){for(var e=t(),i=""+t,o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),a=0;a<e.length;++a){var s=e[a],u=o[a];if("function"==typeof s){n+=";"+u+"=";var f=""+s;if(s.prototype)if(-1!=f.indexOf("[native code]")){var h=f.indexOf(" ",8)+1;n+=f.slice(h,f.indexOf("(",h))}else for(var c in n+=f,s.prototype)n+=";"+u+".prototype."+c+"="+s.prototype[c];else n+=f}else r[u]=s}return[n,r]},Q=[],V=function(t){var n=[];for(var r in t)t[r].buffer&&n.push((t[r]=new t[r].constructor(t[r])).buffer);return n},W=function(n,r,e,i){var o;if(!Q[e]){for(var a="",s={},u=n.length-1,f=0;f<u;++f)a=(o=K(n[f],a,s))[0],s=o[1];Q[e]=K(n[u],a,s)}var h=J({},Q[e][1]);return(0,t.default)(Q[e][0]+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage="+r+"}",e,h,V(h),i)},X=function(){return[n,r,e,i,o,a,f,l,b,k,v,D,y,M,S,T,A,E,C,U,At,it,ot]},$=function(){return[n,r,e,i,o,a,h,p,x,m,z,w,v,_,q,y,I,F,Z,O,G,L,N,P,A,E,B,R,kt,it]},tt=function(){return[pt,gt,lt,Y,H]},nt=function(){return[vt,dt]},rt=function(){return[yt,lt,j]},et=function(){return[mt]},it=function(t){return postMessage(t,[t.buffer])},ot=function(t){return t&&t.size&&new n(t.size)},at=function(t,n,r,e,i,o){var a=W(r,e,i,function(t,n){a.terminate(),o(t,n)});return a.postMessage([t,n],n.consume?[t.buffer]:[]),function(){a.terminate()}},st=function(t){return t.ondata=function(t,n){return postMessage([t,n],[t.buffer])},function(n){return t.push(n.data[0],n.data[1])}},ut=function(t,n,r,e,i){var o,a=W(t,e,i,function(t,r){t?(a.terminate(),n.ondata.call(n,t)):(r[1]&&a.terminate(),n.ondata.call(n,t,r[0],r[1]))});a.postMessage(r),n.push=function(t,r){n.ondata||C(5),o&&n.ondata(C(4,0,1),null,!!r),a.postMessage([t,o=r],[t.buffer])},n.terminate=function(){a.terminate()}},ft=function(t,n){return t[n]|t[n+1]<<8},ht=function(t,n){return(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0},ct=function(t,n){return ht(t,n)+4294967296*ht(t,n+4)},lt=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},pt=function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&lt(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}},vt=function(t){31==t[0]&&139==t[1]&&8==t[2]||C(6,"invalid gzip data");var n=t[3],r=10;4&n&&(r+=t[10]|2+(t[11]<<8));for(var e=(n>>3&1)+(n>>4&1);e>0;e-=!t[r++]);return r+(2&n)},dt=function(t){var n=t.length;return(t[n-4]|t[n-3]<<8|t[n-2]<<16|t[n-1]<<24)>>>0},gt=function(t){return 10+(t.filename&&t.filename.length+1||0)},yt=function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;t[0]=120,t[1]=e<<6|(e?32-2*e:1)},mt=function(t){(8!=(15&t[0])||t[0]>>>4>7||(t[0]<<8|t[1])%31)&&C(6,"invalid zlib data"),32&t[1]&&C(6,"invalid zlib data: preset dictionaries not supported")};function wt(t,n){return n||"function"!=typeof t||(n=t,t={}),this.ondata=n,t}var xt=function(){function t(t,n){n||"function"!=typeof t||(n=t,t={}),this.ondata=n,this.o=t||{}}return t.prototype.p=function(t,n){this.ondata(R(t,this.o,0,0,!n),n)},t.prototype.push=function(t,n){this.ondata||C(5),this.d&&C(4),this.d=n,this.p(t,n||!1)},t}();_e.Deflate=xt;var bt=function(){return function(t,n){ut([$,function(){return[st,xt]}],this,wt.call(this,t,n),function(t){var n=new xt(t.data);onmessage=st(n)},6)}}();function zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&C(7),at(t,n,[$],function(t){return it(kt(t.data[0],t.data[1]))},0,r)}function kt(t,n){return R(t,n||{},0,0)}_e.AsyncDeflate=bt,_e.deflate=zt,_e.deflateSync=kt;var Mt=function(){function t(t){this.s={},this.p=new n(0),this.ondata=t}return t.prototype.e=function(t){this.ondata||C(5),this.d&&C(4);var r=this.p.length,e=new n(r+t.length);e.set(this.p),e.set(t,r),this.p=e},t.prototype.c=function(t){this.d=this.s.i=t||!1;var n=this.s.b,r=U(this.p,this.o,this.s);this.ondata(E(r,n,this.s.b),this.d),this.o=E(r,this.s.b-32768),this.s.b=this.o.length,this.p=E(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(t,n){this.e(t),this.c(n)},t}();_e.Inflate=Mt;var St=function(){return function(t){this.ondata=t,ut([X,function(){return[st,Mt]}],this,0,function(){var t=new Mt;onmessage=st(t)},7)}}();function Tt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&C(7),at(t,n,[X],function(t){return it(At(t.data[0],ot(t.data[1])))},1,r)}function At(t,n){return U(t,n)}_e.AsyncInflate=St,_e.inflate=Tt,_e.inflateSync=At;var Et=function(){function t(t,n){this.c=Y(),this.l=0,this.v=1,xt.call(this,t,n)}return t.prototype.push=function(t,n){xt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){this.c.p(t),this.l+=t.length;var r=R(t,this.o,this.v&&gt(this.o),n&&8,!n);this.v&&(pt(r,this.o),this.v=0),n&&(lt(r,r.length-8,this.c.d()),lt(r,r.length-4,this.l)),this.ondata(r,n)},t}();_e.Gzip=Et,_e.Compress=Et;var Dt=function(){return function(t,n){ut([$,tt,function(){return[st,xt,Et]}],this,wt.call(this,t,n),function(t){var n=new Et(t.data);onmessage=st(n)},8)}}();function Ct(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&C(7),at(t,n,[$,tt,function(){return[Ut]}],function(t){return it(Ut(t.data[0],t.data[1]))},2,r)}function Ut(t,n){n||(n={});var r=Y(),e=t.length;r.p(t);var i=R(t,n,gt(n),8),o=i.length;return pt(i,n),lt(i,o-8,r.d()),lt(i,o-4,e),i}_e.AsyncGzip=Dt,_e.AsyncCompress=Dt,_e.gzip=Ct,_e.compress=Ct,_e.gzipSync=Ut,_e.compressSync=Ut;var It=function(){function t(t){this.v=1,Mt.call(this,t)}return t.prototype.push=function(t,n){if(Mt.prototype.e.call(this,t),this.v){var r=this.p.length>3?vt(this.p):4;if(r>=this.p.length&&!n)return;this.p=this.p.subarray(r),this.v=0}n&&(this.p.length<8&&C(6,"invalid gzip data"),this.p=this.p.subarray(0,-8)),Mt.prototype.c.call(this,n)},t}();_e.Gunzip=It;var Ft=function(){return function(t){this.ondata=t,ut([X,nt,function(){return[st,Mt,It]}],this,0,function(){var t=new It;onmessage=st(t)},9)}}();function Zt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&C(7),at(t,n,[X,nt,function(){return[Ot]}],function(t){return it(Ot(t.data[0]))},3,r)}function Ot(t,r){return U(t.subarray(vt(t),-8),r||new n(dt(t)))}_e.AsyncGunzip=Ft,_e.gunzip=Zt,_e.gunzipSync=Ot;var Gt=function(){function t(t,n){this.c=j(),this.v=1,xt.call(this,t,n)}return t.prototype.push=function(t,n){xt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){this.c.p(t);var r=R(t,this.o,this.v&&2,n&&4,!n);this.v&&(yt(r,this.o),this.v=0),n&&lt(r,r.length-4,this.c.d()),this.ondata(r,n)},t}();_e.Zlib=Gt;var Lt=function(){return function(t,n){ut([$,rt,function(){return[st,xt,Gt]}],this,wt.call(this,t,n),function(t){var n=new Gt(t.data);onmessage=st(n)},10)}}();function Nt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&C(7),at(t,n,[$,rt,function(){return[Pt]}],function(t){return it(Pt(t.data[0],t.data[1]))},4,r)}function Pt(t,n){n||(n={});var r=j();r.p(t);var e=R(t,n,2,4);return yt(e,n),lt(e,e.length-4,r.d()),e}_e.AsyncZlib=Lt,_e.zlib=Nt,_e.zlibSync=Pt;var _t=function(){function t(t){this.v=1,Mt.call(this,t)}return t.prototype.push=function(t,n){if(Mt.prototype.e.call(this,t),this.v){if(this.p.length<2&&!n)return;this.p=this.p.subarray(2),this.v=0}n&&(this.p.length<4&&C(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),Mt.prototype.c.call(this,n)},t}();_e.Unzlib=_t;var qt=function(){return function(t){this.ondata=t,ut([X,et,function(){return[st,Mt,_t]}],this,0,function(){var t=new _t;onmessage=st(t)},11)}}();function Bt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&C(7),at(t,n,[X,et,function(){return[Ht]}],function(t){return it(Ht(t.data[0],ot(t.data[1])))},5,r)}function Ht(t,n){return U((mt(t),t.subarray(2,-4)),n)}_e.AsyncUnzlib=qt,_e.unzlib=Bt,_e.unzlibSync=Ht;var Yt=function(){function t(t){this.G=It,this.I=Mt,this.Z=_t,this.ondata=t}return t.prototype.push=function(t,r){if(this.ondata||C(5),this.s)this.s.push(t,r);else{if(this.p&&this.p.length){var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length)}else this.p=t;if(this.p.length>2){var i=this,o=function(){i.ondata.apply(i,arguments)};this.s=31==this.p[0]&&139==this.p[1]&&8==this.p[2]?new this.G(o):8!=(15&this.p[0])||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(o):new this.Z(o),this.s.push(this.p,r),this.p=null}}},t}();_e.Decompress=Yt;var jt=function(){function t(t){this.G=Ft,this.I=St,this.Z=qt,this.ondata=t}return t.prototype.push=function(t,n){Yt.prototype.push.call(this,t,n)},t}();function Rt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&C(7),31==t[0]&&139==t[1]&&8==t[2]?Zt(t,n,r):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?Tt(t,n,r):Bt(t,n,r)}function Jt(t,n){return 31==t[0]&&139==t[1]&&8==t[2]?Ot(t,n):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?At(t,n):Ht(t,n)}_e.AsyncDecompress=jt,_e.decompress=Rt,_e.decompressSync=Jt;var Kt=function(t,r,e,i){for(var o in t){var a=t[o],s=r+o,u=i;Array.isArray(a)&&(u=J(i,a[1]),a=a[0]),a instanceof n?e[s]=[a,u]:(e[s+="/"]=[new n(0),u],Kt(a,s,e,i))}},Qt="undefined"!=typeof TextEncoder&&new TextEncoder,Vt="undefined"!=typeof TextDecoder&&new TextDecoder,Wt=0;try{Vt.decode(q,{stream:!0}),Wt=1}catch(t){}var Xt=function(t){for(var n="",r=0;;){var e=t[r++],i=(e>127)+(e>223)+(e>239);if(r+i>t.length)return[n,E(t,r-1)];i?3==i?(e=((15&e)<<18|(63&t[r++])<<12|(63&t[r++])<<6|63&t[r++])-65536,n+=String.fromCharCode(55296|e>>10,56320|1023&e)):n+=String.fromCharCode(1&i?(31&e)<<6|63&t[r++]:(15&e)<<12|(63&t[r++])<<6|63&t[r++]):n+=String.fromCharCode(e)}},$t=function(){function t(t){this.ondata=t,Wt?this.t=new TextDecoder:this.p=q}return t.prototype.push=function(t,r){if(this.ondata||C(5),r=!!r,this.t)return this.ondata(this.t.decode(t,{stream:!0}),r),void(r&&(this.t.decode().length&&C(8),this.t=null));this.p||C(4);var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length);var i=Xt(e),o=i[0],a=i[1];r?(a.length&&C(8),this.p=null):this.p=a,this.ondata(o,r)},t}();_e.DecodeUTF8=$t;var tn=function(){function t(t){this.ondata=t}return t.prototype.push=function(t,n){this.ondata||C(5),this.d&&C(4),this.ondata(nn(t),this.d=n||!1)},t}();function nn(t,r){if(r){for(var e=new n(t.length),i=0;i<t.length;++i)e[i]=t.charCodeAt(i);return e}if(Qt)return Qt.encode(t);var o=t.length,a=new n(t.length+(t.length>>1)),s=0,u=function(t){a[s++]=t};for(i=0;i<o;++i){if(s+5>a.length){var f=new n(s+8+(o-i<<1));f.set(a),a=f}var h=t.charCodeAt(i);h<128||r?u(h):h<2048?(u(192|h>>6),u(128|63&h)):h>55295&&h<57344?(u(240|(h=65536+(1047552&h)|1023&t.charCodeAt(++i))>>18),u(128|h>>12&63),u(128|h>>6&63),u(128|63&h)):(u(224|h>>12),u(128|h>>6&63),u(128|63&h))}return E(a,0,s)}function rn(t,n){if(n){for(var r="",e=0;e<t.length;e+=16384)r+=String.fromCharCode.apply(null,t.subarray(e,e+16384));return r}if(Vt)return Vt.decode(t);var i=Xt(t),o=i[0];return i[1].length&&C(8),o}_e.EncodeUTF8=tn,_e.strToU8=nn,_e.strFromU8=rn;var en=function(t){return 1==t?3:t<6?2:9==t?1:0},on=function(t,n){return n+30+ft(t,n+26)+ft(t,n+28)},an=function(t,n,r){var e=ft(t,n+28),i=ft(t,n+30),o=rn(t.subarray(n+46,n+46+e),!(2048&ft(t,n+8))),a=n+46+e,s=ht(t,n+20),u=r&&4294967295==s?sn(t,a,i):[s,ht(t,n+24),ht(t,n+42)],f=u[0],h=u[1],c=u[2];return[ft(t,n+10),f,h,o,a+i+ft(t,n+32),c]},sn=function(t,n,r){for(var e=n+r;1!=ft(t,n);n+=4+ft(t,n+2))n+4>e&&C(13);return[ct(t,n+12),ct(t,n+4),ct(t,n+20)]},un=function(t){var n=0;if(t)for(var r in t){var e=t[r].length;e>65535&&C(9),n+=e+4}return n},fn=function(t,n,r,e,i,o,a,s){var u=e.length,f=r.extra,h=s&&s.length,c=un(f);lt(t,n,null!=a?33639248:67324752),n+=4,null!=a&&(t[n++]=20,t[n++]=r.os),t[n]=20,n+=2,t[n++]=r.flag<<1|(o<0&&8),t[n++]=i&&8,t[n++]=255&r.compression,t[n++]=r.compression>>8;var l=new Date(null==r.mtime?Date.now():r.mtime),p=l.getFullYear()-1980;if((p<0||p>119)&&C(10),lt(t,n,p<<25|l.getMonth()+1<<21|l.getDate()<<16|l.getHours()<<11|l.getMinutes()<<5|l.getSeconds()>>>1),n+=4,-1!=o&&(lt(t,n,r.crc),lt(t,n+4,o<0?-o-2:o),lt(t,n+8,r.size)),lt(t,n+12,u),lt(t,n+14,c),n+=16,null!=a&&(lt(t,n,h),lt(t,n+6,r.attrs),lt(t,n+10,a),n+=14),t.set(e,n),n+=u,c)for(var v in f){var d=f[v],g=d.length;lt(t,n,+v),lt(t,n+2,g),t.set(d,n+4),n+=4+g}return h&&(t.set(s,n),n+=h),n},hn=function(t,n,r,e,i){lt(t,n,101010256),lt(t,n+8,r),lt(t,n+10,r),lt(t,n+12,e),lt(t,n+16,i)},cn=function(){function t(t){this.filename=t,this.c=Y(),this.size=0,this.compression=0}return t.prototype.process=function(t,n){this.ondata(null,t,n)},t.prototype.push=function(t,n){this.ondata||C(5),this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},t}();_e.ZipPassThrough=cn;var ln=function(){function t(t,n){var r=this;n||(n={}),cn.call(this,t),this.d=new xt(n,function(t,n){r.ondata(null,t,n)}),this.compression=8,this.flag=en(n.level)}return t.prototype.process=function(t,n){try{this.d.push(t,n)}catch(t){this.ondata(t,null,n)}},t.prototype.push=function(t,n){cn.prototype.push.call(this,t,n)},t}();_e.ZipDeflate=ln;var pn=function(){function t(t,n){var r=this;n||(n={}),cn.call(this,t),this.d=new bt(n,function(t,n,e){r.ondata(t,n,e)}),this.compression=8,this.flag=en(n.level),this.terminate=this.d.terminate}return t.prototype.process=function(t,n){this.d.push(t,n)},t.prototype.push=function(t,n){cn.prototype.push.call(this,t,n)},t}();_e.AsyncZipDeflate=pn;var vn=function(){function t(t){this.ondata=t,this.u=[],this.d=1}return t.prototype.add=function(t){var r=this;if(this.ondata||C(5),2&this.d)this.ondata(C(4+8*(1&this.d),0,1),null,!1);else{var e=nn(t.filename),i=e.length,o=t.comment,a=o&&nn(o),s=i!=t.filename.length||a&&o.length!=a.length,u=i+un(t.extra)+30;i>65535&&this.ondata(C(11,0,1),null,!1);var f=new n(u);fn(f,0,t,e,s,-1);var h=[f],c=function(){for(var t=0,n=h;t<n.length;t++)r.ondata(null,n[t],!1);h=[]},l=this.d;this.d=0;var p=this.u.length,v=J(t,{f:e,u:s,o:a,t:function(){t.terminate&&t.terminate()},r:function(){if(c(),l){var t=r.u[p+1];t?t.r():r.d=1}l=1}}),d=0;t.ondata=function(e,i,o){if(e)r.ondata(e,i,o),r.terminate();else if(d+=i.length,h.push(i),o){var a=new n(16);lt(a,0,134695760),lt(a,4,t.crc),lt(a,8,d),lt(a,12,t.size),h.push(a),v.c=d,v.b=u+d+16,v.crc=t.crc,v.size=t.size,l&&v.r(),l=1}else l&&c()},this.u.push(v)}},t.prototype.end=function(){var t=this;2&this.d?this.ondata(C(4+8*(1&this.d),0,1),null,!0):(this.d?this.e():this.u.push({r:function(){1&t.d&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3)},t.prototype.e=function(){for(var t=0,r=0,e=0,i=0,o=this.u;i<o.length;i++)e+=46+(f=o[i]).f.length+un(f.extra)+(f.o?f.o.length:0);for(var a=new n(e+22),s=0,u=this.u;s<u.length;s++){var f;fn(a,t,f=u[s],f.f,f.u,-f.c-2,r,f.o),t+=46+f.f.length+un(f.extra)+(f.o?f.o.length:0),r+=f.b}hn(a,t,this.u.length,e,r),this.ondata(null,a,!0),this.d=2},t.prototype.terminate=function(){for(var t=0,n=this.u;t<n.length;t++)n[t].t();this.d=2},t}();function dn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&C(7);var i={};Kt(t,"",i,r);var o=Object.keys(i),a=o.length,s=0,u=0,f=a,h=Array(a),c=[],l=function(){for(var t=0;t<c.length;++t)c[t]()},p=function(t,n){bn(function(){e(t,n)})};bn(function(){p=e});var v=function(){var t=new n(u+22),r=s,e=u-s;u=0;for(var i=0;i<f;++i){var o=h[i];try{var a=o.c.length;fn(t,u,o,o.f,o.u,a);var c=30+o.f.length+un(o.extra),l=u+c;t.set(o.c,l),fn(t,s,o,o.f,o.u,a,u,o.m),s+=16+c+(o.m?o.m.length:0),u=l+a}catch(t){return p(t,null)}}hn(t,s,h.length,e,r),p(null,t)};a||v();for(var d=function(t){var n=o[t],r=i[n],e=r[0],f=r[1],d=Y(),g=e.length;d.p(e);var y=nn(n),m=y.length,w=f.comment,x=w&&nn(w),b=x&&x.length,z=un(f.extra),k=0==f.level?0:8,M=function(r,e){if(r)l(),p(r,null);else{var i=e.length;h[t]=J(f,{size:g,crc:d.d(),c:e,f:y,m:x,u:m!=n.length||x&&w.length!=b,compression:k}),s+=30+m+z+i,u+=76+2*(m+z)+(b||0)+i,--a||v()}};if(m>65535&&M(C(11,0,1),null),k)if(g<16e4)try{M(null,kt(e,f))}catch(t){M(t,null)}else c.push(zt(e,f,M));else M(null,e)},g=0;g<f;++g)d(g);return l}function gn(t,r){r||(r={});var e={},i=[];Kt(t,"",e,r);var o=0,a=0;for(var s in e){var u=e[s],f=u[0],h=u[1],c=0==h.level?0:8,l=(M=nn(s)).length,p=h.comment,v=p&&nn(p),d=v&&v.length,g=un(h.extra);l>65535&&C(11);var y=c?kt(f,h):f,m=y.length,w=Y();w.p(f),i.push(J(h,{size:f.length,crc:w.d(),c:y,f:M,m:v,u:l!=s.length||v&&p.length!=d,o:o,compression:c})),o+=30+l+g+m,a+=76+2*(l+g)+(d||0)+m}for(var x=new n(a+22),b=o,z=a-o,k=0;k<i.length;++k){var M;fn(x,(M=i[k]).o,M,M.f,M.u,M.c.length);var S=30+M.f.length+un(M.extra);x.set(M.c,M.o+S),fn(x,o,M,M.f,M.u,M.c.length,M.o,M.m),o+=16+S+(M.m?M.m.length:0)}return hn(x,o,i.length,z,b),x}_e.Zip=vn,_e.zip=dn,_e.zipSync=gn;var yn=function(){function t(){}return t.prototype.push=function(t,n){this.ondata(null,t,n)},t.compression=0,t}();_e.UnzipPassThrough=yn;var mn=function(){function t(){var t=this;this.i=new Mt(function(n,r){t.ondata(null,n,r)})}return t.prototype.push=function(t,n){try{this.i.push(t,n)}catch(t){this.ondata(t,null,n)}},t.compression=8,t}();_e.UnzipInflate=mn;var wn=function(){function t(t,n){var r=this;n<32e4?this.i=new Mt(function(t,n){r.ondata(null,t,n)}):(this.i=new St(function(t,n,e){r.ondata(t,n,e)}),this.terminate=this.i.terminate)}return t.prototype.push=function(t,n){this.i.terminate&&(t=E(t,0)),this.i.push(t,n)},t.compression=8,t}();_e.AsyncUnzipInflate=wn;var xn=function(){function t(t){this.onfile=t,this.k=[],this.o={0:yn},this.p=q}return t.prototype.push=function(t,r){var e=this;if(this.onfile||C(5),this.p||C(4),this.c>0){var i=Math.min(this.c,t.length),o=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(o,!this.c):this.k[0].push(o),(t=t.subarray(i)).length)return this.push(t,r)}else{var a=0,s=0,u=void 0,f=void 0;this.p.length?t.length?((f=new n(this.p.length+t.length)).set(this.p),f.set(t,this.p.length)):f=this.p:f=t;for(var h=f.length,c=this.c,l=c&&this.d,p=function(){var t,n=ht(f,s);if(67324752==n){a=1,u=s,v.d=null,v.c=0;var r=ft(f,s+6),i=ft(f,s+8),o=2048&r,l=8&r,p=ft(f,s+26),d=ft(f,s+28);if(h>s+30+p+d){var g=[];v.k.unshift(g),a=2;var y,m=ht(f,s+18),w=ht(f,s+22),x=rn(f.subarray(s+30,s+=30+p),!o);4294967295==m?(t=l?[-2]:sn(f,s,d),m=t[0],w=t[1]):l&&(m=-1),s+=d,v.c=m;var b={name:x,compression:i,start:function(){if(b.ondata||C(5),m){var t=e.o[i];t||b.ondata(C(14,"unknown compression type "+i,1),null,!1),(y=m<0?new t(x):new t(x,m,w)).ondata=function(t,n,r){b.ondata(t,n,r)};for(var n=0,r=g;n<r.length;n++)y.push(r[n],!1);e.k[0]==g&&e.c?e.d=y:y.push(q,!0)}else b.ondata(null,q,!0)},terminate:function(){y&&y.terminate&&y.terminate()}};m>=0&&(b.size=m,b.originalSize=w),v.onfile(b)}return"break"}if(c){if(134695760==n)return u=s+=12+(-2==c&&8),a=3,v.c=0,"break";if(33639248==n)return u=s-=4,a=3,v.c=0,"break"}},v=this;s<h-4&&"break"!==p();++s);if(this.p=q,c<0){var d=f.subarray(0,a?u-12-(-2==c&&8)-(134695760==ht(f,u-16)&&4):s);l?l.push(d,!!a):this.k[+(2==a)].push(d)}if(2&a)return this.push(f.subarray(s),r);this.p=f.subarray(s)}r&&(this.c&&C(13),this.p=null)},t.prototype.register=function(t){this.o[t.compression]=t},t}();_e.Unzip=xn;var bn="function"==typeof queueMicrotask?queueMicrotask:"function"==typeof setTimeout?setTimeout:function(t){t()};function zn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&C(7);var i=[],o=function(){for(var t=0;t<i.length;++t)i[t]()},a={},s=function(t,n){bn(function(){e(t,n)})};bn(function(){s=e});for(var u=t.length-22;101010256!=ht(t,u);--u)if(!u||t.length-u>65558)return s(C(13,0,1),null),o;var f=ft(t,u+8);if(f){var h=f,c=ht(t,u+16),l=4294967295==c||65535==h;if(l){var p=ht(t,u-12);(l=101075792==ht(t,p))&&(h=f=ht(t,p+32),c=ht(t,p+48))}for(var v=r&&r.filter,d=function(r){var e=an(t,c,l),u=e[0],h=e[1],p=e[2],d=e[3],g=e[4],y=on(t,e[5]);c=g;var m=function(t,n){t?(o(),s(t,null)):(n&&(a[d]=n),--f||s(null,a))};if(!v||v({name:d,size:h,originalSize:p,compression:u}))if(u)if(8==u){var w=t.subarray(y,y+h);if(h<32e4)try{m(null,At(w,new n(p)))}catch(t){m(t,null)}else i.push(Tt(w,{size:p},m))}else m(C(14,"unknown compression type "+u,1),null);else m(null,E(t,y,y+h));else m(null,null)},g=0;g<h;++g)d()}else s(null,{});return o}function kn(t,r){for(var e={},i=t.length-22;101010256!=ht(t,i);--i)(!i||t.length-i>65558)&&C(13);var o=ft(t,i+8);if(!o)return{};var a=ht(t,i+16),s=4294967295==a||65535==o;if(s){var u=ht(t,i-12);(s=101075792==ht(t,u))&&(o=ht(t,u+32),a=ht(t,u+48))}for(var f=r&&r.filter,h=0;h<o;++h){var c=an(t,a,s),l=c[0],p=c[1],v=c[2],d=c[3],g=c[4],y=on(t,c[5]);a=g,f&&!f({name:d,size:p,originalSize:v,compression:l})||(l?8==l?e[d]=At(t.subarray(y,y+p),new n(v)):C(14,"unknown compression type "+l):e[d]=E(t,y,y+p))}return e}_e.unzip=zn,_e.unzipSync=kn;return _e});