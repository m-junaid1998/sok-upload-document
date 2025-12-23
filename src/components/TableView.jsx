import { useEffect, useRef, useState } from "react";

const TableView = ({
  tableHead,
  tableData,
  handleView,
  handleEdit,
  filterRow,
  isLoading,
  handleDelete,
  deleteButton,
  pagination,
  onPressPage,
  handleSearch,
  handleDateRange,
  exportData,
  query,
}) => {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const anchorRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (anchorRef.current && !anchorRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (search) {
      const handler = setTimeout(() => {
        if (typeof handleSearch === "function") {
          handleSearch(search);
          onPressPage(1);
        }
      }, 1000);

      return () => {
        clearTimeout(handler);
      };
    }
  }, [search]);

  return (
    <>
      {filterRow && (
        <div className="filter-row">
          <div className="search-bar-row">
            <span className="search-bar-span">
              <img src={searchIcon} alt="" />
              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </span>

            <div className="mobile-menu">
              <div className="menu-dropdown">
                <button className="date-filter">
                  <img src={calender} alt="" />
                </button>
                <button className="date-filter">
                  <img src={deleteIcon} alt="" />
                </button>
                <button type="button" className="export-btn">
                  <img src={download} alt="" />
                  Export CSV
                </button>
              </div>
            </div>
            <div
              style={{ position: "relative", display: "inline-block" }}
              ref={anchorRef}
            >
              <button
                type="button"
                className="date-filter desktop-only"
                onClick={() => setOpen(!open)}
              >
                <img src={calender} alt="" />
              </button>
            </div>
            <button className="date-filter desktop-only">
              <img src={deleteIcon} alt="" />
            </button>
          </div>
          <button
            type="button"
            className="export-btn desktop-only"
            onClick={exportData}
          >
            <img src={download} alt="" />
            Export CSV
          </button>
        </div>
      )}
      <div className="managment-table table-responsive">
        {isLoading ? (
          <SkeletonTable columns={tableHead?.length} />
        ) : (
          <table>
            <thead>
              <tr>
                <th>
                  <label className="custom-checkbox">
                    <input type="checkbox" />
                    <span className="checkmark"></span>
                  </label>
                </th>

                {tableHead?.map((label) => {
                  return <th key={label?.id}>{label?.label}</th>;
                })}
                <th className="actions-th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tableData?.map((item, index) => {
                return (
                  <tr key={index}>
                    <td>
                      <label className="custom-checkbox">
                        <input type="checkbox" />
                        <span className="checkmark"></span>
                      </label>
                    </td>
                    {tableHead?.map((data) =>
                      data?.label === "Status" ? (
                        <td key={data?.id}>
                          <p
                            className="table-status"
                            style={{
                              backgroundColor: `var(--status-${
                                item[data?.id]
                              })`,
                            }}
                          >
                            {item[data?.id]}
                          </p>
                        </td>
                      ) : data?.type === "date" ? (
                        <td key={data?.id}>
                          {item[data.id]
                            ? moment(item[data.id]).format("DD/MMM/YYYY")
                            : "----"}
                        </td>
                      ) : (
                        <td key={data?.id}>{item[data?.id] ?? "----"}</td>
                      )
                    )}
                    <td className="table-actions">
                      {typeof handleView === "function" && (
                        <button onClick={() => handleView(item)}>
                          <img src={Eye} alt="" />
                        </button>
                      )}

                      <button onClick={() => handleEdit(item)}>
                        <img src={Edit} alt="" />
                      </button>

                      {
                        deleteButton && (
                          // (
                          <button
                            type="button"
                            onClick={() => handleDelete(item?.id)}
                          >
                            <img src={DeleteIcon} alt="" />
                          </button>
                        )
                        // ) : (
                        //   <button onClick={() => handlemenu(item)}>
                        //     <img src={ThreeLines} alt="" />
                        //   </button>
                        // )
                      }
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default TableView;
