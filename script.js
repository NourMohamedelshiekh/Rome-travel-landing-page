function setLang(lang) {

    document.querySelectorAll("[data-ar]").forEach(el => {

        el.textContent = el.getAttribute(`data-${lang}`);

    });

    document.getElementById("btn-ar").classList.remove("active");
    document.getElementById("btn-en").classList.remove("active");

    if (lang === "ar") {

        document.getElementById("btn-ar").classList.add("active");

        document.documentElement.setAttribute("dir", "rtl");
        document.documentElement.setAttribute("lang", "ar");

    } else {

        document.getElementById("btn-en").classList.add("active");

        document.documentElement.setAttribute("dir", "ltr");
        document.documentElement.setAttribute("lang", "en");

    }

}