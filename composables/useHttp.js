const fetch = async (url, params) => {
  try {
    const {
      public: { apiBase, apiValue },
      apiSecret,
    } = useRuntimeConfig();
    const reqUrl = apiBase + url;
    const resProxyApi = `/api/proxy?url=${reqUrl}`;
    let customHeaders = {
      [apiValue]: apiSecret,
    };
    // if (import.meta.server) {
    //   customHeaders = {
    //     [apiValue]: apiSecret,
    //   };
    // }
    const { data, error } = await useFetch(reqUrl, {
      ...params,
      headers: customHeaders,
    });
    const result = data.value;
    if (error.value) {
      if (import.meta.client) {
        console.log("獲取value失敗");
        return Promise.reject(error.value);
      }

      if (result.Status === "Fail") {
        throw createError({
          statusCode: 500,
          message: error.value?.message || "服務器錯誤",
        });
      }
    }
    return result;
  } catch (error) {
    console.error(error);
    return Promise.reject(error);
  }
};

export default new (class Http {
  get(url, params) {
    return fetch(url, { method: "get", params });
  }

  post(url, params) {
    return fetch(url, { method: "post", params });
  }

  put(url, body) {
    return fetch(url, { method: "put", body });
  }

  delete(url, body) {
    return fetch(url, { method: "delete", body });
  }
})();
