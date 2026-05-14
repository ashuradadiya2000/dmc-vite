import { useState } from "react";
import { GridViewIcon, ListViewIcon } from "../../components/icons/icons";

export const tabItems = [
  { key: 'my_note', label: 'My Notes' },
  { key: 'project_note', label: 'Project related notes' }
];

export const GridItems = [
  { key: 'grid', icons: <GridViewIcon /> },
  { key: 'list', icons: <ListViewIcon /> }
];

export const LabelColors = ["#805CCF", "#00A355", "#F92809", "#CFA35C", "#5CCFBC", "#CF5CA7", "#926E40", "#7F4092", "#39D56A", "#982BFF", "#1C73E7", "#F57C00", "#A0C334", "#ff5b00", "#eea604", "#BA68C8", "#87ef53", "#1e2dcb"]

export const CommentMessage = ({ comment = "", onClick, maxLength }) => {
  const [expanded, setExpanded] = useState(false);

  // Convert HTML to plain text for length checking
  const plainText = comment.replace(/<[^>]*>/g, "").trim();
  const isLong = plainText.length > maxLength;

  // Slice HTML safely (not plain text, keep formatting)
  const shortHTML = (() => {
    if (!isLong) return comment;
    // Get first maxLength visible characters (approximate)
    const div = document.createElement("div");
    div.innerHTML = comment;
    let charCount = 0;
    let truncated = "";

    const walkNodes = (node) => {
      for (let child of node.childNodes) {
        if (charCount >= maxLength) break;
        if (child.nodeType === Node.TEXT_NODE) {
          const remaining = maxLength - charCount;
          if (child.textContent.length > remaining) {
            truncated += child.textContent.slice(0, remaining);
            charCount = maxLength;
            break;
          } else {
            truncated += child.textContent;
            charCount += child.textContent.length;
          }
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          truncated += `<${child.nodeName.toLowerCase()}${[...child.attributes]
            .map((a) => ` ${a.name}="${a.value}"`)
            .join("")}>`;
          walkNodes(child);
          truncated += `</${child.nodeName.toLowerCase()}>`;
        }
      }
    };

    walkNodes(div);
    return truncated;
  })();

  return (
    <div className="comment-message-text">
      <div className="comment-message" dangerouslySetInnerHTML={{ __html: expanded ? comment : shortHTML, }}></div>
      {isLong && (
        <span
          onClick={onClick}
          style={{
            color: "#007bff",
            cursor: "pointer",
            fontWeight: "500",
            marginTop: "4px",
            display: "inline-block",
          }}
        >
          {expanded ? "Read Less" : "Read More"}
        </span>
      )}
    </div>
  );
};