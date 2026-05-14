import { useEffect, useState } from "react";
import KeywordPositionList from "../tables/list";
import KeywordPositionGroup from "../tables/group";
import KeywordPositionTags from "../tables/tags";
import KeywordPositionTargetUrl from "../tables/target-url";
import KeywordPositionUrlSerp from "../tables/url-serp";
import { LoadingMessage } from "../../../../helper";

const KeywordTable = (props) => {
  const { viewMode } = props;
  const [mode, setMode] = useState(viewMode)
  useEffect(() => {
    if (viewMode) {
      setMode(viewMode)
    }
    // eslint-disable-line react-hooks/exhaustive-deps
  }, [viewMode])
  return (
    <>
      {props.loading ?
        <LoadingMessage className="mt-4"/> : <>
          {mode == 'list' && <KeywordPositionList {...props} />}
          {mode == 'group' && <KeywordPositionGroup {...props} />}
          {mode == 'tag' && <KeywordPositionTags {...props} />}
          {mode == 'target_url' && <KeywordPositionTargetUrl {...props} />}
          {mode == 'href' && <KeywordPositionUrlSerp {...props} />}
        </>}
    </>
  );
};

export default KeywordTable;
