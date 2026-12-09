export const HASHTAG_REGEX = /(?<![\p{L}\p{N}_&])#([\p{L}\p{N}_]+)/gu;

export const getHashtags = (text: string) =>
  Array.from(text.matchAll(HASHTAG_REGEX), (match) => match[1].toLowerCase());

export const getHashtagPath = (tag: string) =>
  `/?tag=${encodeURIComponent(tag.toLowerCase())}`;
