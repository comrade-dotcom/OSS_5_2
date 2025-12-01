// src/components/Pages/ShowList.js

import React, { useState, useEffect, useCallback } from "react";
// ⭐ Bootstrap JS 기능(모달 제어 등)을 사용하려면 별도로 설치 후 import 해야 합니다.
// 예시: import { Modal } from 'bootstrap'; (만약 react-bootstrap이 아닌 순수 bootstrap을 사용한다면)

// API 주소 (원본 코드에서 가져옴)
const API_URL = "https://6909b38e2d902d0651b4d179.mockapi.io/stu";

/**
 * 테이블 행(Row) 하나를 렌더링하는 작은 컴포넌트
 */
const StudentListItem = ({ student, onEdit, onDelete }) => (
  <tr>
    <td>{student.name}</td>
    <td>{student.studentId}</td>
    <td>{student.major}</td>
    <td>{student.grade}</td>
    <td>
      <button
        className="edit-btn btn btn-warning btn-sm me-2"
        onClick={() => onEdit(student)} // 수정 버튼 클릭 시 해당 학생 데이터 전달
      >
        수정
      </button>
      <button
        className="delete-btn btn btn-danger btn-sm"
        onClick={() => onDelete(student.id)} // 삭제 버튼 클릭 시 ID 전달
      >
        삭제
      </button>
    </td>
  </tr>
);

/**
 * 학생 추가/수정 모달 컴포넌트 (HTML 구조만 가져옴. 실제 모달 로직은 ShowList에서 처리)
 * 폼 필드들을 React의 상태로 제어해야 합니다 (Controlled Component).
 */
