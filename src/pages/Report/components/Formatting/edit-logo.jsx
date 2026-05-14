import React, { useRef, useState } from 'react';
import { isArrayValid, updateReportSectionField, useClickOutside } from '../../../../helper';
import LogoSvg from '../../../../components/logo';
import { toast } from 'react-toastify';

const EditPageLogo = ({
  setActiveCoverSections,
  index,
  pageHeaderImage,
  setReportData,
  reportData
}) => {
  const dropdownRef = useRef(null);
  const [openModal, setOpenModal] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  // Initialize saved images from reportData
  const [savedImage, setSavedImage] = useState(
    reportData?.cover_page?.logo ? {
      data: reportData.cover_page.logo,
      name: 'cover_logo'
    } : null
  );

  const [savedHeaderImage, setSavedHeaderImage] = useState(
    reportData?.header?.logo ? {
      data: reportData.header.logo,
      name: 'header_logo'
    } : null
  );

  useClickOutside(dropdownRef, () => setOpenModal(false), openModal);

  // Image constraints
  const IMAGE_CONSTRAINTS = {
    maxSize: 200 * 1024, // 200KB
    maxWidth: 400,
    maxHeight: 200,
    allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif']
  };

  // Handle file validation and upload
  const handleFileUpload = (files) => {
    const validFiles = Array.from(files).filter(file => {
      // Check file type
      if (!IMAGE_CONSTRAINTS.allowedTypes.includes(file.type)) {
        toast.error(`Invalid file type: ${file.type}`);
        return false;
      }

      // Check file size
      if (file.size > IMAGE_CONSTRAINTS.maxSize) {
        toast.error(`File is too large (max ${IMAGE_CONSTRAINTS.maxSize / 1024}KB)`);
        return false;
      }

      return true;
    });

    // Process valid files
    validFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.src = e.target.result;

        img.onload = () => {
          if (img.width <= IMAGE_CONSTRAINTS.maxWidth && img.height <= IMAGE_CONSTRAINTS.maxHeight) {
            setUploadedImages(prev => [
              ...prev,
              {
                name: file.name,
                data: e.target.result,
                type: file.type,
                size: file.size,
                dimensions: { width: img.width, height: img.height }
              }
            ]);
          } else {
            toast.error(`Image dimensions should be within ${IMAGE_CONSTRAINTS.maxWidth}x${IMAGE_CONSTRAINTS.maxHeight}px.`);
          }
        };

        img.onerror = () => {
          toast.error('Error loading image');
        };
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      handleFileUpload(e.target.files);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      handleFileUpload(e.dataTransfer.files);
    }
  };

  const handleImageRemove = (idx) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== idx));
    if (selectedImage && uploadedImages[idx].name === selectedImage.name) {
      setSelectedImage(null);
    }
  };

  const handleSubmit = () => {
    if (!selectedImage) {
      toast.warning('Please select an image');
      return;
    }

    if (pageHeaderImage) {
      setSavedHeaderImage(selectedImage);
      updateReportData('header', 'logo', selectedImage.data);
    } else {
      setSavedImage(selectedImage);
      updateReportData('cover_page', 'logo', selectedImage.data);
    }

    setOpenModal(false);
    setSelectedImage(null);
  };

  const updateReportData = (parent, field, value) => {
    setReportData(prev => ({
      ...prev,
      [parent]: {
        ...prev[parent],
        [field]: value
      }
    }));

    if (pageHeaderImage) {
      setActiveCoverSections(prev => ({
        ...prev,
        [field]: value
      }));
    } else {
      setActiveCoverSections(prev =>
        prev.map((section, i) =>
          i === index ? updateReportSectionField({ ...section }, field, value) : section
        )
      );
    }
  };

  const handleUpdateSection = () => {
    setUploadedImages([]);
    setSelectedImage(null);
    setOpenModal(true);
  };

  const renderCurrentLogo = () => {
    if (pageHeaderImage) {
      return savedHeaderImage || reportData?.header?.logo ? (
        <img
          src={savedHeaderImage?.data || reportData?.header?.logo}
          className='uploaded-image'
          alt="Header logo"
        />
      ) : <LogoSvg />;
    } else {
      return savedImage || reportData?.cover_page?.logo ? (
        <img
          src={savedImage?.data || reportData?.cover_page?.logo}
          className='uploaded-image'
          alt="Cover logo"
        />
      ) : <LogoSvg />;
    }
  };

  return (
    <div className='image-card-section'>
      <div className='cover-logo'>
        <div className='section-remove-wrapper'>
          <div className='inner-block'>
            <span className='section-bar-title'>
              {pageHeaderImage ? 'Header Logo' : 'Cover Logo'}
            </span>
            <i
              className="ri-pencil-fill font-size-16"
              onClick={handleUpdateSection}
              title="Edit logo"
            />
          </div>
        </div>
        {renderCurrentLogo()}
      </div>

      {openModal && (
        <div className='image-uploader-dropdown min-280' ref={dropdownRef}>
          <div
            className='image-file-uploader'
            onDragOver={e => e.preventDefault()}
            onDrop={handleDrop}
          >
            <label htmlFor="image-card" className="form-label">
              <i className="ri-upload-2-line" />
              <span>
                Drag & drop or click to upload
                <br />
                <small>
                  Max {IMAGE_CONSTRAINTS.maxWidth}x{IMAGE_CONSTRAINTS.maxHeight}px,
                  {IMAGE_CONSTRAINTS.maxSize / 1024}KB
                </small>
              </span>
            </label>
            <input
              type="file"
              accept={IMAGE_CONSTRAINTS.allowedTypes.join(', ')}
              id="image-card"
              hidden
              onChange={handleFileChange}
              multiple
            />
          </div>

          {isArrayValid(uploadedImages) && (
            <div className='row g-2 mt-1 image-uploader-scroll'>
              {uploadedImages.map((item, idx) => (
                <div className='col-6' key={`${item.name}-${idx}`}>
                  <div
                    className={`attachment-card ${selectedImage?.name === item.name ? 'is_active' : ''}`}
                    onClick={() => setSelectedImage(selectedImage?.name === item.name ? null : item)}
                  >
                    {selectedImage?.name === item.name && (
                      <i className="selected-icon ri-checkbox-circle-fill" />
                    )}
                    <div className="file-thumbnail">
                      <img
                        src={item.data}
                        className='uploaded-image'
                        alt={item.name}
                        title={`${item.name} (${item.dimensions.width}x${item.dimensions.height}px)`}
                      />
                    </div>
                    <div className='action-btn'>
                      <button className="text-danger" onClick={() => handleImageRemove(idx)}>
                        <i className="ri-delete-bin-5-fill" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className='image-action-buttons'>
            <button
              className='btn btn-sm btn-primary'
              onClick={handleSubmit}
              disabled={!selectedImage}
            >
              Save
            </button>
            <button
              className='btn btn-sm btn-secondary'
              onClick={() => {
                setOpenModal(false);
                setSelectedImage(null);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EditPageLogo;