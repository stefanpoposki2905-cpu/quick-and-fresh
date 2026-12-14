// ===== Company details =====
// Fill these in once; they appear on the legal page in every language.
// The Law on Electronic Commerce requires them to be shown on the website.
const COMPANY = {
    name: "[ПОЛНО ИМЕ НА ФИРМАТА, нпр. Quick&Fresh ДООЕЛ Скопје]",
    address: "[РЕГИСТРИРАНА АДРЕСА НА СЕДИШТЕ]",
    embs: "[ЕМБС]",
    edb: "[ЕДБ]",
    email: "contact@quickandfresh.mk",
    phone: "+389 71 239 051"
};

const LANGUAGES = ["mk", "en", "sq"];
const STORAGE_KEY = "quickfresh-language";
const languageButtons = document.querySelectorAll(".lang-btn");

function changeLanguage(language) {
    // Plain text: <p data-i18n="heroTitle">
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const text = TRANSLATIONS[element.dataset.i18n];
        if (text) element.textContent = text[language];
    });

    // Attributes: <a data-i18n-attr="aria-label:callLabel">
    document.querySelectorAll("[data-i18n-attr]").forEach(element => {
        const [attribute, key] = element.dataset.i18nAttr.split(":");
        const text = TRANSLATIONS[key];
        if (text) element.setAttribute(attribute, text[language]);
    });

    // Long texts (legal page) are written per language: <div data-lang-block lang="en">
    document.querySelectorAll("[data-lang-block]").forEach(block => {
        block.hidden = block.lang !== language;
    });

    // Links like legal.html#privacy go to the heading in the visible language
    document.querySelectorAll("[data-anchor]").forEach(heading => {
        const visible = !heading.closest("[hidden]");
        if (visible) heading.id = heading.dataset.anchor;
        else heading.removeAttribute("id");
    });

    languageButtons.forEach(button => {
        button.setAttribute("aria-pressed", button.dataset.lang === language);
    });

    document.documentElement.lang = language;
    localStorage.setItem(STORAGE_KEY, language);
}

languageButtons.forEach(button => {
    button.addEventListener("click", () => changeLanguage(button.dataset.lang));
});

// Company details and current year
document.querySelectorAll("[data-company]").forEach(element => {
    element.textContent = COMPANY[element.dataset.company];
});
document.querySelectorAll("[data-year]").forEach(element => {
    element.textContent = new Date().getFullYear();
});

// Restore the saved language (Macedonian by default)
const savedLanguage = localStorage.getItem(STORAGE_KEY);
changeLanguage(LANGUAGES.includes(savedLanguage) ? savedLanguage : "mk");

// Headings on the legal page only get their id now, so jump to the requested one
if (location.hash) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
