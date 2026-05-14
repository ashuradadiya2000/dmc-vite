import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import { Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { BlogCategories, BlogDataDetails, BlogProjectList, UpdateBlog } from "../../../services/cms-blog";
import SearchSelect from "../../../components/select";
import DatePicker from "react-multi-date-picker";
import moment from "moment";
import { BlogAuthorsList } from "../../../services/blog-author";
import "jodit";
import JoditEditor from "jodit-react";
import { EditorConfig } from "../../../components/EditorToolbar";
import SelectOrCreateCategory from "./SelectOrCreateCategory";
import { errorToast, generateSlug, getFaviconUrl, isArrayValid } from "../../../helper";
import { PostType } from "./data";

const UpdateBlogModal = () => {
  const navigate = useNavigate();
  const { blog_id } = useParams();
  const { token } = useSelector((state) => state?.user);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uplodeImage, setUplodeImage] = useState(null);
  const [fileUplode, setFileUplode] = useState(null);
  const [fileError, setFileError] = useState(null);
  const [dateList, setDateList] = useState(null);
  const [draft, setDraft] = useState(false);
  const [projects, setProjects] = useState([]);
  const [selectProject, setSelectProject] = useState([]);
  const [authorList, setAuthorList] = useState([]);
  const [selectPost, setSelectPost] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectCategories, setSelectCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [selectAuthor, setSelectAuthor] = useState([]);
  const [textareaList, setTextareaList] = useState("");
  const [fileUplodeImg, setFileUplodeImg] = useState(null);
  const [updateBlog, setUpdateblog] = useState({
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

  useEffect(() => {
    if (blog_id === null || blog_id === "" || blog_id === undefined) return;
    fetchById();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, blog_id]);

  const fetchById = async () => {
    try {
      var { data, status } = await BlogDataDetails(blog_id);
      if (status === 200) {
        setUpdateblog(data?.data);
        setSelectProject(data?.data?.project);
        if (data?.data?.post_type) {
          setSelectPost({ value: data?.data?.post_type, label: data?.data?.post_type });
        }
        if (data?.data?.category) {
          setSelectCategories({ value: data?.data?.category?.toLowerCase(), label: data?.data?.category });
        }
        setTextareaList(data?.data?.description ? data?.data?.description : "");
        setDateList(moment(data?.data?.added_date).format("YYYY-MM-DD"));
        setDraft(data?.data?.is_draft == 1 ? true : false);
        setSelectAuthor(data?.data?.author);
        BlogAllCategories(data?.data);
        setFileUplodeImg(data?.data?.image_url);
      }
    } catch (error) {

    }
  };

  const BlogAllCategories = async (item) => {
    try {
      setCategoriesLoading(true);
      const { data, status } = await BlogCategories(item?.project_id ?? item?.id);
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

  const handleUpdateBlog = async () => {
    try {
      let error = {};
      if (!selectProject?.id) {
        error.project_id = "Please fill this required field!";
      }
      if (!selectAuthor?.id) {
        error.author_id = 'Please fill this required field!';
      }
      if (!updateBlog?.title) {
        error.title = 'The title must not be greater than 150 characters.';
      }
      if (!updateBlog?.meta_title) {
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
      if (!textareaList) {
        error.description = "Please fill this required field!";
      }
      if (!dateList) {
        error.added_date = "Please fill this required field!";
      }
      const maxSize = 2 * 1024 * 1024; // 2 MB in bytes
      if (selectPost?.value === 'blogs') {
        if (fileUplode && fileUplode[0] && fileUplode[0].size > maxSize) {
          error.image = 'Please upload a file smaller than 2 MB';
          toast.error('Please upload a file smaller than 2 MB');
        } else if (!updateBlog?.image) {
          if (!fileUplode || !fileUplode[0] || fileUplode[0].size > maxSize) {
            error.image = 'Please upload a file smaller than 2 MB';
            toast.error('Please upload a file smaller than 2 MB');
          }
        }
      }
      if (Object.keys(error).length > 0) {
        const firstErrorField = Object.keys(error)[0];
        const errorFieldElement = document.getElementById(firstErrorField);
        if (errorFieldElement) {
          errorFieldElement.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'start', });
        }
        setUpdateblog({ ...updateBlog, errors: error });
      } else {
        setIsProcessing(true);
        const formData = new FormData();
        formData.append("project_id", selectProject?.id);
        formData.append("title", updateBlog?.title?.replace(/\s+$/, ""));
        formData.append('slug', generateSlug(updateBlog?.slug)?.replace(/^-+|-+$/g, '') ?? generateSlug(updateBlog?.title)?.replace(/^-+|-+$/g, ''));
        if (selectPost?.value === 'resource') {
          if (fileUplodeImg) {
            formData.append("image", fileUplodeImg);
          } else if (fileUplode && fileUplode[0]) {
            formData.append("image", fileUplode[0]);
          }
        } else if (fileUplode && fileUplode[0]) {
          formData.append("image", fileUplode[0]);
        }
        formData.append('category', selectPost?.value !== 'resource' ? selectCategories?.label : '');
        formData.append("meta_title", updateBlog?.meta_title);
        formData.append("meta_desc", updateBlog?.meta_desc);
        formData.append("description", textareaList);
        formData.append("added_date", dateList);
        formData.append("is_draft", draft === true ? 1 : 0);
        formData.append('author_id', selectAuthor?.id);
        formData.append('post_type', selectPost?.value);
        if (updateBlog?.feature_image_credit) {
          formData.append('feature_image_credit', updateBlog?.feature_image_credit);
        }
        if (updateBlog?.schema) {
          formData.append('schema', updateBlog?.schema);
        }
        var { data, status } = await UpdateBlog(blog_id, formData);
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
    setUpdateblog({ ...updateBlog, [e.target.name]: e.target.value });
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
    setFileUplodeImg(null);
  }
  return (
    <>
      <div className="card mb-0">
        <div className="card-body">
          <div className="blog-form">
            <div className="row">
              <div className="mb-3 form-group col-md-6">
                <label className="form-label">Select projects<span className="text-danger">*</span></label>
                <SearchSelect
                  id="project_id"
                  options={projects || []}
                  getOptionLabel={(opt) => opt?.title}
                  getOptionValue={(opt) => opt?.id}
                  onChange={(obj) => {
                    setSelectProject(obj);
                    setSelectCategories([]);
                    BlogAllCategories(obj);
                  }}
                  formatOptionLabel={options => (
                    <div className="project-item">
                      <img src={getFaviconUrl(options?.url)} title={options?.url} width={16} alt={options?.url} />
                      <span>{options?.title}</span>
                    </div>
                  )}
                  placeholder="Select project"
                  value={selectProject ?? ""}
                />
                {updateBlog?.errors && (
                  <small className="text-danger">
                    {updateBlog?.errors?.project_id}
                  </small>
                )}
              </div>
              <div className="mb-3 form-group col-md-3">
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
                  className="text-capitalize"
                />
                {updateBlog?.errors && <small className="text-danger">{updateBlog?.errors?.post_type}</small>}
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
                  {updateBlog?.errors && <small className="text-danger">{updateBlog?.errors?.category}</small>}
                </div>}
              <div className="mb-3 form-group col-md-6">
                <label className="form-label">Title<span className="text-danger">*</span> {updateBlog?.title?.length > 0 && <small className="text-count">{updateBlog?.title?.length} / 150</small>}</label>
                <input
                  id="title"
                  type="text"
                  className="form-control"
                  placeholder="Enter title"
                  value={updateBlog?.title?.replace(/ +/g, " ") ?? ""}
                  onChange={handleChangeFields}
                  name="title"
                  maxLength={150}
                />
                {updateBlog?.errors && (<small className="text-danger"> {updateBlog?.errors?.title} </small>)}
              </div>
              <div className="mb-3 form-group col-md-6">
                <label className="form-label">Slug</label>
                <input
                  id="slug"
                  type="text"
                  className="form-control"
                  name="slug"
                  placeholder="Slug"
                  value={generateSlug(updateBlog?.slug) ?? generateSlug(updateBlog?.title)}
                  onChange={handleChangeFields}
                  onKeyPress={handleKeyPress}
                />
              </div>
              <div className="mb-3 form-group col-md-6">
                <label className="form-label">Meta Title<span className="text-danger">*</span> {updateBlog?.meta_title?.length > 0 && <small className="text-count">{updateBlog?.meta_title?.length} / 150</small>}</label>
                <input
                  id="meta_title"
                  type="text"
                  className="form-control"
                  placeholder="Enter meta title"
                  value={updateBlog?.meta_title ?? ''}
                  onChange={handleChangeFields}
                  name="meta_title"
                  maxLength={150}
                />
                {updateBlog?.errors && (
                  <small className="text-danger">
                    {updateBlog?.errors?.meta_title}
                  </small>
                )}
              </div>
              <div className="mb-3 form-group col-md-6">
                <label className="form-label">Meta Description </label>
                <textarea
                  id="meta_desc"
                  type="text"
                  className="form-control"
                  placeholder="Enter meta description"
                  value={updateBlog?.meta_desc ?? ""}
                  onChange={handleChangeFields}
                  name="meta_desc"
                  rows="2"
                >
                </textarea>
              </div>
              <div className="mb-3 form-group col-lg-6">
                <label className="form-label">Image <span className="text-danger">*</span></label>
                <div className="blog-image-input">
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
                      <>
                        {fileUplodeImg && <div className='blog-img'>
                          <img src={fileUplodeImg} alt="Uploaded" className="uploaded-image" />
                          {selectPost?.value === 'resource' && <button className="remove-image" onClick={() => handleImageRemove()}><i className="ri-close-fill btn btn-sm btn-danger "></i></button>}</div>}
                        {!fileUplodeImg && <div className='blog-img'> <p>Drag and drop file here, or click to select file</p> </div>}
                      </>
                    )}
                    {!fileError && updateBlog?.errors && <small className="text-danger d-block mt-1">{updateBlog?.errors?.image}</small>}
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
                  </div>
                </div>
              </div>
              <div className='mb-3 form-group col-md-6'>
                <div className='row'>
                  <div className='mb-3 form-group col-md-12'>
                    <label className="form-label">Date <span className="text-danger">*</span></label>
                    <div className='daterangepicker-block coupon-datepicker'>
                      <DatePicker
                        id="added_date"
                        name="added_date"
                        // maxDate={new Date()}
                        highlightToday={false}
                        value={dateList}
                        placeholder='Select date'
                        onChange={(value) => setDateList(value?.format("YYYY-MM-DD"))}
                      />
                    </div>
                    {updateBlog?.errors && (<small className="text-danger"> {updateBlog?.errors?.added_date} </small>)}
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
                    {updateBlog?.errors && <small className="text-danger">{updateBlog?.errors?.author_id}</small>}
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
                    value={updateBlog?.feature_image_credit ?? ''}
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
                    value={updateBlog?.schema ?? ''}
                    onChange={handleChangeFields}
                    name="schema"
                    rows={3}
                  >
                  </textarea>
                </div>
              </div>
              <div className="mb-3 form-group col-md-12">
                <label className="form-label">description <span className="text-danger">*</span></label>
                <JoditEditor
                  value={textareaList}
                  config={EditorConfig}
                  onChange={(value) => setTextareaList(value)}
                />
                {updateBlog?.errors && (
                  <small className="text-danger">
                    {updateBlog?.errors?.description}
                  </small>
                )}
              </div>
            </div>
            <div className="action-btn text-end">
              <button type="button" style={{ minWidth: "78px" }} className="btn btn-secondary btn-sm me-2" onClick={handleCancle}> Cancel </button>
              <button type="button" style={{ minWidth: "78px" }} onClick={handleUpdateBlog} disabled={isProcessing} className="btn btn-primary btn-sm" >
                Submit {isProcessing && <Spinner className="ms-2" size="sm" />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default UpdateBlogModal;
