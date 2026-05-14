import React, { useState } from 'react'
import { isArrayValid } from '../../../../helper';
import { DownloadIcon } from '../../../../components/icons/icons';

const ManualUrl = () => {
  const [seoUrl, setSeourl] = useState(null);
  const [tagsUrl, setTagsUrl] = useState([]);
  const [urlError, setUrlError] = useState(null);

  const handleInputChangeUrl = (e) => {
    const value = e.target.value.trim();
    setSeourl(value)
    // if (value) {
    //   setSeourl(value.startsWith('http://') || value.startsWith('https://') ? value : `https://${value}`);
    // } else {
    //   setSeourl('');
    // }
  };

  const addTag = (value) => {
    if (value.trim() && !tagsUrl.includes(value)) {
      setTagsUrl((prevTags) => [...prevTags, value.trim()]);
      setSeourl('');
    }
  };

  const handleFocusOut = (e) => addTag(e.target.value);

  const handleKeyDown = (e) => {
    const selectionStart = e.target.selectionStart;
    const selectionEnd = e.target.selectionEnd;
    const currentValue = seoUrl;

    if (e.keyCode === 8 || e.keyCode === 46) {
      e.preventDefault();

      if (selectionStart === 0 && selectionEnd === currentValue.length) {
        setSeourl('');
      } else if (selectionStart !== selectionEnd) {
        const updatedValue = currentValue.slice(0, selectionStart) + currentValue.slice(selectionEnd);
        setSeourl(updatedValue);
      } else if (selectionStart > 0) {
        const updatedValue = currentValue.slice(0, selectionStart - 1) + currentValue.slice(selectionEnd);
        setSeourl(updatedValue);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      addTag(seoUrl);
    }
  };

  const removeTag = (index) => {
    setTagsUrl((prevTags) => prevTags.filter((_, idx) => idx !== index));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();

      reader.onload = (e) => {
        const fileContent = e.target.result;
        const rows = fileContent.split("\n").map((row) => row.replace(/\r$/, "").trim());
        const validUrls = rows.filter((url) => url.startsWith("https://") || url.startsWith("http://"));
        const invalidUrls = rows.filter((url) => !validUrls.includes(url));

        if (invalidUrls.length > 0) {
          setUrlError('Please enter a valid URL');
          setTagsUrl([]);
        } else {
          setUrlError(null);
          setTagsUrl(validUrls);
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className='manual-url-block'>
      <div className='form-group'>
        <label className="form-label">page you'd like to optimize</label>
        <div className="manual-url-group">
          <div className="seo-manual-url">
            {tagsUrl?.length > 0 && isArrayValid(tagsUrl)?.map((el, index) => (
              <span className="tag-url">
                {el}
                <span className="close" onClick={() => removeTag(index)}>&times;</span>
              </span>
            ))}
            <input
              type='text'
              value={seoUrl}
              onBlur={handleFocusOut}
              onChange={handleInputChangeUrl}
              onKeyDown={handleKeyDown}
              placeholder="https://www.demo.com"
              className="form-control"
              required
            />
          </div>
        </div>
        {urlError && <small className="text-danger">{urlError}</small>}
      </div>
      <div className="or-text"><span>OR</span></div>
      <div className='csv-file-block'>
        <label className="form-label">CSV file Format</label>
        <div className='csvfile-input'>
          <label htmlFor="csvfile" className='btn btn-green btn-sm'>
            <DownloadIcon fillColor="#ffffff" /> Import form CSV
          </label>
          <input
            type="file"
            id="csvfile"
            className="form-control"
            accept=".csv"
            hidden
            onChange={handleFileChange}
          />
        </div>
      </div>
    </div>
  )
}

export default ManualUrl
