import React from 'react'
import { CopyClipboard, HTMLCode, HTMLPreCode } from '../common_code';
import { url } from '../../../../../global';

const NextDocumentation = ({ inquiry_key, documentation }) => {
  return (
    <>
      <h5>Next.js API Integration Documentation</h5>
      <p className='title-h2'><strong>Table of Contents</strong></p>
      <ul className='table-number-list blue'>
        <li><a href='#overview'>Overview</a></li>
        <li><a href='#prerequisites'>Prerequisites</a></li>
        <li><a href='#api_integration'>Step 1: Add the PHP Code to Your WordPress Site
          <ul>
            <li><a href='#step_1'>Step 1: Define the API Endpoint</a></li>
            <li><a href='#step_2'>Step 2: Create a FormData Object</a></li>
            <li><a href='#step_3'>Step 3: Set Up Request Options</a></li>
            <li><a href='#step_4'>Step 4: Send the Request Using fetch</a></li>
            <li><a href='#step_5'>Step 5: Handle the API Response</a></li>
            <li><a href='#step_6'>Step 6: Process the API Response</a></li>
            <li><a href='#step_7'>Step 7: Handle Errors</a></li>
          </ul>
        </a>
        </li>
        <li><a href='#full_code'>Full Code Example</a></li>
        <li><a href='#expected_output'>Expected Output</a></li>
        <li><a href='#error_handling'>Error Handling</a></li>
        <li><a href='#implementation'>Next.js API Route Implementation (Optional)</a></li>
      </ul>
      <p className='title-h2 title-padding' id="overview"><strong>Overview</strong></p>
      <p>This document outlines the steps required to integrate the project-inquiry-store API into a Next.js application. The API accepts a POST request with form data and requires an authentication key.</p>
      <p className='title-h2 title-padding' id="prerequisites"><strong>Prerequisites</strong></p>
      <ul className='table-number-list'>
        <li>A Next.js application setup.</li>
        <li>Access to the API documentation.</li>
        <li>The <HTMLCode value={inquiry_key} /> provided by the API.</li>
      </ul>
      <p className='title-h2 title-padding' id="api_integration"><strong>Steps for API Integration</strong></p>
      <p className='title-padding' id="step_1"><strong>Step 1: Define the API Endpoint</strong></p>
      <p>Set the API endpoint URL as specified in the API documentation.</p>
      <p><HTMLPreCode code={<>const url = '{`${url}/project-inquiry-store`}'</>} /></p>
      <p className='title-padding' id="step_2"><strong>Step 2: Create a FormData Object</strong></p>
      <p>Use the <HTMLCode value="FormData" /> object to append the required fields as key-value pairs. This simulates how form data is submitted in an HTML form.</p>
      <p><strong>The <HTMLCode value="formData" /> varies from project to project and you do not have to send all the parameters necessarily in the <HTMLCode value="formData" /> , please append the available information only and avoid sending null or falsy values for the remaining parameters which are not available in the project.
      </strong></p>
      <CopyClipboard value={documentation?.nextformdata} />
      <HTMLPreCode code={documentation?.nextformdata}
      />
      <p className='title-padding' id="step_3"><strong>Step 3: Set Up Request Options</strong></p>
      <p>Configure the HTTP request with the <HTMLCode value="POST" /> method, necessary headers, and the FormData object.</p>
      <HTMLPreCode code={`const options = {
  method: 'POST',
  headers: {
    'inquiry-key': '${inquiry_key}',
  },
  body: formData,
};
`}
      />
      <p className='title-padding' id="step_4"><strong>Step 4: Send the Request Using fetch</strong></p>
      <p>Use the <HTMLCode value="fetch" /> function to send the POST request.</p>
      <HTMLPreCode code={`fetch(url, options)`} />
      <p className='title-padding' id="step_5"><strong>Step 5: Handle the API Response</strong></p>
      <p>Check the response status and parse the JSON data.</p>
      <HTMLPreCode code={`.then(response => {
    if (!response.ok) {
      throw new Error(\`Error: \${response.status}\`);
    }
    return response.json();
  })
`} />
      <p className='title-padding' id="step_6"><strong>Step 6: Process the API Response</strong></p>
      <p>Log the response to the console or process it as required.</p>
      <HTMLPreCode code={`.then(data => {
    console.log('Success:', data);
  })`} />
      <p className='title-padding' id="step_7"><strong>Step 7: Handle Errors</strong></p>
      <p>Catch any errors and log them for debugging purposes.</p>
      <HTMLPreCode code={`.catch(error => {
    console.error('Error:', error.message);
  });
`} />
      <p className='title-h2 title-padding' id="full_code"><strong>Full Code Example</strong></p>
      <CopyClipboard value={documentation?.nextfullcode} />
      <HTMLPreCode code={documentation?.nextfullcode} />
      <p className='title-h2 title-padding' id="expected_output"><strong>Expected Output</strong></p>
      <p className='title-padding' id="add_php_code"><strong>On Success:</strong></p>
      <HTMLPreCode code={`{
  "status": "success",
  "message": "Your inquiry has been successfully submitted."
}
`} />
      <p className='title-padding' id="add_php_code"><strong>On Error:</strong></p>
      <HTMLPreCode code={`{
  "status": "error",
  "message": "Invalid or missing parameters."
}
`} />
      <p className='title-h2 title-padding' id="error_handling"><strong>Error Handling</strong></p>
      <ul className='table-number-list'>
        <li><strong>Step 1: Add the PHP Code to Your WordPress Site</strong>
          <ul>
            <li>Missing fields in the request body.</li>
            <li>Invalid authentication key.</li>
            <li>Network errors or server downtime.</li>
          </ul>
        </li>
        <li><strong>Debugging Tips:</strong>
          <ul>
            <li>Verify all required fields are appended to <HTMLCode value="FormData" />.</li>
            <li>Confirm the <HTMLCode value={inquiry_key} /> is valid and correctly included.</li>
            <li>Check the API endpoint URL.</li>
          </ul>
        </li>
        <li>Expected Output</li>
        <li>Error Handling</li>
        <li>Next.js API Route Implementation (Optional)</li>
      </ul>
      <p className='title-h2 title-padding' id="implementation"><strong>Next.js API Route Implementation (Optional)</strong></p>
      <p>You can create a Next.js API route to encapsulate the above logic and call the API from your client-side code.</p>
      <p className='title-padding' id="add_php_code"><strong>Example:</strong></p>
      <p><HTMLCode value="**File: **/apps/api/submitInquiry.js" /></p>
      <CopyClipboard value={documentation?.implementationCode} />
      <HTMLPreCode code={documentation?.implementationCode} />
      <p className='title-padding' id="add_php_code"><strong>Client-Side Call:</strong></p>
      <CopyClipboard value={documentation?.clientCode} />
      <HTMLPreCode code={documentation?.clientCode} />
    </>
  )
}

export default NextDocumentation
