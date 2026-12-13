// Vercel 배포 전 Render URL로 교체한다.
// 예: https://gachi-galae-api.onrender.com
// 로컬: http://127.0.0.1:8000
// 필요한 키 전체 목록 → docs/KEYS.md
window.APP_CONFIG = {
  // Vercel에서는 같은 주소의 /api로 부르고 vercel.json이 Render로 넘긴다 (새 화면과 같은 방식, CORS 설정과 무관)
  API_BASE_URL: location.hostname.endsWith(".vercel.app")
    ? `${location.origin}/api`
    : "https://baf60081-team9-1.onrender.com",
  // 새 화면(web/) 주소. qr.html?room=번호 의 QR이 이 주소의 모임방으로 간다
  WEB_APP_URL: "https://baf-60086-team1.vercel.app",
};
