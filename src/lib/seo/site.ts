/** Facts about the site shared by metadata, JSON-LD and llms.txt. */
export const SITE_URL = "https://www.droneviet.vn";
export const SITE_NAME = "Drone Việt";
/** Other ways people write the brand, so Google treats "droneviet" as this site's name and not a typo. */
export const SITE_ALTERNATE_NAMES = ["DroneViet", "droneviet.vn", "Drone Viet"];
/** The Drone Việt shop on Shopee. */
export const SHOPEE_URL = "https://shopee.vn/droneviet.vn";
/** Official profiles of the business, listed as `sameAs` so search engines join them into one entity. */
export const SITE_PROFILES = [
  "https://maps.google.com/?cid=25266964215995467", // Google Business Profile "DroneViet.vn"
  SHOPEE_URL,
];
export const SITE_SUMMARY =
  "Drone Việt cung cấp giải pháp drone (flycam) trọn bộ cho giáo dục tại Việt Nam, dành cho cấp 1, 2, 3, đại học, trường quốc tế và trung tâm STEAM: combo thiết bị cho lớp học, drone và linh kiện, giáo trình theo cấp học, workshop trải nghiệm, hướng dẫn giấy phép và cấp phép bay, cùng trình bay mô phỏng miễn phí trên trình duyệt.";

export const absolute = (path: string) => `${SITE_URL}${path}`;
export const zaloLink = (zalo: string | null) => (zalo ? `https://zalo.me/${zalo}` : null);
