import React from 'react'
import { Card } from 'react-bootstrap'
import { url } from '../../../../../global'

const ApiDocumentationTable = ({inquiry_key}) => {
  return (
    <>
      <Card className="p-4 shadow-sm border-0 rounded mb-0">
        <h5>API Documentation: Project Inquiry Submission</h5>
        <hr />
        <p><strong>Endpoint:</strong></p>
        <p>
          <code className="bg-light p-2 rounded">
            POST {`${url}/project-inquiry-store`}
          </code>
        </p>
        <p>
          <strong>Headers:</strong>
        </p>
        <div className="table-responsive">
          <table className='table api-table table-bordered'>
            <thead>
              <tr>
                <th>Key</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">
                  inquiry-key:
                </code></td>
                <td><code className="bg-light p-1 d-inline-block rounded">
                  {inquiry_key}
                </code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className='mb-1'>
          <strong>Request Body Parameters:</strong>
        </p>
        <p className='mb-3'>This API expects a <strong style={{ fontWeight: 600 }}>multipart form-data</strong> request with the following parameters:</p>
        <div className="table-responsive">
          <table className='table api-table table-bordered'>
            <thead>
              <tr>
                <th>Parameter</th>
                <th>Type</th>
                <th>Description</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">name*</code></td>
                <td>string</td>
                <td>Full name of the individual or the contact person for the inquiry.</td>
                <td><code className="bg-light p-1 d-inline-block rounded">John Doe</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">mobile*</code></td>
                <td>string</td>
                <td>10-digit contact number for reaching the user.	</td>
                <td><code className="bg-light p-1 d-inline-block rounded">9876543210</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">email</code></td>
                <td>string</td>
                <td>Valid email address for communication.	</td>
                <td><code className="bg-light p-1 d-inline-block rounded">johndoe@example.com
                </code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">how_did_you_hear</code></td>
                <td>string</td>
                <td>How the user came to know about your service (e.g., Google Search, Social Media).</td>
                <td><code className="bg-light p-1 d-inline-block rounded">Google Search</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">company_name</code></td>
                <td>string</td>
                <td>Name of the company or organization making the inquiry.	</td>
                <td><code className="bg-light p-1 d-inline-block rounded">Doe Enterprises
                </code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">url</code></td>
                <td>string</td>
                <td>Website URL (if applicable).</td>
                <td><code className="bg-light p-1 d-inline-block rounded">https://doeenterprises.com</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">service</code></td>
                <td>string</td>
                <td>Service or product requested by the user.</td>
                <td><code className="bg-light p-1 d-inline-block rounded">Pest Control</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">budget</code></td>
                <td>string</td>
                <td>Estimated budget for the service.	</td>
                <td><code className="bg-light p-1 d-inline-block rounded">5000</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">address</code></td>
                <td>string</td>
                <td>Complete postal address of the person or company making the inquiry.</td>
                <td><code className="bg-light p-1 d-inline-block rounded">123 Main Street, Downtown, New York</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">location</code></td>
                <td>string</td>
                <td>Location of the inquiry (e.g., city, state, country).</td>
                <td><code className="bg-light p-1 d-inline-block rounded">New York, USA</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">postcode</code></td>
                <td>string</td>
                <td>Area’s postal code (ZIP code).</td>
                <td><code className="bg-light p-1 d-inline-block rounded">10001</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">message</code></td>
                <td>string</td>
                <td>Custom user message describing their inquiry or requirements.</td>
                <td><code className="bg-light p-1 d-inline-block rounded">Looking for pest control services to treat termites.</code></td>
              </tr>
              <tr>
                <td className='white-space'><code className="bg-light p-1 d-inline-block rounded">page_url</code></td>
                <td>string</td>
                <td>The URL of the webpage from where the inquiry originated.</td>
                <td><code className="bg-light p-1 d-inline-block rounded">https://doeenterprises.com/contact-us</code></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}

export default ApiDocumentationTable
