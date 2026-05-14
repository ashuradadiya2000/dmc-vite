import { toast } from "react-toastify"

export const HTMLCode = (props) => {
  return (
    <code className="bg-light p-1 d-inline-block rounded">{props?.value}</code>
  )
}

export const HTMLPreCode = (props) => {
  return (
    <pre className="bg-light p-3 rounded">{props?.code}</pre>
  )
}

export const CopyClipboard = (props) => {
  const copyToClipboard = (item) => {
    navigator.clipboard.writeText(item)
      .then(() => {
        toast.success('Curl request copied to clipboard!');
      })
      .catch(err => {
        toast.error('Failed to copy the curl request');
        console.error('Copying to clipboard failed', err);
      });
  };
  return (
    <span onClick={() => copyToClipboard(props?.value)} className='clipboard-btn' > <i className="ri-file-copy-line"></i> Copy </span>
  )
}

