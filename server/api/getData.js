// server/api/getData.js
export default defineEventHandler(async () => {
  try {
    const res = await fetch(
      "https://melect-api.ftvnews.com.tw/Tickets/ftvelect.json?t=" + Date.now()
    ); // 把這裡換成你的 API
    const data = await res.json();
    return data;
  } catch (error) {
    console.error("Proxy API 錯誤:", error);
    return { error: "後端抓資料失敗" };
  }
});
