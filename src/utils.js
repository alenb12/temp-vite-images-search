import axios from "axios";

const customFetch = axios.create({
  baseURL: "https://api.unsplash.com",
  // headers: {
  //   "Accept-Version": "v1",
  //   Authorization: "Client-ID OmkfqrB_Xt3BAq-RuTeMJbBs03HF-8oSqHJkSA3Bdwg",
  // },
});

export default customFetch;
