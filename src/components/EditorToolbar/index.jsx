
export const copyStringToClipboard = function (str) {
  var el = document.createElement("textarea");
  el.value = str;
  el.setAttribute("readonly", "");
  el.style = { position: "absolute", left: "-9999px" };
  document.body.appendChild(el);
  el.select();
  document.execCommand("copy");
  document.body.removeChild(el);
};

export const facilityMergeFields = [
  "FacilityNumber",
  "FacilityName",
  "Address",
  "MapCategory",
  "Latitude",
  "Longitude",
  "ReceivingPlant",
  "TrunkLine",
  "SiteElevation",
];
export const inspectionMergeFields = ["InspectionCompleteDate", "InspectionEventType"];
export const createOptionGroupElement = (mergeFields, optionGrouplabel) => {
  let optionGroupElement = document.createElement("optgroup");
  optionGroupElement.setAttribute("label", optionGrouplabel);
  for (let index = 0; index < mergeFields.length; index++) {
    let optionElement = document.createElement("option");
    optionElement.setAttribute("class", "merge-field-select-option");
    optionElement.setAttribute("value", mergeFields[index]);
    optionElement.text = mergeFields[index];
    optionGroupElement.appendChild(optionElement);
  }
  return optionGroupElement;
};

// 🎯 Common Buttons
export const defaultButtons = ["undo", "redo", "|", "bold", "strikethrough", "underline", "italic", "|", "superscript", "subscript", "|", "align", "ul", "ol", "outdent", "indent", "|", "font", "fontsize", "lineHeight", "brush", "paragraph", "|", "image", "link", "table", "|", "hr", "eraser", "|", "fullsize", "selectall", "|", "source",];

export const reportButtons = ["undo", "redo", "|", "bold", "strikethrough", "underline", "italic", "|", "align", "|", "ul", "ol", "indent", "|", "font", "fontsize", "lineHeight", "brush", "paragraph", "|", "image", "link", "table", "selectall", "|",];

export const leadButtons = ["bold", "underline", "italic", "ul", "ol", "fontsize", "brush", "image", "link"];

// 🎯 Base Config
const baseConfig = {
  readonly: false,
  toolbar: true,
  spellcheck: true,
  language: "en",
  addNewLine: false,
  toolbarButtonSize: "medium",
  toolbarAdaptive: false,
  showCharsCounter: true,
  showWordsCounter: true,
  showXPathInStatusbar: false,
  askBeforePasteHTML: false,
  askBeforePasteFromWord: false,
  uploader: { insertImageAsBase64URI: true },
  statusbar: false,
};

// 🎯 Editor Variants
export const EditorConfig = {
  ...baseConfig,
  showPlaceholder: false,
  buttons: defaultButtons,
  height: 500,
};

export const ReportEditorConfig = {
  ...baseConfig,
  placeholder: "Type something here...",
  showPlaceholder: true,
  buttons: reportButtons,
  height: 50,
};

export const CommentEditorConfig = {
  ...baseConfig,
  // placeholder: 'Type your answer here..',
  showPlaceholder: true,
  buttons: ["undo", "redo", "|", "bold", "strikethrough", "underline", "italic", "|", "align", "|", "ul", "ol", "indent", "|", "font", "fontsize", "lineHeight", "brush", "paragraph"],
  height: 300,
};

export const LeadEditorConfig = {
  ...baseConfig,
  placeholder: "Write a note...",
  showPlaceholder: true,
  buttons: leadButtons,
  allowResizeY: false,
  allowResizeX: false,
  height: 60,
};