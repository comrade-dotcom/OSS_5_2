import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const API_URL = "https://6909b38e2d902d0651b4d179.mockapi.io/stu";

function HomeList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  // 데이터 불러오기
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  // 삭제 기능
  const handleDelete = async (id) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;

    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      setStudents(students.filter((student) => student.id !== id));
    } catch (error) {
      console.error("삭제 실패:", error);
    }
  };

  if (loading) return <div>로딩 중...</div>;

  return (
    <div>
      <h2 className="mb-4">학생 목록</h2>
      <Link to="/create" className="btn btn-primary mb-3">
        새 학생 추가
      </Link>

      <table className="table table-striped table-hover">
        <thead className="table-dark">
          <tr>
            <th>이름</th>
            <th>학번</th>
            <th>전공</th>
            <th>학년</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.studentId}</td>
              <td>{student.major}</td>
              <td>{student.grade}</td>
              <td>
                <Link
                  to={`/detail/${student.id}`}
                  className="btn btn-info btn-sm me-2"
                >
                  상세
                </Link>
                <Link
                  to={`/update/${student.id}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  수정
                </Link>
                <button
                  onClick={() => handleDelete(student.id)}
                  className="btn btn-danger btn-sm"
                >
                  삭제
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default HomeList;
