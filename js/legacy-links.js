/* Translate old bookmarks only; this does not render pages. */
(() => {
 const routes = {"index": "index.html", "about": "about.html", "companyts": "pages/tuyensinh247/index.html", "performance": "pages/tuyensinh247/performance-marketing.html", "automation": "pages/tuyensinh247/marketing-automation.html", "campaign": "pages/tuyensinh247/campaign-marketing.html", "creative": "pages/tuyensinh247/content-marketing.html", "clever": "pages/clever-group/index.html", "hoangmon": "pages/hoang-mon/index.html", "tiktok": "pages/thia-va-ngao/index.html", "companyclever": "pages/clever-group/index.html", "companyhoangmon": "pages/hoang-mon/index.html", "companytiktok": "pages/thia-va-ngao/index.html"};
 const [route, anchor] = location.hash.slice(1).split("/");
 if (!routes[route]) return;
 const target = routes[route] + (anchor ? "#" + anchor : "");
 if (route === "index" && !anchor) { history.replaceState(null, "", location.pathname + location.search); return; }
 location.replace(new URL(target, location.href));
})();
