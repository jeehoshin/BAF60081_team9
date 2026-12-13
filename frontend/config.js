// Vercel 배포 전 Render URL로 교체한다.
// 예: https://gachi-galae-api.onrender.com
// 로컬: http://127.0.0.1:8000
// 필요한 키 전체 목록 → docs/KEYS.md
window.APP_CONFIG = {
  API_BASE_URL: "https://baf60081-team9-1.onrender.com",
  // 새 화면(web/) 주소. qr.html?room=번호 의 QR이 이 주소의 모임방으로 간다
  WEB_APP_URL: "https://baf-60086-team1.vercel.app",
};
