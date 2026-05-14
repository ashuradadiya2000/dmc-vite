import React from 'react'
import { HTMLCode } from '../common_code';
import { url } from '../../../../../global';

const WordpressDocumentation = ({ documentation, inquiry_key,copyToClipboard }) => {
  return (
    <>
      <h5>Contact Form 7 API Integration Documentation</h5>
      <p>This document provides instructions for integrating a Contact Form 7 submission with an external API. It explains how to collect form data, send it to the API, and handle hidden fields (like the user's IP address and current page URL).</p>
      <p className='title-h2'><strong>Table of Contents</strong></p>
      <ul className='table-number-list blue'>
        <li><a href='#introduction'>Introduction</a></li>
        <li><a href='#php_code'>Step 1: Add the PHP Code to Your WordPress Site
          <ul>
            <li><a href='#locate'>Locate Your Theme Functions File</a></li>
            <li><a href='#add_php_code'>Add the PHP Code</a></li>
          </ul>
        </a>
        </li>
        <li><a href='#contact_form'>Step 2: Update the Contact Form Fields</a></li>
        <li><a href='#integration'>Step 3: Test the Integration</a></li>
        <li><a href='#troubleshooting'>Notes and Troubleshooting</a></li>
      </ul>
      <p className='title-h2 title-padding' id="introduction"><strong>1. Introduction</strong></p>
      <p>This integration allows you to send data from Contact Form 7 directly to an external API when the form is submitted. The form fields are mapped to specific parameters that the API requires. The following integration also includes hidden fields to track the user's IP address and the URL of the page where the form is submitted.</p>
      <p className='title-h2 title-padding' id="php_code"><strong>2. Step 1: Add the PHP Code to Your WordPress Site</strong></p>
      <p id="locate" className='title-padding'><strong>Locate Your Theme Functions File</strong></p>
      <ul className='table-number-list'>
        <li>Navigate to your WordPress Admin Dashboard.</li>
        <li>Go to <strong>Appearance {`>`} Theme File Editor</strong>.</li>
        <li>Open the <strong>functions.php</strong> file for your active theme.</li>
      </ul>
      <p className='title-padding' id="add_php_code"><strong>Add the PHP Code</strong></p>
      <p>Copy the following PHP code and paste it into your <strong>functions.php</strong> file.</p>
      <span onClick={() => copyToClipboard(documentation?.wordpress_phpcode)} className='clipboard-btn' > <i className="ri-file-copy-line"></i> Copy </span>
      <pre className="bg-light p-3 rounded">
        {documentation?.wordpress_phpcode}
      </pre>
      <p className='title-h2 title-padding' id="contact_form"><strong>3. Step 2: Update the Contact Form Fields</strong></p>
      <p>In order to ensure that the data is properly captured and sent to the API, the form should include the following input fields. Make sure each field is correctly labeled and matches the expected API parameter name.</p>
      <p>Example markup for your form:</p>

      <span onClick={() => copyToClipboard(documentation?.wordpress_html_code)} className='clipboard-btn' > <i className="ri-file-copy-line"></i> Copy </span>
      <pre className="bg-light p-3 rounded pt-4">
        {documentation?.wordpress_html_code}
      </pre>
      <p className='title-h2'><strong>Notes:</strong></p>
      <ul>
        <li><HTMLCode value="your-name" />,<HTMLCode value="your-email" />,<HTMLCode value="tel-454" />, etc., correspond to the parameters expected by the API.</li>
        <li>The hidden fields <HTMLCode value="user_ip" /> and <HTMLCode value="current_page_url" /> will automatically be added and sent to the API.</li>
      </ul>
      <p className='title-h2 title-padding' id="integration"><strong>4. Step 3: Test the Integration</strong></p>
      <p><strong>Testing Instructions:</strong></p>
      <ul className='table-number-list'>
        <li>Submit the form from the frontend of your site.</li>
        <li>Check that the data is correctly sent to the external API by verifying:
          <ul>
            <li>The API response (check the API logs).</li>
            <li>Your WordPress debug log (located at <HTMLCode value="wp-content/debug.log" />) for any errors.</li>
          </ul>
        </li>
      </ul>
      <p><strong>Expected API Request Format:</strong></p>
      <p>The submitted data will be sent in the following JSON format:</p>
      <pre className="bg-light p-3 rounded">
        {`{
    "name": "John Doe",
    "email": "johndoe@example.com",
    "mobile": "9876543210",
    "url": "https://doeenterprises.com",
    "company_name": "Doe Enterprises",
    "how_did_you_hear": "Google Search",
    "service": "Pest Control",
    "budget": "5000",
    "address": "123 Main Street, Downtown, New York",
    "location": "New York, USA",
    "postcode": "10001",
    "message": "Looking for pest control services to treat termites.",
    "page_url": "https://doeenterprises.com/contact-us",
    "current_page_url": "https://example.com/contact",
    "user_ip": "192.168.1.1"
}
`}
      </pre>
      <p className='title-h2 title-padding' id="troubleshooting"><strong>5. Notes and Troubleshooting</strong></p>
      <p><strong>Common Issues:</strong></p>
      <ul>
        <li><strong>Missing API Key:</strong> Ensure that the <HTMLCode value={inquiry_key} /> is replaced with a valid API key.</li>
        <li><strong>API Endpoint Not Working:</strong> Make sure the API endpoint (<HTMLCode value={`${url}/project-inquiry-store`} />) is active and accepts POST requests with JSON data.</li>
        <li><strong>Debugging:</strong> If the integration isn’t working, check the WordPress debug log located at <HTMLCode value="wp-content/debug.log" /> for any error messages.</li>
      </ul>
      <p>This documentation should help you integrate Contact Form 7 with an external API effectively. If you have any issues, feel free to refer to the official Contact Form 7 documentation or the API provider’s support team</p>
    </>
  )
}

export default WordpressDocumentation
