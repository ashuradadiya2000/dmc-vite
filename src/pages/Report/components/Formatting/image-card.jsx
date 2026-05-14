import React, { useEffect, useRef, useState } from 'react';
import { isArrayValid, updateReportSectionField, useClickOutside } from '../../../../helper';

const MAX_IMAGE_SIZE = 200 * 1024;

const ImageCard = ({ setActiveSections, activeSections, index, setSelectedKeys, selectedKeys }) => {
  const dropdownRef = useRef(null);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [openModalMap, setOpenModalMap] = useState(null);
  const [savedImage, setSavedImage] = useState(null);
  const [imageError, setImageError] = useState('');
  useClickOutside(dropdownRef, () => setOpenModalMap(false), openModalMap);

  const handleChangeFields = (name, value, inx) => {
    setActiveSections((prev) =>
      prev.map((section, i) =>
        i === inx ? updateReportSectionField({ ...section }, name, value) : section
      )
    );
  };

  const handleSubmit = (ind, showForMatch) => {
    setSavedImage(selectedImage);
    handleChangeFields('image', selectedImage?.data, index);
    setOpenModalMap(prev => ({ ...prev, [index]: false }))
    setSelectedImage(null);
    setSelectedKeys(prev =>
      prev?.map((section, i) =>
        i === ind ? { ...section, showClass: showForMatch } : section
      )
    );
  };

  const handleCloseModal = () => {
    setOpenModalMap(prev => ({ ...prev, [index]: false }))
    setSelectedImage(null);
  };

  const handleFileUpload = (files) => {
    let hasError = false;
    const validFiles = files.filter(file => {
      if (file.size > MAX_IMAGE_SIZE) {
        hasError = true;
        return false;
      }
      return true;
    });

    if (hasError) {
      setImageError('The file is too large. Try reducing its size to 100KB');
    } else {
      setImageError('');
    }

    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImages(prev => [...prev, { name: file.name, data: reader.result, type: file.type }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    handleFileUpload(files);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    handleFileUpload(files);
  };

  const handleImageRemove = (idx) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== idx));
  };

  useEffect(() => {
    if (selectedKeys[index]?.showClass === true) {
      setOpenModalMap(prev => ({ ...prev, [index]: true }));
    } else {
      setOpenModalMap(prev => ({ ...prev, [index]: false }));
    }
  }, [selectedKeys[index]?.showClass === true]);

  useEffect(() => {
    if (savedImage === null) {
      setSelectedKeys(prev =>
        prev?.map((section, i) =>
          i === index ? { ...section, showClass: false } : section
        )
      );
    }
  }, [savedImage]);

  return (
    <div className='image-card-section'>
      {savedImage ? (
        <div className='widget-setting-block text-center p-3'>
          <img src={savedImage?.data} className='uploaded-image' title={savedImage?.name} />
        </div>
      ) : activeSections[index]?.items?.image ?
        <div className='widget-setting-block text-center p-3'><img src={activeSections[index]?.items?.image ? activeSections[index]?.items?.image : ''} className='uploaded-image' /></div> : (!savedImage || selectedKeys[index]?.showClass === false) && (
          <div className='image-card-block' onClick={() => setOpenModalMap(prev => ({ ...prev, [index]: true }))}>
            <i className="ri-upload-2-line" />
            <span>Upload an image</span>
          </div>
        )}
      {openModalMap && openModalMap[index] === true ? (
        <div className='image-uploader-dropdown' ref={dropdownRef}>
          <div className='image-file-uploader' onDragOver={e => e.preventDefault()} onDrop={handleDrop}>
            <label htmlFor={`image-card-${index}`} className="form-label">
              <i className="ri-upload-2-line" />
              <span>Upload an image <br /><small>Max. {MAX_IMAGE_SIZE / 1024} KB</small></span>
            </label>
            <input
              type="file"
              accept="image/jpeg, image/jpg, image/png, image/gif"
              id={`image-card-${index}`}
              hidden
              onChange={handleFileChange}
            />
          </div>

          {isArrayValid(uploadedImages)?.length > 0 && (
            <div className='row g-2 mt-1 image-uploader-scroll'>
              {uploadedImages.map((item, idx) => {
                const isActive = selectedImage?.name === item.name;
                return (
                  <div className='col-6' key={idx}>
                    <div
                      className={`attachment-card ${isActive ? 'is_active' : ''}`}
                      onClick={() => setSelectedImage(isActive ? null : item)}
                    >
                      {isActive && <i className="selected-icon ri-checkbox-circle-fill" />}
                      <div className="file-thumbnail">
                        <img src={item.data} className='uploaded-image' title={item.name} />
                      </div>
                      <div className='action-btn'>
                        <button className="text-danger" onClick={() => handleImageRemove(idx)}>
                          <i className="ri-delete-bin-5-fill" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {imageError && <small className="text-danger">{imageError}</small>}
          <div className='image-action-buttons'>
            <button className='btn btn-sm btn-primary' onClick={() => handleSubmit(index, false)}>Save</button>
            <button className='btn btn-sm btn-secondary' onClick={handleCloseModal}>Cancel</button>
          </div>
        </div>
      ) : ''}
    </div>
  );
};

export default ImageCard;
