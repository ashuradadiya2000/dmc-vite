import React from 'react'
import { Tab, Tabs, Row, Col, Card, Table, ProgressBar } from "react-bootstrap";
import { Link } from 'react-router-dom';


export default function KeywordOverview() {
   return (
      <>
         <Row>
            <Col md={12} className="details-block mb-3">
               <div className="allcountybtn gsp">
                  <div className="dropdown countybtn">
                     <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false" >
                        <span className="align-middle">IN 56.6M</span>
                        <i className="ri-arrow-down-s-line"></i>
                     </button>
                     <div className="dropdown-menu" aria-labelledby="dropdownMenuButton" >
                        <Link className="dropdown-item" to="/">
                           <span className="align-middle">US</span>
                        </Link>
                        <Link className="dropdown-item" to="/">
                           <span className="align-middle">UK</span>
                        </Link>
                     </div>
                  </div>

                  <div className="dropdown countybtn">
                     <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false" >
                        <span className="align-middle">IN 56.6M</span>
                        <i className="ri-arrow-down-s-line"></i>
                     </button>
                     <div
                        className="dropdown-menu"
                        aria-labelledby="dropdownMenuButton"
                     >
                        <Link className="dropdown-item" to="/">
                           <span className="align-middle">US</span>
                        </Link>
                        <Link className="dropdown-item" to="/">
                           <span className="align-middle">UK</span>
                        </Link>
                     </div>
                  </div>

                  <div className="dropdown countybtn">
                     <button className="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton" data-bs-toggle="dropdown" aria-expanded="false" >
                        <span className="align-middle">IN 56.6M</span>
                        <i className="ri-arrow-down-s-line"></i>
                     </button>
                     <div className="dropdown-menu" aria-labelledby="dropdownMenuButton" >
                        <Link className="dropdown-item" to="/">
                           <span className="align-middle">US</span>
                        </Link>
                        <Link className="dropdown-item" to="/">
                           <span className="align-middle">UK</span>
                        </Link>
                     </div>
                  </div>

                  <div className="dropdown float-end mt-10">
                     <Link to="/" className="dropdown-toggle arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                        <i className="mdi mdi-dots-vertical"></i>
                     </Link>
                     <div className="dropdown-menu dropdown-menu-end">
                        <Link to="/" className="dropdown-item"> Lorem </Link>
                        <Link to="/" className="dropdown-item"> Lorem </Link>
                        <Link to="/" className="dropdown-item"> Lorem </Link>
                        <Link to="/" className="dropdown-item"> Lorem </Link>
                     </div>
                  </div>
               </div>
               <div className="dropdown gsp">
                  <Link to="/" className="btn btn-secondary planbtng dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false" >
                     <i className="ri-computer-line align-middle me-2"></i> Desktop
                     <i className="ri-arrow-down-s-line"></i>
                  </Link>
                  <div className="dropdown-menu">
                     <Link className="dropdown-item" to="/"> Action </Link>
                     <Link className="dropdown-item" to="/"> Another action </Link>
                     <Link className="dropdown-item" to="/"> Something else here </Link>
                  </div>
               </div>
               <div className="gtext gsp">5 June. 2022</div>
               <div className="gsp datepicker-block">
                  {/* <span className="left">
                    <DatePicker 
                        selected={startDate} onChange={(date) => setStartDate(date)}
                        name="startDate" 
                        placeholderText="Start Date"
                    /> 
                </span>
                <span className="right">
                    <DatePicker 
                        selected={endDate} onChange={(date) => setEndDate(date)}
                        name="endDate" 
                        placeholderText="End Date"
                    />  
                </span> */}
                  <div className="gtext gsp">INR</div>
               </div>
               <div className="gdr btn-groups">
                  <button type="button" className="btn btn-primary" >
                     <i className="ri-add-line align-middle me-2"></i> Add Project
                  </button>
                  <button type="button" className="btn btn-primary">
                     <i className="ri-add-line align-middle me-2"></i> Add Competitor
                  </button>
                  <div className="dropdown float-end mt-10">
                     <Link to="/" className="dropdown-toggle arrow-none card-drop" data-bs-toggle="dropdown" aria-expanded="false">
                        <i className="mdi mdi-dots-vertical"></i>
                     </Link>
                     <div className="dropdown-menu dropdown-menu-end">
                        <Link to="/" className="dropdown-item">
                           Lorem
                        </Link>
                        <Link to="/" className="dropdown-item">
                           Lorem
                        </Link>
                        <Link to="/" className="dropdown-item">
                           Lorem
                        </Link>
                        <Link to="/" className="dropdown-item">
                           Lorem
                        </Link>
                     </div>
                  </div>
               </div>
            </Col>
         </Row>
         <Row>
            <Col md={12}><h4 className="g-title col-form-label gdl">Keyword Overview: SEO</h4></Col>
         </Row>
         <Row>
            <Col md={12}>
               <div className="overview-section">
                  <Tabs defaultActiveKey="overview" id="uncontrolled-tab-example" className="mb-3 nav-tabs-custom">
                     <Tab eventKey="overview" title="Overview">
                        <Row>
                           <Col md={4}>
                              <Card>
                                 <Card.Body>
                                    <div className="card-title-img">
                                       <p className="text-truncate font-size-14 mb-2 text-muted">Volume</p>
                                    </div>
                                 </Card.Body>
                                 <Card.Body className="border-top py-3">
                                    <Row>
                                       <Col xl={8}>
                                          <h5>Keyword Difficulty</h5>
                                          <p>The hardest keyword to compete for. It will take a lot of on-page SEO, link building, and content promotion efforts</p>
                                       </Col>
                                       <Col xl={4}>

                                       </Col>
                                    </Row>
                                 </Card.Body>
                              </Card>
                           </Col>
                           <Col md={4}>
                              <Card>
                                 <Card.Body>
                                    <div className="card-title-img">
                                       <p className="text-truncate font-size-14 mb-2 text-muted">Volume Global Volume</p>
                                       <h4 className="mb-0">914.9K</h4>
                                    </div>
                                 </Card.Body>
                                 <Card.Body className="border-top py-3">
                                    <Row>
                                       <Col xl={12}>
                                          <Table borderless className='vertical-middle'>
                                             <tbody>
                                                <tr>
                                                   <td className="w-55"><ProgressBar now={80} /></td>
                                                   <td className="text-end">135K</td>
                                                </tr>
                                                <tr>
                                                   <td className="w-55"><ProgressBar now={80} /></td>
                                                   <td className="text-end">135K</td>
                                                </tr>
                                                <tr>
                                                   <td className="w-55"><ProgressBar now={80} /></td>
                                                   <td className="text-end">135K</td>
                                                </tr>
                                                <tr>
                                                   <td className="w-55"><ProgressBar now={80} /></td>
                                                   <td className="text-end">135K</td>
                                                </tr>
                                             </tbody>
                                          </Table>
                                       </Col>
                                    </Row>
                                 </Card.Body>
                              </Card>
                           </Col>
                           <Col md={4}>
                              <Row>
                                 <Col xl={6}>
                                    <Card>
                                       <Card.Body>
                                          <div className="card-title-img">
                                             <p className="text-truncate font-size-14 mb-2 text-muted">Intent</p>
                                             <button type="button" className="btn btn-light font-size-12 btn-rounded">Commercial</button>
                                          </div>
                                       </Card.Body>
                                    </Card>
                                 </Col>
                                 <Col xl={6}>
                                    <Card>
                                       <Card.Body>
                                          <Row>
                                             <Col xs={5}>
                                                <div className="card-title-img">
                                                   <p className="text-truncate font-size-14 mb-2 text-muted">Results</p>
                                                   <h6 className="mb-0">1.3B</h6>
                                                </div>
                                             </Col>
                                             <Col xs={7}>
                                                <div className="card-title-img">
                                                   <div className="review-data">
                                                      <p className="text-truncate font-size-14 mb-2 text-muted">SF</p>
                                                      <i className="ri-map-pin-2-fill gicon"></i>
                                                      <i className="ri-star-fill gicon"></i> +5
                                                   </div>
                                                </div>
                                             </Col>
                                          </Row>
                                       </Card.Body>
                                    </Card>
                                 </Col>
                                 <Col xl={6}>
                                    <Card>
                                       <Card.Body>
                                          <div className="card-title-img">
                                             <p className="text-truncate font-size-14 mb-2 text-muted">Trend</p>
                                          </div>
                                       </Card.Body>
                                    </Card>
                                 </Col>
                                 <Col xl={6}>
                                    <Card>
                                       <Card.Body>
                                          <Row className="g-3">
                                             <Col xs={5}>
                                                <div className="card-title-img">
                                                   <p className="text-truncate font-size-14 mb-2 text-muted">CPC</p>
                                                   <h6 className="mb-0">$6.70</h6>
                                                </div>
                                             </Col>
                                             <Col xs={7}>
                                                <div className="card-title-img">
                                                   <p className="text-truncate font-size-14 mb-2 text-muted">Com.</p>
                                                   <h6 className="mb-0">$6.70</h6>
                                                </div>
                                             </Col>
                                             <Col xs={5}>
                                                <div className="card-title-img">
                                                   <p className="text-truncate font-size-14 mb-2 text-muted">PLA</p>
                                                   <h6 className="mb-0">5</h6>
                                                </div>
                                             </Col>
                                             <Col xs={7}>
                                                <div className="card-title-img">
                                                   <p className="text-truncate font-size-14 mb-2 text-muted">Ads</p>
                                                   <h6 className="mb-0">19</h6>
                                                </div>
                                             </Col>
                                          </Row>
                                       </Card.Body>
                                    </Card>
                                 </Col>
                              </Row>
                           </Col>
                        </Row>
                        <Row>
                           <Col lg={4}>
                              <Card>
                                 <Card.Body>
                                    <div className="d-flex">
                                       <div className="flex-1 overflow-hidden">
                                          <p className="text-truncate font-size-14 mb-2">Keyword Variations</p>
                                          <h4 className="mb-0 blue">376.7K</h4>
                                       </div>
                                       <div className="flex-1  overflow-hidden">
                                          <p className="text-truncate font-size-14 mb-2 float-end">Keyword Variations</p>
                                       </div>
                                    </div>
                                 </Card.Body>
                                 <Card.Body className="border-top py-3">
                                    <Table responsive className="mb-0 table-lg">
                                       <thead>
                                          <tr>
                                             <th>Keywords</th>
                                             <th>Volume</th>
                                             <th>KD %</th>
                                          </tr>
                                       </thead>
                                       <tbody>
                                          <tr>
                                             <th scope="row" className="smbluetext">seo</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">park seo-joon</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">park seo joon</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">best seo company primelis</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">seo company primelis</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                       </tbody>
                                    </Table>
                                    <button type="button" className="btn btn-primary mt-10">View All 35,658 Keywords</button>
                                 </Card.Body>
                              </Card>
                           </Col>
                           <Col lg={4}>
                              <Card>
                                 <Card.Body>
                                    <div className="d-flex">
                                       <div className="flex-1 overflow-hidden">
                                          <p className="text-truncate font-size-14 mb-2">Keyword Variations</p>
                                          <h4 className="mb-0 blue">376.7K</h4>
                                       </div>
                                       <div className="flex-1  overflow-hidden">
                                          <p className="text-truncate font-size-14 mb-2 float-end">Keyword Variations</p>
                                       </div>
                                    </div>
                                 </Card.Body>
                                 <Card.Body className="border-top py-3">
                                    <Table responsive className="mb-0 table-lg">
                                       <thead>
                                          <tr>
                                             <th>Keywords</th>
                                             <th>Volume</th>
                                             <th>KD %</th>
                                          </tr>
                                       </thead>
                                       <tbody>
                                          <tr>
                                             <th scope="row" className="smbluetext">seo</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">park seo-joon</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="ri-arrow-down-s-fill text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">park seo joon</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">best seo company primelis</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">seo company primelis</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                       </tbody>
                                    </Table>
                                    <button type="button" className="btn btn-primary mt-10">View All 35,658 Keywords</button>
                                 </Card.Body>
                              </Card>
                           </Col>
                           <Col lg={4}>
                              <Card>
                                 <Card.Body>
                                    <div className="d-flex">
                                       <div className="flex-1 overflow-hidden">
                                          <p className="text-truncate font-size-14 mb-2">Keyword Variations</p>
                                          <h4 className="mb-0 blue">376.7K</h4>
                                       </div>
                                       <div className="flex-1  overflow-hidden">
                                          <p className="text-truncate font-size-14 mb-2 float-end">Keyword Variations</p>
                                       </div>
                                    </div>
                                 </Card.Body>
                                 <Card.Body className="border-top py-3">
                                    <Table responsive className="mb-0 table-lg">
                                       <thead>
                                          <tr>
                                             <th>Keywords</th>
                                             <th>Volume</th>
                                             <th>KD %</th>
                                          </tr>
                                       </thead>
                                       <tbody>
                                          <tr>
                                             <th scope="row" className="smbluetext">seo</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">park seo-joon</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">park seo joon</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">best seo company primelis</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                          <tr>
                                             <th scope="row" className="smbluetext">seo company primelis</th>
                                             <td>133K</td>
                                             <td><p className="mb-0 text-truncate">100 <i className="mdi mdi-circle text-primary font-size-10 me-1"></i></p></td>
                                          </tr>
                                       </tbody>
                                    </Table>
                                    <button type="button" className="btn btn-primary mt-10">View All 35,658 Keywords</button>
                                 </Card.Body>
                              </Card>
                           </Col>
                        </Row>
                        <Row>
                           <Col md={12}>
                              <Card>
                                 <Card.Body>
                                    <div className="title-block">
                                       <h4 className="g-title col-form-label gdl">SERP Analysis ~1,250,000,000 results</h4>
                                       <div className="gdr gsp">
                                          <Link to="/" className="btn btn-secondary planbtng font-size-14 "><i className="ri-file-search-fill align-middle me-2"></i>View SERP</Link>
                                          <Link to="/" className="btn btn-secondary planbtng font-size-14 "><i className="ri-file-transfer-fill align-middle me-2"></i>Export</Link>
                                       </div>
                                    </div>
                                    <div className="btn-groups">
                                       <div className="gdl">
                                          <button type="button" className="btn btn-success gr">
                                             1-10 </button>
                                       </div>
                                       <div className="gdl">
                                          <button type="button" className="btn btn-success gr">
                                             10-20 </button>
                                       </div>
                                       <div className="gdl">
                                          <button type="button" className="btn btn-success gr">
                                             20-30 </button>
                                       </div>
                                       <div className="gdl">
                                          <button type="button" className="btn btn-success gr">
                                             30-40 </button>
                                       </div>
                                       <div className="gdl">
                                          <button type="button" className="btn btn-success gr">
                                             40-50 </button>
                                       </div>
                                       <div className="gdl">
                                          <button type="button" className="btn btn-success gr">
                                             50-60 </button>
                                       </div>
                                    </div>
                                    <div className="gtable mt-10">
                                       <Table responsive className="mb-0">
                                          <thead>
                                             <tr>
                                                <th>Index</th>
                                                <th>URL in SERP </th>
                                                <th>Total Keyword</th>
                                                <th>Average Positions</th>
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
                                                <td>aenean non accumsan ante. duis et risus accumsan sem tempus porta nec sit amet est. sed ut <Link to="/">https://developers.google.com/search/docs/beginner/seo-starter-guide</Link></td>
                                                <td><i className="ri-add-line gicon"></i> 5</td>
                                                <td>
                                                   <div className="text-success"><i className="ri-arrow-down-s-fill text-success font-size-14"> </i>4</div>
                                                </td>
                                             </tr>
                                             <tr>
                                                <td className="nowrap">
                                                   <div className="form-check">
                                                      <input type="checkbox" className="form-check-input" id="ordercheck" />
                                                      <label className="form-check-label mb-0" htmlFor="ordercheck">&nbsp;</label>
                                                   </div>
                                                   <span className="dib">1</span>
                                                </td>
                                                <td>aenean non accumsan ante. duis et risus accumsan sem tempus porta nec sit amet est. sed ut <Link to="/">https://developers.google.com/search/docs/beginner/seo-starter-guide</Link></td>
                                                <td><i className="ri-add-line gicon"></i> 5</td>
                                                <td>
                                                   <div className="text-success"><i className="ri-arrow-down-s-fill text-success font-size-14"> </i>4</div>
                                                </td>
                                             </tr>
                                             <tr>
                                                <td className="nowrap">
                                                   <div className="form-check">
                                                      <input type="checkbox" className="form-check-input" id="ordercheck" />
                                                      <label className="form-check-label mb-0" htmlFor="ordercheck">&nbsp;</label>
                                                   </div>
                                                   <span className="dib">1</span>
                                                </td>
                                                <td>aenean non accumsan ante. duis et risus accumsan sem tempus porta nec sit amet est. sed ut <Link to="/">https://developers.google.com/search/docs/beginner/seo-starter-guide</Link></td>
                                                <td><i className="ri-add-line gicon"></i> 5</td>
                                                <td>
                                                   <div className="text-success"><i className="ri-arrow-down-s-fill text-success font-size-14"> </i>4</div>
                                                </td>
                                             </tr>
                                             <tr>
                                                <td className="nowrap">
                                                   <div className="form-check">
                                                      <input type="checkbox" className="form-check-input" id="ordercheck" />
                                                      <label className="form-check-label mb-0" htmlFor="ordercheck">&nbsp;</label>
                                                   </div>
                                                   <span className="dib">1</span>
                                                </td>
                                                <td>aenean non accumsan ante. duis et risus accumsan sem tempus porta nec sit amet est. sed ut <Link to="/">https://developers.google.com/search/docs/beginner/seo-starter-guide</Link></td>
                                                <td><i className="ri-add-line gicon"></i> 5</td>
                                                <td>
                                                   <div className="text-success"><i className="ri-arrow-down-s-fill text-success font-size-14"> </i>4</div>
                                                </td>
                                             </tr>
                                          </tbody>
                                       </Table>
                                       <button type="button" className="btn btn-primary float-end mt-10">View All</button>
                                    </div>
                                 </Card.Body>
                              </Card>
                           </Col>
                        </Row>
                     </Tab>
                     <Tab eventKey="bulk-analysis" title="Bulk Analysis">Comming Soon</Tab>
                  </Tabs>
               </div>
            </Col>
         </Row>
      </>
   );
}
