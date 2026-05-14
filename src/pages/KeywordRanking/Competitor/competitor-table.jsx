import { useEffect, useState } from "react";
import CompetitorListTable from "./tables/list";
import KeywordPositionGroup from "./tables/group";
import KeywordPositionTags from "./tables/tags";
import { LoadingMessage } from "../../../helper";

const CompetitorTable = (props) => {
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
    {props.loading ? <LoadingMessage className="page-loading"/> : <>
      {mode === 'list' && <CompetitorListTable {...props} />}
      {mode === 'group' && <KeywordPositionGroup {...props} />}
      {mode === 'tag' && <KeywordPositionTags {...props} />}
    </>}
    </>
  );
};

export default CompetitorTable;
