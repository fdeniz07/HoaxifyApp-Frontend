import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";

const languages = [
  { code: "en", label: "English", flag: "us" },
  { code: "tr", label: "Türkçe", flag: "tr" },
  { code: "de", label: "Deutsch", flag: "de" },
];

export function LanguageSelector() {
  const { i18n } = useTranslation();

  const onSelectLanguage = async (language) => {
    await i18n.changeLanguage(language);
    localStorage.setItem("lang", language);
  };

  return (
    <Container className="justify-content-center d-flex my-3">
      {languages.map((language) => (
        <button
          key={language.code}
          type="button"
          onClick={() => onSelectLanguage(language.code)}
          aria-label={`Change language to ${language.label}`}
          aria-pressed={i18n.language === language.code}
          className="border-0 bg-transparent p-0 mx-1"
        >
          <img
            src={`https://flagcdn.com/24x18/${language.flag}.png`}
            width="24"
            height="18"
            alt=""
          />
        </button>
      ))}
    </Container>
  );
}
