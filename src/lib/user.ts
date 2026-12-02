export const getUsername = (email: string) => email.split("@")[0];

export const getWebsiteHref = (website: string) => {
  const trimmedWebsite = website.trim();
  const candidate = /^https?:\/\//i.test(trimmedWebsite)
    ? trimmedWebsite
    : `https://${trimmedWebsite}`;

  try {
    const url = new URL(candidate);
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
};
