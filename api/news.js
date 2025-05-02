const useGetTags = ({ page, sp, cate }) => {
  return useHttp.get("FtvGetNewsWebV3.aspx", {
    page,
    sp,
    cate,
  });
};

export { useGetTags };
