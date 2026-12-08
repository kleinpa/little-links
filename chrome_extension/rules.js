const defaultRules = [
  {
    regexp:
      /^https?:\/\/(?:(?:www|smile)\.)?amazon\.com\/(?:.*\/)?gp\/product\/([A-Z0-9]+).*/,
    substr: "https://amzn.com/$1",
  },
  {
    regexp:
      /^https?:\/\/(?:(?:www|smile)\.)?amazon\.com\/(?:.*\/)?dp\/([A-Z0-9]+).*/,
    substr: "https://amzn.com/$1",
  },
  {
    regexp: /^https?:\/\/stackoverflow\.com\/questions\/([0-9]+)(?:\/.*)?$/,
    substr: "https://stackoverflow.com/q/$1",
  },
  {
    regexp:
      /^https?:\/\/(?:(?:www|m)\.)?youtube\.com\/watch\?(?:.*&)?v=([a-zA-Z0-9_-]+).*/,
    substr: "https://youtu.be/$1",
  },
  {
    regexp: /^https?:\/\/youtu\.be\/([a-zA-Z0-9_-]+)[?#].*$/,
    substr: "https://youtu.be/$1",
  },
  {
    regexp:
      /^https?:\/\/(?:(?:www|old)\.)?reddit\.com\/r\/\w+\/comments\/(\w+)\/.*$/,
    substr: "https://redd.it/$1",
  },
  {
    regexp: /^https?:\/\/(?:www\.)?instagram\.com\/([^?#]+).*$/,
    substr: "https://instagr.am/$1",
  },
];

export function getRules() {
  return defaultRules;
}

export function shorten(text) {
  for (const { regexp, substr } of getRules()) {
    text = text.replace(regexp, substr);
  }
  return text;
}
