import { ref, onMounted, watchEffect } from "vue";

export function useFetchData(url) {
  const data = ref([]);
  const error = ref(null);
  const isLoading = ref(true);

  const fetchData = async () => {
    if (!url.value) return;

    isLoading.value = true;
    try {
      const response = await fetch(url.value);
      if (!response.ok) throw new Error("網路錯誤或無法取得資料");

      const json = await response.json();
      data.value = json.values ? json.values.slice(5) : [];
      console.log("Fetched data:", data.value);
    } catch (err) {
      console.error("資料讀取失敗", err);
      error.value = err.message;
    } finally {
      isLoading.value = false;
    }
  };

  // 在 onMounted 時執行 fetch，並監聽 url 變化
  onMounted(fetchData);
  watchEffect(fetchData);

  return { data, error, isLoading };
}
