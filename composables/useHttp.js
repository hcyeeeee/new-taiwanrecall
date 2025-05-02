const fetch = async (url, params) => {
  try {
    const {
      public: { apiBase, apiKeyName, apiKeyValue },
    } = useRuntimeConfig();

    const reqUrl = apiBase.endsWith("/") ? apiBase + url : apiBase + "/" + url;

    const headers = {
      [apiKeyName]: apiKeyValue,
    };

    // ✅ 加在這裡
    const query = new URLSearchParams(params).toString();
    const fullUrl = `${reqUrl}?${query}`;

    console.log("🧪 最終請求 URL：", fullUrl);
    console.log("🔑 headers", headers);

    const { data, error } = await useFetch(fullUrl, {
      method: "GET",
      headers,
    });

    if (error.value) {
      console.error("❌ Fetch 錯誤", error.value);
      return Promise.reject(error.value);
    }

    return data.value;
  } catch (error) {
    console.error("❌ 發生錯誤", error);
    return Promise.reject(error);
  }
};
