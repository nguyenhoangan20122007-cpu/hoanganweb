(function () {
  const SITE_LINKS = {
    zalo: "https://zalo.me/0326046230",
    phone: "tel:0326046230",
    email: "mailto:nguyenhoangan20122007@gmail.com"
  };

  function updateSiteLinks() {
    document.querySelectorAll("[data-site-link]").forEach(link => {
      const href = SITE_LINKS[link.dataset.siteLink];
      if (!href) return;

      link.href = href;
      if (link.dataset.siteLink === "zalo") {
        link.title = "Zalo: 0326046230";
      }
    });
  }

  function getZaloMessageUrl(message) {
    return `${SITE_LINKS.zalo}?text=${message}`;
  }

  window.SiteLinks = {
    getZaloMessageUrl,
    updateSiteLinks
  };

  document.addEventListener("DOMContentLoaded", updateSiteLinks);
}());
