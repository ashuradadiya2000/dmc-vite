import React, { useEffect, useMemo, useRef } from 'react';
import JoditEditor from 'jodit-react';

const TextEditorSection = ({ value = '', onChange, config = {}, placeholder = 'Start typing...' }) => {
  const editorRef = useRef(null);
  const lastValue = useRef(value);

  // ✅ Memoized config to prevent re-renders
  const editorConfig = useMemo(
    () => ({
      ...config,
      placeholder: value && value !== '<p><br></p>' ? '' : placeholder,
      showPlaceholder: true,
    }),
    [value, placeholder, config]
  );

  // ✅ Update external value only when needed
  const handleEditorChange = (newContent) => {
    lastValue.current = newContent;
  };

  const handleEditorBlur = () => {
    if (onChange) {
      onChange(lastValue.current);
    }
  };

  // ✅ Update editor content only when parent value changes externally (e.g. edit mode)
  useEffect(() => {
    const editor = editorRef.current?.editor;
    if (editor && value !== lastValue.current) {
      editor.value = value || '';
      lastValue.current = value;
    }
  }, [value]);

  return (
    <JoditEditor
      ref={editorRef}
      config={editorConfig}
      value={value} // initial value only
      onBlur={handleEditorBlur}
      onChange={handleEditorChange}
    />
  );
};

export default TextEditorSection;
