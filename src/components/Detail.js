import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const API_URL = "https://6909b38e2d902d0651b4d179.mockapi.io/stu";

function Detail() {
  const { id } = useParams(); // URL 파라미터에서 ID 가져오기
  const [student, setStudent] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/${id}`)
      .then((res) => res.json())
      .then((data) => setStudent(data));
  }, [id]);

  if (!student) return <div>데이터를 불러오는 중입니다...</div>;

  return (
    <div className="card">
      <div className="card-header">학생 상세 정보</div>
      <div className="card-body">
        <h5 className="card-title">이름: {student.name}</h5>
        <p className="card-text">학번: {student.studentId}</p>
        <p className="card-text">전공: {student.major}</p>
        <p className="card-text">학년: {student.grade}</p>

        <Link to="/list" className="btn btn-secondary">
          목록으로
        </Link>
        <Link to={`/update/${student.id}`} className="btn btn-warning ms-2">
          수정하기
        </Link>
      </div>
    </div>
  );
}

export default Detail;
