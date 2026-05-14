import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Tab, Nav } from "react-bootstrap";
import { Link, useParams } from 'react-router-dom';
import { GetProjectInquiryId } from '../../../services/crm';
import { toast } from 'react-toastify';
import { url } from '../../../global';
import NextDocumentation from './component/next-documentation';
import WordpressDocumentation from './component/wordpress-documentation';
import ApiDocumentationTable from './component/api-documentation-table';
import { errorToast } from '../../../helper';

const ApiDocumentation = () => {
  const { id } = useParams();
  const [projectInquiryId, setProjectInquiryId] = useState('');
  const [activeTab, setActiveTab] = useState('curl');
  const [documentation, setDocumentation] = useState('');

  const fetchProjectInquiry = async () => {
    try {
      const { data, status } = await GetProjectInquiryId(atob(id));
      if (status === 200) {
        setProjectInquiryId(data?.data);
      }
    } catch (error) {
       
      errorToast(error);
    }
  };

  useEffect(() => {
    fetchProjectInquiry();
  }, [id]);

  // Generate the curl request string
  useEffect(() => {
    if (projectInquiryId) {
      const newCurlRequest = `curl --location -g '${url}/project-inquiry-store' \\
--header 'inquiry-key: ${projectInquiryId}' \\
--form 'name="John Doe"' \\
--form 'email="johndoe@example.com"' \\
--form 'mobile="9876543210"' \\
--form 'how_did_you_hear="Google Search"' \\
--form 'company_name="Doe Enterprises"' \\
--form 'url="https://doeenterprises.com"' \\
--form 'service="Pest Control"' \\
--form 'budget="5000"' \\
--form 'address="123 Main Street, Downtown, New York"' \\
--form 'postcode="10001"' \\
--form 'location="New York, USA"' \\
--form 'message="Looking for pest control services to treat termites."' \\
--form 'page_url="https://doeenterprises.com/contact-us"' \\
      `;

      const newWordpressRequest = `function send_inquiry_to_api($cf7) {
  $submission = WPCF7_Submission::get_instance();

  if ($submission) {
    // Get submitted data
    $data = $submission->get_posted_data();

    // Prepare API data
    $api_url = '${url}/project-inquiry-store';
    $api_key = ${projectInquiryId};

    // Initialize API body
    $api_body = [];

    // Add fields to API body only if they are present
    if (!empty($data['your-name'])) {
        $api_body['name'] = sanitize_text_field($data['your-name']);
    }
    if (!empty($data['your-email'])) {
        $api_body['email'] = sanitize_email($data['your-email']);
    }
    if (!empty($data['tel-454'])) {
        $api_body['mobile'] = sanitize_text_field($data['tel-454']);
    }
    if (!empty($data['your-address'])) {
        $api_body['address'] = sanitize_textarea_field($data['your-address']);
    }
    if (!empty($data['your-message'])) {
        $api_body['message'] = sanitize_textarea_field($data['your-message']);
    }
    if (!empty($data['your-postcode'])) {
        $api_body['postcode'] = sanitize_textarea_field($data['your-postcode']);
    }
    if (!empty($data['your-company'])) {
        $api_body['company_name'] = sanitize_textarea_field($data['your-company']);
    }
    if (!empty($data['your-service'])) {
        $api_body['service'] = sanitize_textarea_field($data['your-service']);
    }
    if (!empty($data['your-budget'])) {
        $api_body['budget'] = sanitize_textarea_field($data['your-budget']);
    }
    if (!empty($data['your-project'])) {
        $api_body['location'] = sanitize_text_field($data['your-project']);
    }
$hear_value = !empty($data['how-did-you-hear']) ? $data['how-did-you-hear'] : 'Not provided';

    if (is_array($hear_value)) {
        $hear_value = implode(', ', array_map('sanitize_text_field', $hear_value));
    } else {
        $hear_value = sanitize_text_field($hear_value);
    }

    // Additional field: how_did_you_hear
    if (!empty($hear_value)) {
      $api_body['how_did_you_hear'] = sanitize_text_field($hear_value);

    }
    else{
        $api_body['how_did_you_hear'] = 'Not provided';
    }

    // Add current page URL dynamically
    if (!empty($submission->get_meta('page_url'))) {
        $api_body['page_url'] = esc_url_raw($submission->get_meta('page_url'));
    } elseif (!empty($_SERVER['HTTP_REFERER'])) {
        $api_body['page_url'] = esc_url_raw($_SERVER['HTTP_REFERER']);
    }

    // Make POST request to the API
    $response = wp_remote_post($api_url, [
        'headers' => [
            'inquiry-key' => ${projectInquiryId},
            'Content-Type' => 'application/json',
        ],
        'body' => json_encode($api_body),
    ]);

    // Log the response (optional)
    if (is_wp_error($response)) {
        error_log('API Error: ' . $response->get_error_message(). wp_remote_retrieve_body($response));
    }
  }
}
add_action('wpcf7_before_send_mail', 'send_inquiry_to_api');`;
      const htmlCode = `[text* your-name placeholder "Your Full Name"]
[email* your-email placeholder "Your Email Address"]
[tel tel-454 placeholder "Your Phone Number"]
[textarea your-message placeholder "Your Message"]
[text your-project placeholder "Your Location"]
[text your-address placeholder "Your Address"]
[text your-postcode placeholder "Your Postcode"]
[text your-company placeholder "Your Company"]
[text your-service placeholder "Your Service"]
[text your-budget placeholder "Your Budget"]
[select* how-did-you-hear "Google" "Social Media" "Friend or Family" "Other"]
[submit "Submit"]`;
      const NextFormData = `const formData = new FormData();
formData.append('name', 'John Doe');
formData.append('email', 'johndoe@example.com');
formData.append('mobile', '9876543210');
formData.append('how_did_you_hear', 'Google Search');
formData.append('company_name', 'Doe Enterprises');
formData.append('url', 'https://doeenterprises.com');
formData.append('service', 'Pest Control');
formData.append('budget', '5000');
formData.append('address', '123 Main Street, Downtown, New York');
formData.append('postcode', '10001');
formData.append('location', 'New York, USA');
formData.append('message', 'Looking for pest control services to treat termites.');
formData.append('page_url', 'https://doeenterprises.com/contact-us');`;
      const NextFullCode = `const url = '${url}/project-inquiry-store';

const formData = new FormData();
formData.append('name', 'John Doe');
formData.append('email', 'johndoe@example.com');
formData.append('mobile', '9876543210');
formData.append('how_did_you_hear', 'Google Search');
formData.append('company_name', 'Doe Enterprises');
formData.append('url', 'https://doeenterprises.com');
formData.append('service', 'Pest Control');
formData.append('budget', '5000');
formData.append('address', '123 Main Street, Downtown, New York');
formData.append('postcode', '10001');
formData.append('location', 'New York, USA');
formData.append('message', 'Looking for pest control services to treat termites.');
formData.append('page_url', 'https://doeenterprises.com/contact-us');

const options = {
  method: 'POST',
  headers: {
    'inquiry-key': '${projectInquiryId}',
  },
  body: formData,
};

fetch(url, options)
  .then(response => {
    if (!response.ok) {
      throw new Error(\`Error: \${response.status}\`);
    }
    return response.json();
  })
  .then(data => {
    console.log('Success:', data);
  })
  .catch(error => {
    console.error('Error:', error.message);
  });`;
      const ImplementationCode = `export default async function handler(req, res) {
    if (req.method !== 'POST') {
      return res.status(405).json({ message: 'Method Not Allowed' });
    }
  
    const url = '${url}/project-inquiry-store';
    const formData = new FormData();
  
    Object.entries(req.body).forEach(([key, value]) => {
      formData.append(key, value);
    });
  
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'inquiry-key': import.meta.env.INQUIRY_KEY,
        },
        body: formData,
      });
  
      const data = await response.json();
  
      if (!response.ok) {
        return res.status(response.status).json(data);
      }
  
      res.status(200).json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
  `;
      const ClientCode = `const response = await fetch('/api/submitInquiry', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'johndoe@example.com',
    // Add other fields here
  }),
});

const data = await response.json();
`;
      setDocumentation((prev) => ({
        ...prev,
        curl_request: newCurlRequest,
        wordpress_phpcode: newWordpressRequest,
        wordpress_html_code: htmlCode,
        nextformdata: NextFormData,
        nextfullcode: NextFullCode,
        implementationCode: ImplementationCode,
        clientCode: ClientCode
      }));
    }
  }, [projectInquiryId]);

  const copyToClipboard = (item) => {
    navigator.clipboard.writeText(item)
      .then(() => {
        toast.success('Curl request copied to clipboard!');
      })
      .catch(err => {
        toast.error('Failed to copy the curl request');
        console.error('Copying to clipboard failed', err);
      });
  };

  return (
    <div className="container mt-5 api-documentation-wrap">
      <h2 className="text-center mb-4">API Documentation</h2>
      <Row className='g-4'>
        <Col md={6}>
          <ApiDocumentationTable
            inquiry_key={projectInquiryId}
          />
        </Col>
        <Col md={6}>
          <Card className="p-4 shadow-sm border-0 rounded mb-0">
            <h5>Example Request</h5>
            <Tab.Container defaultActiveKey="curl" activeKey={activeTab} onSelect={(key) => setActiveTab(key)}>
              <Nav variant="tabs" className="mb-3">
                <Nav.Item>
                  <Nav.Link eventKey="curl">curl</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="wordpress">Wordpress</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="next">Next.js</Nav.Link>
                </Nav.Item>
              </Nav>
              <Tab.Content>
                <Tab.Pane eventKey="curl">
                  <p><strong>Example cURL Request:</strong></p>
                  <span onClick={() => copyToClipboard(documentation?.curl_request)} className='clipboard-btn' > <i className="ri-file-copy-line"></i> Copy </span>
                  <pre className="bg-light p-3 rounded">
                    {documentation?.curl_request}
                  </pre>
                  <p><strong>Success Response:</strong></p>
                  <ul>
                    <li><strong>Code:</strong> 200 OK</li>
                    <li><strong>Body:</strong></li>
                  </ul>
                  <pre className="bg-light p-3 rounded">
                    {`{
  "status": "success",
  "message": "Your inquiry has been successfully submitted."
}`}
                  </pre>
                  <p><strong>Error Response:</strong></p>
                  <ul>
                    <li>
                      <strong>Code:</strong> 421 Bad Request
                    </li>
                    <li>
                      <strong>Body:</strong>
                    </li>
                  </ul>
                  <pre className="bg-light p-3 rounded">
                    {`{
  "status": "error",
  "message": "Invalid or missing parameters."
}`}
                  </pre>
                  <p><strong>Notes:</strong></p>
                  <ul>
                    <li>Ensure that all fields are correctly filled and formatted.</li>
                    <li>The <code className="bg-light p-1 d-inline-block rounded">{projectInquiryId}</code> header is required for authorization to process the request.</li>
                  </ul>
                  <p>This documentation gives a detailed overview of how to use the provided cURL request to submit an inquiry via the API.</p>
                </Tab.Pane>
                <Tab.Pane eventKey="wordpress">
                  <WordpressDocumentation
                    inquiry_key={projectInquiryId}
                    documentation={documentation}
                    copyToClipboard={copyToClipboard}
                  />
                </Tab.Pane>
                <Tab.Pane eventKey="next">
                  <NextDocumentation
                    inquiry_key={projectInquiryId}
                    documentation={documentation}
                  />
                </Tab.Pane>
              </Tab.Content>
            </Tab.Container>
            <p>If you need any assistance,please contact our support team at <Link style={{ color: '#45025e', fontWeight: 500 }} to="mailto:support@dmcockpit.com">support@dmcockpit.com</Link>.</p>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default ApiDocumentation;
