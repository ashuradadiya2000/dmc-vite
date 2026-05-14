import { useEffect, useState } from "react";

const useMediaQuery = (minWidth) => {
  const [state, setState] = useState({
    windowWidth: window.innerWidth,
    isDesiredWidth: window.innerWidth > minWidth ? false : true,
  });
  useEffect(() => {
    const resizeHandler = () => {
      const currentWindowWidth = window.innerWidth;
      const isDesiredWidth = currentWindowWidth < minWidth;
      localStorage.setItem("isDesiredWidth", JSON.stringify(isDesiredWidth));
      setState({ windowWidth: currentWindowWidth, isDesiredWidth });
    };
    window.addEventListener("resize", resizeHandler);
    const storedIsDesiredWidth = localStorage.getItem("isDesiredWidth");
    if (storedIsDesiredWidth !== null) {
      setState({
        windowWidth: window.innerWidth,
        isDesiredWidth: JSON.parse(storedIsDesiredWidth),
      });
    }
    return () => window.removeEventListener("resize", resizeHandler);
  }, [minWidth]);

  return state.isDesiredWidth;
};

export default useMediaQuery;