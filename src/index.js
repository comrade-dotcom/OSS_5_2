import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
// Bootstrap CSS 임포트 (설치했다면)
import "bootstrap/dist/css/bootstrap.min.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  // React.StrictMode는 개발 중 에러를 잘 잡기 위해 켜두는 게 좋습니다.
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
