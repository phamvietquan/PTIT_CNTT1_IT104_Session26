import { useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Student02() {
  const [searchParams, setSearchParams] = useSearchParams();
  const student = searchParams.get("student");
  const studentName = searchParams.get("student");
  const [inputValue, setInputValue] = useState(student || "");
  const handleSubmit = () => {
    if (inputValue.trim() !== "") {
      setSearchParams({ student: inputValue });
    } else {
      setSearchParams({});
    }
  };
  return (
    <div style={{ display: "flex", gap: 10 }}>
      <input
        type="text"
        placeholder="Nhập từ khó tìm kiếm"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleSubmit} style={{ width: 100, backgroundColor: "blue", color: "white", border: "none" }}>
        Tìm kiếm
      </button>
      <div>Bài 3: {studentName}</div>
    </div>
  );
}