const StudentModal = ({ currentStudent, isModalOpen, onClose, onSubmit }) => {
  // 폼 입력 상태 정의
  const [formData, setFormData] = useState({
    id: "", // 숨겨진 ID
    name: "",
    studentId: "",
    major: "",
    grade: 1,
  });

  // currentStudent (수정 데이터)가 바뀔 때마다 폼 상태를 업데이트
  useEffect(() => {
    if (currentStudent) {
      setFormData({
        id: currentStudent.id || "",
        name: currentStudent.name || "",
        studentId: currentStudent.studentId || "",
        major: currentStudent.major || "",
        grade: currentStudent.grade || 1,
      });
    } else {
      // 새로운 학생 추가 모드일 때 폼 초기화
      setFormData({ id: "", name: "", studentId: "", major: "", grade: 1 });
    }
  }, [currentStudent]);

  // 입력 필드 변경 핸들러
  const handleChange = (e) => {
    const { id, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === "number" ? parseInt(value, 10) : value,
    }));
  };

  // 폼 제출 핸들러
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  // 모달 제목 결정
  const modalTitle = formData.id ? "학생 정보 수정" : "새 학생 추가";

  // ⭐ 모달 제어 (Bootstrap JS를 직접 다루는 부분)
  useEffect(() => {
    // Bootstrap 모달 객체를 참조
    const modalEl = document.getElementById("studentModal");
    const bsModal = window.bootstrap
      ? new window.bootstrap.Modal(modalEl)
      : null;

    if (bsModal) {
      if (isModalOpen) {
        bsModal.show();
      } else {
        bsModal.hide();
      }
    }

    // cleanup 함수 (모달이 닫힐 때 React 상태도 업데이트)
    const handleHidden = () => {
      if (onClose) onClose();
    };

    modalEl.addEventListener("hidden.bs.modal", handleHidden);

    return () => {
      modalEl.removeEventListener("hidden.bs.modal", handleHidden);
    };
  }, [isModalOpen, onClose]);

  return (
    <div
      className="modal fade"
      tabIndex="-1"
      id="studentModal"
      aria-labelledby="modal-title"
      aria-hidden="true"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="modal-title">
              {modalTitle}
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <form id="student-form" onSubmit={handleSubmit}>
            <div className="modal-body">
              <input type="hidden" id="id" value={formData.id} readOnly />{" "}
              {/* ID는 숨겨진 필드로 사용 */}
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  이름:
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="studentId" className="form-label">
                  학번:
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="major" className="form-label">
                  전공:
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="major"
                  value={formData.major}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="grade" className="form-label">
                  학년:
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  min="1"
                  max="5"
                  required
                />
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                닫기
              </button>
              <button type="submit" className="btn btn-primary">
                저장
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

/**
 * 메인 CRUD 컴포넌트
 */
function ShowList() {
  // 데이터 상태 관리
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // 모달 상태 관리 (열림/닫힘 및 수정할 학생 데이터)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [studentToEdit, setStudentToEdit] = useState(null); // 수정할 학생 데이터 (null이면 추가 모드)

  // -----------------------------------------------------
  // 2. READ (데이터 읽기 및 표시)
  // -----------------------------------------------------
  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("네트워크 응답 오류");
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("데이터 로딩 실패:", error);
    } finally {
      setLoading(false);
    }
  }, []); // 의존성 배열이 비어 있으므로 컴포넌트가 마운트될 때 한 번만 생성됨

  // 컴포넌트 마운트 시 데이터 로딩 (기존의 DOMContentLoaded 역할)
  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // -----------------------------------------------------
  // 4. CREATE / UPDATE (생성 / 수정)
  // -----------------------------------------------------
  const handleModalSubmit = async (studentData) => {
    const isUpdate = studentData.id;
    const url = isUpdate ? `${API_URL}/${studentData.id}` : API_URL;
    const method = isUpdate ? "PUT" : "POST";

    // PUT/POST 시 불필요한 id 필드 제거 (mockapi.io는 id를 body에 포함하지 않는 것이 일반적)
    const { id, ...dataToSend } = studentData;

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataToSend),
      });

      if (!response.ok) throw new Error("데이터 저장 실패");

      setIsModalOpen(false); // 모달 닫기
      fetchStudents(); // 목록 새로고침
    } catch (error) {
      console.error("데이터 저장 실패:", error);
    }
  };

  // -----------------------------------------------------
  // 5. DELETE (삭제)
  // -----------------------------------------------------
  const handleDelete = async (id) => {
    if (!window.confirm("정말 이 학생의 정보를 삭제하시겠습니까?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("데이터 삭제 실패");

      // 화면에서 즉시 삭제 (API 재호출 대신 상태 직접 업데이트)
      setStudents((prev) => prev.filter((student) => student.id !== id));
    } catch (error) {
      console.error("데이터 삭제 실패:", error);
    }
  };

  // -----------------------------------------------------
  // 6. 이벤트 핸들러 (모달 관련)
  // -----------------------------------------------------

  // '새 학생 추가' 버튼 클릭 핸들러
  const handleAddClick = () => {
    setStudentToEdit(null); // 추가 모드
    setIsModalOpen(true); // 모달 열기
  };

  // '수정' 버튼 클릭 핸들러
  const handleEditClick = (student) => {
    setStudentToEdit(student); // 수정할 학생 데이터 설정
    setIsModalOpen(true); // 모달 열기
  };

  // 모달 닫기 핸들러 (Modal 컴포넌트에서 호출되어 상태 업데이트)
  const handleModalClose = () => {
    setIsModalOpen(false);
    setStudentToEdit(null); // 수정 상태 초기화
  };

  // JSX 반환 (기존 HTML <body> 내부 내용을 JSX로 변환)
  return (
    <div className="container">
      {/* <h1>학생 관리 시스템 (AJAX)</h1> // index.html의 body 클래스를 container로 옮김 */}

      <button
        type="button"
        className="btn btn-primary"
        onClick={handleAddClick} // React 이벤트 핸들러
      >
        새 학생 추가
      </button>

      <section id="list-section">
        <h2>학생 목록</h2>

        {loading && <p>데이터를 로딩 중입니다...</p>}
        {!loading && students.length === 0 && <p>등록된 학생이 없습니다.</p>}

        <table className="table table-striped table-hover" id="student-table">
          <thead className="table-dark">
            <tr>
              <th>이름</th>
              <th>학번</th>
              <th>전공</th>
              <th>학년</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody id="student-list">
            {/* Array.map()을 사용하여 리스트 렌더링 */}
            {students.map((student) => (
              <StudentListItem
                key={student.id} // ⭐ 필수: 고유한 key prop 사용
                student={student}
                onEdit={handleEditClick}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>
      </section>

      {/* 모달 컴포넌트 렌더링 */}
      <StudentModal
        currentStudent={studentToEdit} // 수정 데이터 전달
        isModalOpen={isModalOpen}
        onClose={handleModalClose}
        onSubmit={handleModalSubmit}
      />
    </div>
  );
}

export default ShowList;
