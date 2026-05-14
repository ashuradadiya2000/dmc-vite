import React from 'react'

export default function Companys() {
   return (
      <>
         <div className="row">
            <div className="col-lg-4">
               <div className="card">
                  <div className="card-body">
                     <h4 className="mt-0 card-title">Keyword Ranking Overview</h4>
                  </div>
               </div>
            </div>
            <div className="col-lg-4">
               <div className="card">
                  <div className="card-body">
                     <h4 className="mt-0 card-title">Traffic and Leads Overview</h4>
                  </div>
               </div>
            </div>
            <div className="col-lg-4">
               <div className="card">
                  <div className="card-body">
                     <h4 className="mt-0 card-title">Page Speed</h4>
                  </div>
               </div>
            </div>
         </div>
         <div className="row">
            <div className="col-lg-4">
               <div className="card">
                  <div className="card-body">
                     <h4 className="mt-0 card-title">Website Health Score</h4>
                  </div>
               </div>
            </div>
            <div className="col-lg-8">
               <div className="card ac">
                  <div className="card-body">
                     <h4 className="mt-0 card-title">Traffic and Leads Overview</h4>
                     <ul className="list-inline d-flex mt-3 mb-0">
                        <li className="list-inline-item">
                           <p className="mb-0 greencolortext">Active</p>
                           <h5><b>66</b></h5>
                        </li>
                        <li className="list-inline-item">
                           <p className="mb-0 redcolortext">Inactive</p>
                           <h5><b>55</b></h5>
                        </li>
                        <li className="list-inline-item">
                           <p className="mb-0 purpulcolortext">All</p>
                           <h5><b>78</b></h5>
                        </li>
                     </ul>
                     <h5 className="mt-30 card-title">SEO Activities</h5>
                     <div className="progress bb mb-2">
                        <div className="progress-bar bb" role="progressbar" style={{ width: "25%" }} aria-valuenow="20" aria-valuemin="0" aria-valuemax="100"><span className="float-end">20%</span></div>
                        <div className="progress-bar bb" role="progressbar" style={{ width: "24%", background: "#df4c4c" }} aria-valuenow="24" aria-valuemin="0" aria-valuemax="100"><span className="float-end">24%</span></div>
                        <div className="progress-bar bb" role="progressbar" style={{ width: "34%", background: "#f37a1d" }} aria-valuenow="34" aria-valuemin="0" aria-valuemax="100"><span className="float-end">34%</span></div>
                        <div className="progress-bar bb" role="progressbar" style={{ width: "54%", background: "#264653" }} aria-valuenow="54" aria-valuemin="0" aria-valuemax="100"><span className="float-end">54%</span></div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div className="row">
            <div className="col-lg-12">
               <div className="card ac">
                  <div className="card-body">
                     <div className='row'>
                        <div className='col-md-12'>
                           <h4 className="card-title">Total Crawl Pages</h4>
                        </div>
                     </div>
                     <div className='row'>
                        <div className='col-md-12'>
                           <h4 className="mt-30 card-title">Web Audit Score</h4>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <div className="row">
            <div className="col-md-12" style={{ marginBottom: 7 }}>
               <h4 className="g-title col-form-label gdl">Traffic Analysis</h4>
               <div className="dropdown gdl">
                  <button className="btn btn-secondary dropdown-toggle gdrpdwn" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false"> Manage columns <i className="ri-arrow-down-s-line"></i>
                  </button>
                  <div className="dropdown-menu" aria-labelledby="dropdownMenuButton">
                     <a className="dropdown-item" href="{'/#'}">ID</a>
                     <a className="dropdown-item" href="{'/#'}">Company name </a>
                     <a className="dropdown-item" href="{'/#'}">Name</a>
                     <a className="dropdown-item" href="{'/#'}">Email</a>
                     <a className="dropdown-item" href="{'/#'}">Contact</a>
                     <a className="dropdown-item" href="{'/#'}">Logo</a>
                     <a className="dropdown-item" href="{'/#'}">Country</a>
                     <a className="dropdown-item" href="{'/#'}">User ID </a>
                     <a className="dropdown-item" href="{'/#'}">Role</a>
                     <a className="dropdown-item" href="{'/#'}">Actions</a>
                  </div>
               </div>
            </div>
         </div>
         <div className="row">
            <div className="col-12">
               <div className="gtable">
                  <div className="table-responsive">
                     <table className="table table-centered datatable dt-responsive nowrap" data-bs-page-length="5" style={{ width: "100%", borderCollapse: "collapse", borderSpacing: 0 }}>
                        <thead className="table-light">
                           <tr>
                              <th>ID</th>
                              <th>Domain</th>
                              <th>Country</th>
                              <th>Ranking</th>
                              <th>Monthly Visits</th>
                              <th>Unique Visitors</th>
                              <th>Desktop vs Mobile	</th>
                              <th>Visit Duration</th>
                              <th>Actions</th>
                           </tr>
                        </thead>
                        <tbody>
                           <tr>
                              <td className="nowrap">
                                 <div className="form-check">
                                    <input type="checkbox" className="form-check-input" id="ordercheck" />
                                    <label className="form-check-label mb-0" htmlFor="ordercheck">&nbsp;</label>
                                 </div>
                                 <span className="dib">1</span>
                              </td>
                              <td className="nowrap">
                                 <a href={'/#'} className="">www.Metamorphosis.com </a>
                              </td>
                              <td>Honduras</td>
                              <td>#1</td>
                              <td>2380</td>
                              <td>4000</td>
                              <td>
                                 <div className="progress bk">
                                    <div className="progress-bar" role="progressbar" style={{ width: "25%" }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">25%</div>
                                 </div>
                              </td>
                              <td className="nowrap">00:56:36 hrs</td>
                              <td id="tooltip-container1" className="nowrap">
                                 <button className="me-2 p-1 text-primary" style={{ cursor: "pointer", border: 0 }}>
                                    <i className="ri-pencil-fill font-size-16"></i>
                                 </button>
                                 <button className="text-danger p-1" data-bs-container="#tooltip-container1" data-bs-toggle="tooltip" data-bs-placement="top" title="Delete" style={{ cursor: "pointer", border: 0 }}>
                                    <i className="ri-delete-bin-5-fill font-size-16"></i>
                                 </button>
                              </td>
                           </tr>
                        </tbody>
                     </table>
                  </div>
               </div>
            </div>
         </div>
      </>
   )
}
