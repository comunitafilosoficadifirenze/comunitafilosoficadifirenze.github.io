const LINKS = {
  whatsapp: "https://chat.whatsapp.com/Ifag3B36bjDHfOy5tIghCx?mode=ems_copy_c",
  facebook: "https://www.facebook.com/share/1FtL1H5fXd/",
  instagram: "https://www.instagram.com/comunitafilosoficadifirenze?lqvp=NTM0c21oZjVseGZ3",
  maps: "https://maps.app.goo.gl/iWHHv3rNXd6gTtKn6"
};

document.querySelectorAll("[data-link]").forEach(a => {
  const url = LINKS[a.dataset.link];
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
});
