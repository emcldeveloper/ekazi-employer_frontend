const parseHtml = (html: string) =>
  new DOMParser().parseFromString(html, "text/html").body;

export const hasText = (html: string) => !!parseHtml(html).textContent?.trim();

// Some older articles are stored as plain text. Turn their lines into
// paragraphs, otherwise the rich text editor merges them into one.
export const toEditorHtml = (content: string) => {
  if (!content.trim() || parseHtml(content).children.length > 0) return content;

  return content
    .split(/\r?\n/)
    .filter((line) => line.trim())
    .map((line) => `<p>${line.trim()}</p>`)
    .join("");
};
