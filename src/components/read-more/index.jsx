import React, { useState } from 'react'

const ReadMore = ({ text, maxLength }) => {
  const [isTruncated, setIsTruncated] = useState(true);
  const toggleTruncate = (e) => {
    e.stopPropagation();
    setIsTruncated(!isTruncated);
  };
  const truncatedText = isTruncated ? text?.slice(0, maxLength) : text;
  const hasMore = text?.length > maxLength;
  return (
    <>
      {truncatedText}{hasMore && isTruncated ? '...' : ''}
      {hasMore && (
        <>
          <button onClick={toggleTruncate} className="read-more">
            {isTruncated ? 'Read more' : 'Read less'}
          </button>
        </>
      )}
    </>
  );
};

export default ReadMore
