import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://6909b38e2d902d0651b4d179.mockapi.io/stu";

function Create() {
  const navigate = useNavigate();

  // useState: 입력값 관리
  const [formData, setFormData] = useState({
    name: "",
    studentId: "",
    major: "",
    grade: 1,
  });

  // useRef: 유효성 검사 및 포커스용
  const nameRef = useRef();
  const studentIdRef = useRef();
  const majorRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // useRef를 이용한 유효성 검사 (빈 값 체크)
    if (!formData.name.trim()) {
      alert("이름을 입력해주세요.");
      nameRef.current.focus(); // 포커스 이동
      return;
    }
    if (!formData.studentId.trim()) {
      alert("학번을 입력해주세요.");
      studentIdRef.current.focus();
      return;
    }
    if (!formData.major.trim()) {
      alert("전공을 입력해주세요.");
      majorRef.current.focus();
      return;
    }

    // 데이터 전송
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      alert("학생이 등록되었습니다.");
      navigate("/list"); // 목록으로 이동
    } catch (error) {
      console.error("등록 실패:", error);
    }
  };

  return (
    <div>
      <h2>새 학생 등록</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">이름</label>
          <input
            type="text"
            className="form-control"
            name="name"
            value={formData.name}
            onChange={handleChange}
            ref={nameRef} // Ref 연결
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
            ref={studentIdRef}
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
            ref={majorRef}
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
        <button type="submit" className="btn btn-success">
          등록하기
        </button>
      </form>
    </div>
  );
}

export default Create;
