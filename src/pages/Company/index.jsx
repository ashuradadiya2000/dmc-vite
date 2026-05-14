import React from 'react';
import CompanyTable from './Company-List';
import { Link } from 'react-router-dom';

export default function Company() {
  return (
    <>
      <div className="breadcrumb">
        <li><Link to="/project">Project</Link></li>
        <li>Create Company</li>
      </div>
      <CompanyTable />
    </>
  );
}
