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
        `<details class=chip ${i ? "" : "open"}><summary style="cursor:pointer;overflow-wrap:anywhere"><strong>${esc(d.title)}</strong> ${pill(d.ext === "docx" ? "Word" : "Excel", d.ext === "docx" ? "blue" : "")}<p>${esc(d.term)} • ${new Date(d.time).toLocaleString("vi-VN")} • GĐ kinh doanh</p></summary>${policyContent(d)}<div class=item>${btn("Tải tệp gốc", "getOriginal(" + d.id + ")")}${R === 1 ? btn("Gỡ chính sách", "removeDoc(" + d.id + ")") : ""}</div></details>`,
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
    field("Nhóm chính sách", "type", policyTypes) +
      field("Kỳ áp dụng", "term", ["Tháng", "Vụ", "Năm", "Theo thông báo"]) +
      '<label>Chọn Word hoặc Excel • tối đa 5 MB<input type=file name=upload accept=".docx,.xlsx" required></label>' +
      field("Tiêu đề", "title") +
      "<div id=docPreview><p>Chọn tệp để xem trước. Dùng .docx hoặc .xlsx, không dùng tài liệu mật.</p></div>",
    async (d) => {
      if (R !== 1 || !policyDraft || !d.title.trim() || !f.isConnected)
        return false;
      const doc = {
        ...policyDraft,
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

function parseOffice(data, ext) {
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
        if (tr.getAttribute("hidden") === "1") continue;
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
          else if (val && (!type || type === "n") && Number.isFinite(+val)) {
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
          rows.push(row);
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
            Array.from({ length: width }, (_, k) => row[k] ?? ""),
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
  const notice = recordChanges();
  try {
    localStorage.setItem("sunV2", JSON.stringify(db));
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
  R = j;catPick=[];catType=-1;catQuery="";catHidden=false;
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
    ([0, 1, 7, 10, 11, 13].includes(i)
      ? '<select aria-label="Kỳ" id=per onchange="period=+this.value;go(page)">' +
        opts(["30 ngày qua", "90 ngày qua", "365 ngày qua"]) +
        "</select>"
      : "") +
    ([0, 1, 13].includes(i) && R <= 4
      ? btn(icon(25) + "Tạo đơn hàng", "order()", "primary")
      : "");
  if(R===2&&i===0)actions+=btn("＋ Thêm đại lý","dealer()");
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
    "<footer>SUNRISE V2.5.1 PRO • Phân quyền và số liệu mô phỏng. Dữ liệu chỉ lưu tại trình duyệt này. Không nhập thông tin thật.</footer>";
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
    tierNotices() +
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
  Array.from(f.p.options).forEach((o,k)=>o.disabled=hiddenSku(k));if(j!==undefined)f.p.value=j;
  f.oninput = () => {
    let a = A[f.a.value],
      p = +f.p.value,
      v = db.p[p][1] * f.q.value * (1 - f.m.value * 0.05),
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
const thresholds = [500e6, 100e6, 50e6, 10e6, 0];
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
      ["VIP", "Từ 500"],
      ["A", "Từ 100 đến dưới 500"],
      ["B", "Từ 50 đến dưới 100"],
      ["C", "Từ 10 đến dưới 50"],
      ["D", "Dưới 10"],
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
    "<div id=dealerList>" +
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
          ...db.a[j].k,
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
      db.productGroups = db.p.map((_, i) => +d["group" + i]);db.items.forEach(t=>{if(t.sku!=null)t.group=db.productGroups[t.sku]})
      groupFilter = 0;
    },
  );
  db.productGroups.forEach((v, i) => (form.elements["group" + i].value = v));
}
function catalog() {
  return box(
    "Mã bán và đơn giá demo",
    table(
      "Mặt hàng|Loại|Phân nhóm|Đơn giá|Mã",
      db.p.map(([n, v, g], i) => [
        packFor(i)+esc(n),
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
    policyHub()+box(
      "Mức giảm khi tất toán",
      "<p>Mức minh họa áp dụng cho đơn mới. Đơn V1 giữ nguyên điều kiện 30 ngày.</p>" +
        table("Trong ngày|≤ 15 ngày|≤ 30 ngày|≤ 60 ngày|≤ 90 ngày", [
          db.levels.map((x) => x + "%"),
        ]),
      R === 1 ? btn("Điều chỉnh", "rates()") : "",
    ) +
    (db.policy.length||R===1?box("Tài liệu và thông báo cũ",table("Kỳ|Nội dung|Tệp",db.policy.map(x=>[x.k,esc(x.n),x.f?'<a download="chinh-sach.pdf" href="'+x.f+'">Tải PDF</a>':'—'])),R===1?btn("Thêm thông báo / PDF","policy()"):""):"")+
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
        galleryLink()+box(
          "Đặt hàng",
          table(
            "Sản phẩm|Giá|Tồn tại đại lý|",
            db.p.map(([n, v], j) => [
              packFor(j)+esc(n),
              money(v),
              db.a[target].k[j],
              hiddenSku(j)?"Tạm ngừng":btn("Đặt hàng", "order(" + j + ")"),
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
  if(hash==="policies"){go(9)}else if(hash==="catalog"||hash.startsWith("catalog-")){go(14);if(originalProducts[j])showPack(j)}else if (hash === "survey") {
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
    panel(db.p[j][0],packFor(j,155)+ "<p>" + money(db.p[j][1]) + "</p>");
  } else {
    go(rights[R][0]);
    if (!sessionStorage.getItem("sr-role")) login();
  }
}

document.querySelector(".logo small").textContent="Phân phối • V2.5.1";
const books=['Thuốc trừ bệnh – ĐHST','Thuốc trừ sâu – rầy','Thuốc trừ cỏ – ốc','Quy trình chăm sóc cây lúa'],sizes=[[1812,1146],[1826,454],[1838,806],[2048,795]]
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
const catCode=i=>'CAT-'+String(i+1).padStart(2,'0'),sheetUrl=c=>'./catalog/page'+c+'.webp'
let catType=-1,catQuery='',catPick=[],catView=[],catHidden=false
function pack(i,h=145){
 const item=db.items[i]
 if(!item)return ''
 if(item.img)return `<img alt="${esc(item.n)}" style="object-fit:contain;height:${h}px;width:100%;margin:auto" src="${item.img}">`
 let [c,,,x,y,w,l]=originalProducts[i], [W,H]=sizes[c]
 return `<div style="margin:auto;height:${h}px;max-width:100%;display:grid;place-items:center"><div role=img aria-label="${esc(item.n)}" style="width:${Math.round(h*w/l)}px;max-width:100%;aspect-ratio:${w}/${l};background:url('${sheetUrl(c)}') ${100*x/(W-w)}% ${100*y/(H-l)}% / ${100*W/w}% ${100*H/l}% no-repeat;border-radius:5px"></div></div>`
}
function packFor(j,h=48){return pack(db.items.findIndex(t=>t.sku===j),h)}
function artPanel(c){
 panel(books[c],`<p>Trang gốc do công ty cung cấp • Chọn ảnh để xem kích thước đầy đủ.</p><a target="_blank" rel="noopener" href="${sheetUrl(c)}"><img style="width:100%;height:auto" alt="${books[c]}" src="${sheetUrl(c)}"></a><p>Thông tin từ catalogue chưa được đối chiếu với nhãn hiện hành.</p>`)
 pop.style.width='min(96vw,1280px)'
}
function galleryLink(){return `<div class="row chip" style="background:#fff"><div class=item>${pack(0,56)}${pack(15,56)}${pack(20,56)}<div><b>Catalogue SUNRISE</b><p>${db.items.filter(t=>!t.hidden).length} sản phẩm • 3 nhóm</p></div></div>${btn('Xem sản phẩm →','go(14);scrollTo(0,0)','primary')}</div>`}
function foldText(x){return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')}
function catList(){
 catView=db.items.map((t,i)=>i).filter(i=>{let t=db.items[i];return (!t.hidden||R<2&&catHidden)&&(catType<0||t.c===catType)&&foldText(t.n+' '+t.size+' '+catCode(i)).includes(foldText(catQuery.trim()))})
 return catView.map(i=>{let t=db.items[i],yes=catPick.includes(i)
 return `<div style="background:white;border:1px solid #dde9e1;padding:12px;border-radius:14px;display:flex;flex-direction:column;gap:8px;min-width:0">
 <button style="background:#f4f8f5;padding:10px 0;border:none" onclick="showPack(${i})">${pack(i)}</button><small>${catCode(i)} · ${esc(t.size)}</small>
 <b style="flex:1;overflow-wrap:anywhere">${esc(t.n)}</b><div>${t.hidden?pill('Đã ẩn','red'):t.group>=0?pill(groups[t.group],t.group?'orange':'blue'):'<small>'+books[t.c]+'</small>'}</div>
 <div class=item>${b('Chi tiết','showPack('+i+')')}${btn(yes?'✓ Đã chọn':'+ So sánh','togglePack('+i+')',yes?'on':'flat')}</div></div>`}).join('')||'<p>Không có sản phẩm phù hợp.</p>'
}
function refreshCat(){$('cards').innerHTML=catList();$('compare').innerHTML=catPick.length?btn('So sánh ('+catPick.length+'/2)','comparePacks()','primary')+b('Bỏ chọn','catPick=[];refreshCat()'):''}
function gallery(){
 catPick=catPick.filter(i=>!db.items[i].hidden)
 return box('Catalogue SUNRISE',`<div class=item style="margin:14px 0"><input type=search aria-label="Tìm sản phẩm" placeholder="Tên, mã, quy cách…" value="${esc(catQuery)}" oninput="catQuery=this.value;refreshCat()"><select aria-label="Danh mục" onchange="catType=+this.value;refreshCat()">${['Tất cả sản phẩm',...books.slice(0,3)].map((n,i)=>'<option value="'+(i-1)+'" '+(catType===i-1?'selected':'')+'>'+n+'</option>').join('')}</select>
 ${R<2?'<label class=item><input style="width:auto" type=checkbox '+(catHidden?'checked':'')+' onchange="catHidden=this.checked;refreshCat()">Hiện cả mẫu đã ẩn</label>':''}<div class=item id=compare>${catPick.length?btn('So sánh','comparePacks()'):''}</div></div>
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
 panel('So sánh bao bì','<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">'+catPick.map(i=>{let t=db.items[i];return '<div>'+pack(i,185)+'<h3>'+esc(t.n)+'</h3><p>'+books[t.c]+'</p><b>'+esc(t.size)+'</b><p>'+(groups[t.group]||'Chưa phân nhóm')+'</p></div>'}).join('')+'</div>')
}


function showPack(i){
 const t=db.items[i]
 if(!t||t.hidden&&R>1)return no('Mẫu này hiện không có trong catalogue.')
 const sku=t.sku
 panel(esc(t.n),'<div class=row>'+b('← Trước','flipPack('+i+',-1)')+pill(catCode(i))+b('Tiếp →','flipPack('+i+',1)')+'</div><div id=packTouch>'+pack(i,278)+'</div><p>'+books[t.c]+' • '+esc(t.size)+'</p><div class=row><b>'+(sku==null?'Chưa có giá':money(db.p[sku][1])+' • demo')+'</b>'+pill(groups[t.group]||'Chưa phân nhóm')+'</div>'+(sku!=null?'<p>Tồn kho vùng đang xem • '+sum(regions.map((_,k)=>k).filter(visibleRegion),k=>available(k,sku))+'</p>':'')+'<div class=item style="margin-top:14px">'+(sku!=null&&R<=4&&!t.hidden?btn('Tạo đơn','order('+sku+')','primary'):'')+(R<2?btn('Chỉnh sửa','editPack('+i+')'):'')+(originalProducts[i]?btn('Trang gốc','artPanel('+originalProducts[i][0]+')')+btn('Mã QR','packQR('+i+')'):'')+'</div>')
 let x=0,area=$('packTouch')
 area.ontouchstart=e=>x=e.touches[0].clientX
 area.ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(Math.abs(d)>60)flipPack(i,Math.sign(d))}
}
function flipPack(i,dir){if(!catView.includes(i))catView=db.items.map((_,k)=>k).filter(k=>!db.items[k].hidden);showPack(catView[(catView.indexOf(i)+dir+catView.length)%catView.length])}
function packQR(i){let q=qrcode(0,'M');q.addData(location.href.split('#')[0]+'#catalog-'+i);q.make();panel(esc(db.items[i].n),'<div class=qr>'+q.createSvgTag(5,20)+'</div><p>Mở mẫu gốc trên thiết bị khác. Giá và chỉnh sửa chỉ lưu tại trình duyệt.</p>'+btn('In QR','window.print()'))}
function editPack(i){
 if(R>1)return
 const t=db.items[i]||{n:'',c:0,size:'',group:-1}
 const f=modal(i<0?'Thêm mẫu bao bì':esc(t.n),field('Tên sản phẩm','n','text',t.n)+field('Quy cách','size','text',t.size)+field('Danh mục','c',books.slice(0,3))+field('Phân nhóm','g',['Chưa phân nhóm',...groups])+field('Hiển thị','hide',['Hiện trong catalogue','Ẩn mẫu'])+imageField+(t.sku==null?'<label>Giá demo (đồng) • bỏ trống nếu chưa bán<input type=number name=price min=1 max=999999999></label><p>Nhập giá và chọn nhóm để tạo mã bán mới. Giá sẽ được cố định để bảo toàn lịch sử đơn hàng. Tồn kho ban đầu bằng 0.</p>':'<p>Giá đã gắn với mã bán • '+money(db.p[t.sku][1])+'</p>'),async d=>{
 let img=await readPhoto(d);if(img===false)return false
 if(i<0&&!img)return no('Cần chọn ảnh cho mẫu mới.')
 if(!d.n.trim()||!d.size.trim()||/[<>&|]/.test(d.n+d.size))return no('Kiểm tra tên và quy cách.')
 if((d.price||t.sku!=null)&&!+d.g)return no('Vui lòng chọn nhóm bán.')
 if(i<0){i=db.items.length;db.items.push(t)}
 Object.assign(t,{n:d.n.trim(),size:d.size.trim(),group:+d.g-1,c:+d.c,hidden:!!+d.hide,img:img||t.img})
 if(d.price){t.sku=db.p.length;db.p.push([catCode(i)+' • '+t.n,+d.price,books[t.c]]);db.a.forEach(a=>a.k.push(0))}
 if(t.sku!=null){db.p[t.sku][0]=catCode(i)+' • '+t.n;db.p[t.sku][2]=books[t.c];db.productGroups[t.sku]=t.group}
 catQuery='';catType=-1;catPick=[]
 })
 f.elements.c.value=t.c;f.elements.g.value=t.group+1;f.elements.hide.value=+!!t.hidden
}
function hiddenSku(k){return db.items.some(t=>t.sku===k&&t.hidden)}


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
