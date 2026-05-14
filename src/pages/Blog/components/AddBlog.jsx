import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import SearchSelect from '../../../components/select';
import { Addblogs, BlogCategories, BlogProjectList } from '../../../services/cms-blog';
import { useNavigate } from 'react-router-dom';
import DatePicker from 'react-multi-date-picker';
import { BlogAuthorsList } from '../../../services/blog-author';
import "jodit";
import JoditEditor from "jodit-react";
import { EditorConfig } from '../../../components/EditorToolbar';
import { errorToast, generateSlug, getFaviconUrl, isArrayValid } from '../../../helper';
import SelectOrCreateCategory from './SelectOrCreateCategory';
import { PostType } from './data';

const AddBlogModal = () => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [projects, setProjects] = useState([]);
  const [authorList, setAuthorList] = useState([]);
  const [selectAuthor, setSelectAuthor] = useState([]);
  const [selectProject, setSelectProject] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectCategories, setSelectCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [selectPost, setSelectPost] = useState([]);
  const [dateList, setDateList] = useState('');
  const [draft, setDraft] = useState(false);
  const [textareaList, setTextareaList] = useState('');
  const [metaTitle, setMetaTitle] = useState(null);
  const [uplodeImage, setUplodeImage] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [fileUplode, setFileUplode] = useState(null);
  const [addBlock, setAddBlock] = useState({
    project_id: null,
    author_id: null,
    title: null,
    slug: null,
    meta_title: null,
    meta_desc: null,
    image: null,
    description: null,
    added_date: null,
    category: null,
    post_type: null,
    errors: null,
  });
  const BlogAllCategories = async (item) => {
    try {
      setSelectCategories([]);
      setCategoriesLoading(true);
      const { data, status } = await BlogCategories(item?.id);
      if (status === 200) {
        const dataList = isArrayValid(data?.data)?.map(option => ({
          value: option?.toLowerCase(),
          label: option
        }));
        setCategories(dataList);
      }
      setCategoriesLoading(false);
    } catch (error) {
      setCategoriesLoading(false);

      errorToast(error);
    }
  };

  const handleAddblog = async () => {
    try {
      const maxSize = 2 * 1024 * 1024;
      let error = {};
      if (selectProject?.id === '' || selectProject?.id === null || selectProject?.id === undefined) {
        error.project_id = 'Please fill this required field!';
      }
      if (selectAuthor?.id === '' || selectAuthor?.id === null || selectAuthor?.id === undefined) {
        error.author_id = 'Please fill this required field!';
      }
      if (addBlock?.title === '' || addBlock?.title === null || addBlock?.title === undefined) {
        error.title = 'The title must not be greater than 150 characters.';
      }
      if (!addBlock?.title && metaTitle === '' || !addBlock?.title && metaTitle === null || !addBlock?.title && metaTitle === undefined) {
        error.meta_title = 'The meta title must not be greater than 150 characters.';
      }
      if (selectCategories?.value === '' || selectCategories?.value === null || selectCategories?.value === undefined) {
        if (selectPost?.value !== 'resource') {
          error.category = 'Please fill this required field!';
        }
      }
      if (selectPost?.value === '' || selectPost?.value === null || selectPost?.value === undefined) {
        error.post_type = 'Please fill this required field!';
      }
      if (!fileUplode || !fileUplode[0] || fileUplode[0].size > maxSize) {
        if (selectPost?.value === 'blogs') {
          error.image = 'Please upload a file smaller than 2 MB';
          toast.error('Please upload a file smaller than 2 MB');
        }
      }
      if (textareaList === '' || textareaList === null || textareaList === undefined) {
        error.description = 'Please fill this required field!';
      }
      if (!dateList) {
        error.added_date = "Please fill this required field!";
      }
      if (Object.keys(error).length > 0) {
        const firstErrorField = Object.keys(error)[0];
        const errorFieldElement = document.getElementById(firstErrorField);
        if (errorFieldElement) {
          errorFieldElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'start', });
        }
        setAddBlock({ ...addBlock, errors: error });
      } else {
        setIsProcessing(true);
        const formData = new FormData();
        formData.append('project_id', selectProject?.id);
        formData.append('title', addBlock?.title?.replace(/\s+$/, ""));
        formData.append('slug', generateSlug(addBlock?.slug)?.replace(/^-+|-+$/g, '') ?? generateSlug(addBlock?.title)?.replace(/^-+|-+$/g, ''));
        formData.append("meta_title", metaTitle || addBlock?.title);
        formData.append('meta_desc', addBlock?.meta_desc);
        formData.append('description', textareaList);
        formData.append("added_date", dateList);
        formData.append('author_id', selectAuthor?.id);
        formData.append("is_draft", draft === true ? 1 : 0);
        if (addBlock?.feature_image_credit) {
          formData.append('feature_image_credit', addBlock?.feature_image_credit);
        }
        if (addBlock?.schema) {
          formData.append('schema', addBlock?.schema);
        }
        if (fileUplode && fileUplode?.length > 0) {
          formData.append('image', fileUplode[0]);
        }
        if (selectPost?.value !== 'resource') {
          formData.append('category', selectCategories?.label);
        }
        formData.append('post_type', selectPost?.value);
        var { data, status } = await Addblogs(formData);
        if (status === 200) {
          toast.success(data?.message);
          navigate(`/blog`);
        } else {
          toast.error(`Error: ${data?.message}`);
        }
      }
      setIsProcessing(false);
    } catch (error) {
      setIsProcessing(false);
      errorToast(error);
    }
  };
  const handleChangeFields = (e) => {
    setAddBlock({ ...addBlock, [e.target.name]: e.target.value });
  };

  const BlogProject = async () => {
    try {
      const { data, status } = await BlogProjectList();
      if (status === 200) {
        setProjects(data?.data);
      }
    } catch (error) {
      errorToast(error);
    }
  };
  useEffect(() => {
    BlogProject();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getAuthorsList = async () => {
    try {
      const { data, status } = await BlogAuthorsList();
      if (status === 200) {
        setAuthorList(data);
      }
    } catch (error) {
      errorToast(error);
    }
  };
  useEffect(() => {
    getAuthorsList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleKeyPress = (event) => {
    const regex = /^[a-zA-Z0-9\s]*$/;
    if (!regex.test(event.key)) {
      event.preventDefault();
    }
  };
  const handleCancle = () => {
    navigate(`/blog`);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const selectedFile = e.dataTransfer.files;
    handleFileUpload(selectedFile);
    const maxSize = 2 * 1024 * 1024; // 2 MB in bytes
    if (selectedFile && selectedFile[0]?.size > maxSize) {
      setFileError("Please upload a file smaller than 2 MB");
      e.target.value = null;
    } else {
      setFileUplode(selectedFile);
      setFileError(null);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files;
    handleFileUpload(selectedFile);
    const maxSize = 2 * 1024 * 1024; // 2 MB in bytes
    if (selectedFile && selectedFile[0]?.size > maxSize) {
      setFileError("Please upload a file smaller than 2 MB");
      e.target.value = null;
    } else {
      setFileUplode(selectedFile);
      setFileError(null);
    }
  };

  const handleFileUpload = (file) => {
    const reader = new FileReader();
    reader.onload = () => {
      setUplodeImage(reader.result);
      setFileUplode(file);
    };
    reader.readAsDataURL(file[0]);
  };
  const handleImageRemove = () => {
    setUplodeImage(null);
  }
  return (
    <div className='card mb-0'>
      <div className='card-body'>
        <div className="blog-form">
          <div className='row'>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Select projects<span className="text-danger">*</span></label>
              <SearchSelect
                id="project_id"
                options={projects || []}
                getOptionLabel={(opt) => opt?.title}
                getOptionValue={(opt) => opt?.id}
                onChange={(obj) => {
                  setSelectProject(obj);
                  BlogAllCategories(obj);
                }}
                formatOptionLabel={options => (
                  <div className="project-item">
                    <img src={getFaviconUrl(options?.url)} title={options?.url} width={16} alt={options?.url} />
                    <span>{options?.title}</span>
                  </div>
                )}
                placeholder="Select project"
                value={selectProject ?? ''}
              />
              {addBlock?.errors && <small className="text-danger">{addBlock?.errors?.project_id}</small>}
            </div>
            <div className='mb-3 form-group col-md-3'>
              <label className="form-label">Post Type<span className="text-danger">*</span></label>
              <SearchSelect
                id="post_type"
                options={PostType || []}
                getOptionLabel={(opt) => opt?.label}
                getOptionValue={(opt) => opt?.value}
                onChange={(obj) => {
                  setSelectPost(obj);
                }}
                placeholder="Select post type"
                value={selectPost ?? ''}
              />
              {addBlock?.errors && <small className="text-danger">{addBlock?.errors?.post_type}</small>}
            </div>
            {selectPost?.value !== 'resource' &&
              <div className="mb-3 form-group col-md-3">
                <label className="form-label">Select Categories<span className="text-danger">*</span></label>
                <SelectOrCreateCategory
                  categoriesData={categories}
                  setCategories={setCategories}
                  setSelectCategories={setSelectCategories}
                  selectCategories={selectCategories}
                  categoriesLoading={categoriesLoading}
                  selectProject={selectProject}
                />
                {addBlock?.errors && <small className="text-danger">{addBlock?.errors?.category}</small>}
              </div>
              }
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Title<span className="text-danger">*</span> {addBlock?.title?.length > 0 && <small className="text-count">{addBlock?.title?.length} / 150</small>}</label>
              <input
                id='title'
                type="text"
                className="form-control"
                placeholder="Enter title"
                value={addBlock?.title?.replace(/ +/g, ' ') ?? ''}
                onChange={handleChangeFields}
                name="title"
                maxLength={150}
              />
              {addBlock?.errors && <small className="text-danger">{addBlock?.errors?.title}</small>}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Slug</label>
              <input
                id='slug'
                type="text"
                name="slug"
                className="form-control"
                placeholder="Slug"
                value={generateSlug(addBlock?.slug) ?? generateSlug(addBlock?.title)}
                // value={addBlock?.title?.toLowerCase()?.replace(/[^\w\s-]/g, '-')?.replace(/-+/g, '-')?.replace(/^-+|-+$/g, '')?.replace(/\s+/g, '-')?.replace(/-+/g, '-')?.replace(/-$/, "") ?? addBlock?.slug?.toLowerCase()?.replace(/[^\w\s-]/g, '-')?.replace(/-+/g, '-')?.replace(/^-+|-+$/g, '')?.replace(/\s+/g, '-')?.replace(/-+/g, '-')?.replace(/-$/, "")}
                onChange={handleChangeFields}
                onKeyPress={handleKeyPress}
              // disabled
              />
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Meta Title<span className="text-danger">*</span>
                {!metaTitle && addBlock?.title?.length > 0 && <small className="text-count">{addBlock?.title?.length} / 150</small>}
                {metaTitle?.length > 0 && <small className="text-count">{metaTitle?.length} / 150</small>}
              </label>
              <input
                id="meta_title"
                type="text"
                className="form-control"
                placeholder="Enter meta title"
                value={metaTitle || addBlock?.title?.replace(/ +/g, ' ')}
                onChange={(e) => setMetaTitle(e.target.value)}
                name="meta_title"
                maxLength={150}
              />
              {addBlock?.errors && <small className="text-danger">{addBlock?.errors?.meta_title}</small>}
            </div>
            <div className="mb-3 form-group col-md-6">
              <label className="form-label">Meta Description
                {/* {addBlock?.meta_desc?.length > 0 && <small className="text-count">{addBlock?.meta_desc?.length} / 170</small>} */}
              </label>
              <textarea
                id='meta_desc'
                type="text"
                className="form-control"
                placeholder="Enter meta description"
                value={addBlock?.meta_desc ?? ''}
                onChange={handleChangeFields}
                name="meta_desc"
              // maxLength={170}
              ></textarea>
              {/* {addBlock?.errors && <small className="text-danger">{addBlock?.errors?.meta_desc}</small>} */}
            </div>
            <div className='mb-3 form-group col-lg-6'>
              <label className="form-label">Image <span className="text-danger">*</span></label>
              <div className='blog-image-input'>
                <div
                  className="drop-zone"
                  onDragOver={handleDragOver}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  {uplodeImage ? (
                    <div className='blog-img'>
                      <img src={uplodeImage} alt="Uploaded" className="uploaded-image" />
                      {selectPost?.value === 'resource' && <button className="remove-image" onClick={() => handleImageRemove()}><i className="ri-close-fill btn btn-sm btn-danger"></i></button>}
                    </div>
                  ) : (
                    <div className='blog-img'>
                      <p>Drag and drop file here, or click to select file</p>
                    </div>
                  )}
                  {!fileError && addBlock?.errors && <small className="text-danger d-block mt-1">{addBlock?.errors?.image}</small>}
                  {fileError && <small className="text-danger d-block mt-1">{fileError}</small>}
                  <div className="image-input">
                    <label htmlFor="imagelist" className="form-label mb-0 btn btn-primary btn-sm">
                      Add Image <i className="ri-pencil-fill"></i>
                    </label>
                    <input
                      type="file"
                      id="imagelist"
                      className="form-control"
                      accept="image/jpeg, image/png, image/jpg, image/gif, image/svg+xml, image/webp"
                      hidden
                      onChange={handleFileChange}
                    />
                  </div>
                  {/* <input type="file" onChange={handleFileChange} accept="image/*" /> */}
                </div>
              </div>
            </div>
            <div className='mb-3 form-group col-md-6'>
              <div className='row'>
                <div className='mb-3 form-group col-md-12'>
                  <label className="form-label">Date <span className="text-danger">*</span></label>
                  <div className='daterangepicker-block coupon-datepicker'>
                    <DatePicker
                      id='added_date'
                      name="added_date"
                      // maxDate={new Date()}
                      value={dateList}
                      placeholder='Select date'
                      onChange={(value) => setDateList(value?.format("YYYY-MM-DD"))}
                    />
                  </div>
                  {addBlock?.errors && (<small className="text-danger"> {addBlock?.errors?.added_date} </small>)}
                </div>
                <div className='mb-3 form-group col-md-12'>
                  <label className="form-label">Select author<span className="text-danger">*</span></label>
                  <SearchSelect
                    id="author_id"
                    options={authorList || []}
                    getOptionLabel={(opt) => opt?.name}
                    getOptionValue={(opt) => opt?.id}
                    onChange={(obj) => {
                      setSelectAuthor(obj)
                    }}
                    placeholder="Select author"
                    value={selectAuthor ?? ''}
                  />
                  {addBlock?.errors && <small className="text-danger">{addBlock?.errors?.author_id}</small>}
                </div>
              </div>
              <div className='form-group mb-3'>
                <label className="form-label">Draft</label>
                <div className='form-check form-switch custom-switch'>
                  <input className="form-check-input"
                    type="checkbox"
                    role="switch"
                    checked={draft ? true : false}
                    onChange={(e) => setDraft(e.target.checked)}
                  />
                </div>
              </div>
              <div className='form-group mb-3'>
                <label className="form-label">Feature Image Credit</label>
                <input
                  id='feature_image_credit'
                  type="text"
                  className="form-control"
                  placeholder="Enter image description"
                  value={addBlock?.feature_image_credit ?? ''}
                  onChange={handleChangeFields}
                  name="feature_image_credit"
                />
              </div>
              <div className='form-group mb-3'>
                <label className="form-label">Schema</label>
                <textarea
                  id='schema'
                  type="text"
                  className="form-control"
                  placeholder="Enter schema"
                  value={addBlock?.schema ?? ''}
                  onChange={handleChangeFields}
                  name="schema"
                  rows={3}
                >
                </textarea>
              </div>
            </div>
            <div className="mb-3 form-group col-md-12">
              <label className="form-label">Description<span className="text-danger">*</span></label>
              <JoditEditor
                value={textareaList}
                config={EditorConfig}
                onChange={(value) => setTextareaList(value)}
              />
              {addBlock?.errors && <small className="text-danger">{addBlock?.errors?.description}</small>}
            </div>
          </div>
          <div className="action-btn text-end">
            <button type="button" style={{ minWidth: "78px" }} className="btn btn-secondary btn-sm me-2" onClick={handleCancle}> Cancel </button>
            <button type="button" style={{ minWidth: '78px' }} disabled={isProcessing} onClick={handleAddblog} className="btn btn-primary btn-sm">
              Submit {isProcessing && <Spinner className="ms-2" size='sm' />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBlogModal;
