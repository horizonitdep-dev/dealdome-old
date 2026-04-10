export const adQueries = {
  adKeyword: {
    key: "ad-keyword",
    endpoint: "/ad/keyword/:keyword",
  },
  getLiveAds: {
    key: "get-live-ads",
    endpoint: "/ad",
  },
  adsByCategory: {
    key: "ads-by-category",
    endpoint: "/ad",
  },
  filterAds: {
    key: "filter-ads",
    endpoint: "/ad/filter",
  },
  getAdById: {
    key: "get-ad-by-id",
    endpoint: "/ad/:id",
  },
  updateAd: {
    key: "update-ad",
    endpoint: "/ad/:id",
  },
  searchAds: {
    key: "search-ads",
    endpoint: "/ad",
  },
  postAd: {
    key: "post-ad",
    endpoint: "/ad",
  },
};
