import React, { useState } from 'react'
import { isArrayValid } from '../../../helper';
import { Collapse, Table } from 'react-bootstrap';

const TagsModal = ({ seoDetails }) => {
  const [openCollapse, setOpenCollapse] = useState('h1');
  const handleCollapse = (key) => {
    if (openCollapse === key) {
      setOpenCollapse(null);
    } else {
      setOpenCollapse(key);
    }
  }
  const tagsData = [
    { name: "H1", color: "#EC4242", background: "#EC42421a", count: seoDetails?.h1_tags?.count, collapseKey: "h1" },
    { name: "H2", color: "#5E51EB", background: "#5E51EB1a", count: seoDetails?.h2_tags?.count, collapseKey: "h2" },
    { name: "H3", color: "#E450C9", background: "#E450C91a", count: seoDetails?.h3_tags?.count, collapseKey: "h3" },
    { name: "H4", color: "#60E267", background: "#60E2671a", count: seoDetails?.h4_tags?.count, collapseKey: "h4" },
    { name: "H5", color: "#EDB009", background: "#EDB0091a", count: seoDetails?.h5_tags?.count, collapseKey: "h5" },
    { name: "H6", color: "#50D7EC", background: "#50D7EC1a", count: seoDetails?.h6_tags?.count, collapseKey: "h6" },
  ];

  const headingData = [
    { level: "h1", color: "#EC4242", background: "#EC42421a", data: seoDetails?.h1_tags?.strings },
    { level: "h2", color: "#5E51EB", background: "#5E51EB1a", data: seoDetails?.h2_tags?.strings },
    { level: "h3", color: "#E450C9", background: "#E450C91a", data: seoDetails?.h3_tags?.strings },
    { level: "h4", color: "#60E267", background: "#60E2671a", data: seoDetails?.h4_tags?.strings },
    { level: "h5", color: "#EDB009", background: "#EDB0091a", data: seoDetails?.h5_tags?.strings },
    { level: "h6", color: "#50D7EC", background: "#50D7EC1a", data: seoDetails?.h6_tags?.strings },
  ];

  return (
    <>
      <div className="modal-body title-modal">
        <label className="form-label">Total H* Tags:</label>
        <div className='w-100'>
          {/* responsive  */}
          <Table className="tags-table">
            <thead>
              <tr>
                {isArrayValid(tagsData)?.map(({ name, color }, index) => (
                  <th key={index} style={{ "--color": color }}>{name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {isArrayValid(tagsData)?.map(({ count, collapseKey, color, background }, index) => (
                  <td
                    key={index}
                    onClick={() => handleCollapse(collapseKey)}
                    className={openCollapse === collapseKey ? 'active' : ''}
                    style={{ "--bg-color": background, "--color": color }}
                  >
                    {count || 0}
                  </td>
                ))}
              </tr>
            </tbody>
          </Table>
        </div>
        {isArrayValid(headingData)?.map(({ level, color, background, data }, index) => (
          <Collapse in={openCollapse === level} timeout={300} key={index}>
            <div className="accordion-body">
              <div className="accordion-list" style={{ "--bg-color": background, "--color": color }}>
                <h6>All headers in order of their appearance in HTML</h6>
                {data?.length > 0 ? <ul className="tags-list-item">
                  {isArrayValid(data)?.map((item, i) => (
                    <li key={i}>
                      <strong>{`<${level}>`}</strong> {item}
                    </li>
                  ))}
                </ul> : <div className='no-data mt-4'>No Data Found</div>}
              </div>
            </div>
          </Collapse>
        ))}
      </div>
    </>
  )
}

export default TagsModal
