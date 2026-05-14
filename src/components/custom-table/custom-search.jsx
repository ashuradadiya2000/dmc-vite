import { useState, useEffect } from 'react';

const useSearch = (data) => {
  const [searchValue, setSearchValue] = useState('');
  const [filteredData, setFilteredData] = useState(data);

  useEffect(() => {
    if (!searchValue) {
      // If searchValue is empty, show the default data
      setFilteredData(data);
    } else {
      // Filter based on search input
      const filtered = data?.filter((item) =>
        Object.values(item).some((val) =>
          String(val).toLowerCase().includes(searchValue.toLowerCase())
        )
      );
      setFilteredData(filtered);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchValue, data]);

  const handleSearch = (e) => {
    setSearchValue(e.target.value);
  };

  return { searchValue, filteredData, handleSearch };
};
export default useSearch;
