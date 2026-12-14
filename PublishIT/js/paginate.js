// Split paragraphs into pages that fit the page box on THIS screen.
// The browser measures: we fill a hidden page until the text no longer fits.
//
// A page is a list of pieces: { para, startWord, words, text, isStart }
// (a long paragraph can continue on the next page, then isStart is false).

export function paginate(paragraphs, box) {
  const pages = [];
  let page = [];
  box.replaceChildren();

  const fits = () => box.scrollHeight <= box.clientHeight;

  function closePage() {
    pages.push(page);
    page = [];
    box.replaceChildren();
  }

  paragraphs.forEach((paragraph, para) => {
    const words = paragraph.split(/\s+/).filter(Boolean);
    let start = 0;

    while (start < words.length) {
      const p = document.createElement("p");
      box.append(p);

      // Largest number of words (from `start`) that still fits: binary search
      let low = 0;
      let high = words.length - start;
      while (low < high) {
        const middle = Math.ceil((low + high) / 2);
        p.textContent = words.slice(start, start + middle).join(" ");
        if (fits()) low = middle;
        else high = middle - 1;
      }

      if (low === 0 && page.length > 0) {
        // Not even one word fits under the text already on this page
        p.remove();
        closePage();
        continue;
      }

      const count = Math.max(low, 1); // an empty page always takes at least one word
      p.textContent = words.slice(start, start + count).join(" ");
      page.push({ para, startWord: start, words: count, text: p.textContent, isStart: start === 0 });
      start += count;

      if (start < words.length) closePage(); // the paragraph continues on the next page
    }
  });

  if (page.length > 0) pages.push(page);
  box.replaceChildren();
  return pages;
}
