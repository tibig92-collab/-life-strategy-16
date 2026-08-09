import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Life Strategy 16",
    short_name: "L16",
    description: "내가 원하는 삶의 형태를 측정하는 선택형 검사",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f5f8",
    theme_color: "#5056e6",
    lang: "ko-KR",
  };
}
