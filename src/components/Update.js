import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_URL = "https://6909b38e2d902d0651b4d179.mockapi.io/stu";

function Update() {
  const { id } = useParams();
  const navigate = useNavigate();

  // 데이터 상태
  const [formData, setFormData] = useState({
    name: "",
    studentId: "",
    major: "",
    grade: 1,
  });

  // 변경 횟수 상태 추적
  const [changeCount, setChangeCount] = useState(0);

  // useRef (과제 요구사항: Update 페이지에서도 useRef 검증이 필요할 수 있으나,
  // 여기서는 자동 저장이므로 포커스 용도로만 준비)
  const nameRef = useRef();

  // 초기 데이터 로드
  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then((res) => res.json())
      .then((data) => setFormData(data));
  }, [id]);

  // 입력 변경 시 자동 저장 (Auto-save Logic)
  const handleChange = async (e) => {
    const { name, value } = e.target;

    // 1. 상태 업데이트 (UI 반영)
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);

    // 2. 변경 횟수 증가
    setChangeCount((prev) => prev + 1);

    // 3. API 즉시 반영 (PUT 요청) - 제출 버튼 없이 동작
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFormData),
      });
      console.log(`${name} 필드가 자동으로 저장되었습니다.`);
    } catch (error) {
      console.error("자동 저장 실패:", error);
    }
  };

  return (
    <div>
      <h2>학생 정보 수정 (자동 저장 모드)</h2>

      {/* 변경 횟수 표시 */}
      <div className="alert alert-info">
        이 페이지가 로드된 후 <strong>{changeCount}</strong>번의 변경사항이 자동
        저장되었습니다.
      </div>

      <form>
        <div className="mb-3">
          <label className="form-label">이름</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange} // 변경 시 핸들러 실행
            ref={nameRef}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">학번</label>
          <input
            type="text"
            className="form-control"
            name="studentId"
            value={formData.studentId}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">전공</label>
          <input
            type="text"
            className="form-control"
            name="major"
            value={formData.major}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">학년</label>
          <input
            type="number"
            className="form-control"
            name="grade"
            value={formData.grade}
            onChange={handleChange}
            min="1"
            max="5"
          />
        </div>

        {/* 제출 버튼 없음 (요구사항) */}
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate("/list")}
        >
          목록으로 돌아가기
        </button>
      </form>
    </div>
  );
}

export default Update;
