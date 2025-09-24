import { useDispatch } from "react-redux";
import { setLanguage } from "../redux/slices/languageSlice";
import { useAppSelector } from "../hooks/useRedux";

export default function Ex06() {
  const { currentLanguage } = useAppSelector((store) => store.language);
  const dispatch = useDispatch();

  const translations = {
    vi: {
      title: "Học viện Rikkei",
      selectLanguage: "Chọn ngôn ngữ:",
      vietnamese: "Tiếng Việt",
      english: "Tiếng Anh"
    },
    en: {
      title: "Rikkei Academy", 
      selectLanguage: "Select language:",
      vietnamese: "Vietnamese",
      english: "English"
    }
  };

  const t = translations[currentLanguage];

  return (
    <div style={{ 
      padding: "40px", 
      textAlign: "center",
      maxWidth: "400px",
      margin: "0 auto"
    }}>
     
        <div style={{ marginBottom: "20px" }}>
          <label style={{ 
            display: "block", 
            marginBottom: "10px",
            fontSize: "14px",
            color: "#6c757d"
          }}>
            {t.selectLanguage}
          </label>
          <select
            value={currentLanguage === "vi" ? "vietnamese" : "english"}
            onChange={(e) => {
              const lang = e.target.value === "vietnamese" ? "vi" : "en";
              dispatch(setLanguage(lang));
            }}>
            <option value="vietnamese">{t.vietnamese}</option>
            <option value="english">{t.english}</option>
          </select>
        </div>

        <div>
          {t.title}
        </div>
      </div>
  );
}