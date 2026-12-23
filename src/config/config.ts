export const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const siteUrl = "https://leoplayground.github.io" + prefix;
export const asset = (name: string) => prefix + "/images/portfolio/" + name;
