
const TableShimmer = ({rowsLength=8}) => {
    const rows = Array.from({ length: rowsLength });

  return (
    <div className="table-loading-container">
      <div className="overflow-x-auto">
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {["", "", "", ""].map((header, index) => (
                <th
                  key={index}
                  style={{
                    padding: "12px",
                    textAlign: "left",
                    fontSize: "14px",
                    color: "#555",
                  }}
                >
                  <div
                    className="shimmer-wrapper"
                    style={{
                      height: "20px",
                      width: "100px",
                      borderRadius: "4px",
                    }}
                  >
                    <div className="animate-pulse" />
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((_, i) => (
              <tr key={i}>
                {Array(4)
                  .fill(0)
                  .map((_, j) => (
                    <td key={j} style={{ padding: "12px" }}>
                      <div
                        className="shimmer-wrapper"
                        style={{
                          height: "25px",
                          borderRadius: "4px",
                          width: "100%",
                        }}
                      >
                        <div className="shimmer" />
                      </div>
                    </td>
                  ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableShimmer;
