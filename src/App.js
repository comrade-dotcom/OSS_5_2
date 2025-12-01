import React from "react";
// 라우팅을 위한 핵심 컴포넌트들을 불러옵니다.
import { BrowserRouter, Routes, Route } from "react-router-dom";

// 페이지 컴포넌트들을 불러옵니다. (파일 경로가 정확해야 합니다)
import NavBar from "./components/NavBar";
import HomeList from "./components/HomeList"; // 목록 페이지
import Detail from "./components/Detail"; // 상세 페이지
import Create from "./components/Create"; // 생성 페이지
import Update from "./components/Update"; // 수정 페이지

function App() {
  return (
    // 1. BrowserRouter: 라우팅 기능을 활성화하는 최상위 부모입니다.
    <BrowserRouter>
      {/* 2. NavBar: 모든 페이지 상단에 고정되어 표시됩니다. */}
      <NavBar />

      {/* 컨텐츠 영역: Bootstrap 컨테이너로 감싸 여백을 줍니다. */}
      <div className="container mt-4">
        {/* 3. Routes: 현재 URL에 따라 적절한 컴포넌트 하나만 보여줍니다. */}
        <Routes>
          {/* 기본 경로(/)와 목록 경로(/list)는 목록 페이지를 보여줍니다. */}
          <Route path="/" element={<HomeList />} />
          <Route path="/list" element={<HomeList />} />

          {/* 생성 페이지 */}
          <Route path="/create" element={<Create />} />

          {/* 상세 페이지: :id 부분에 학생의 ID가 들어갑니다. (예: /detail/1) */}
          <Route path="/detail/:id" element={<Detail />} />

          {/* 수정 페이지: :id 부분에 학생의 ID가 들어갑니다. (예: /update/1) */}
          <Route path="/update/:id" element={<Update />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
