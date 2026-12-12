
function convertMarkdown() {
  let markdown = document.getElementById("markdown-input").value;

  return markdown
    // Headings
    .replace(/^[ \t]*### (.*)$/gm, "<h3>$1</h3>")
    .replace(/^[ \t]*## (.*)$/gm, "<h2>$1</h2>")
    .replace(/^[ \t]*# (.*)$/gm, "<h1>$1</h1>")

    // Blockquotes
    .replace(/^[ \t]*> (.*)$/gm, "<blockquote>$1</blockquote>")

    // Bold text
    .replace(/\*\*(.+?)\*\*(?!\*)/g, "<strong>$1</strong>")
    .replace(/__(.+?)__(?!_)/g, "<strong>$1</strong>")

    // Italic text
    .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
    .replace(/_([^_\n]+)_/g, "<em>$1</em>")

    // Images
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">')

    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')

    // Remove line breaks
    .replace(/\r?\n/g, "");
}

document.getElementById("markdown-input").addEventListener("input", function () {
  const html = convertMarkdown();

  document.getElementById("html-output").textContent = html;

  document.getElementById("preview").innerHTML = html;
});
