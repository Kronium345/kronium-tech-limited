import React from 'react';
import { COMPANY } from '../companyInfo';

const Row = ({ label, children }) => (
  <div className="grid gap-1 sm:grid-cols-[180px_1fr] py-3 border-b border-slate-200 dark:border-slate-700 last:border-b-0">
    <dt className="text-sm font-semibold text-gray-600 dark:text-gray-400">{label}</dt>
    <dd className="text-gray-900 dark:text-white">{children}</dd>
  </div>
);

const CompanyInfo = () => {
  return (
    <section id="company" className="bg-white dark:bg-slate-900 py-16 md:py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <div>
          <p className="text-sm font-semibold tracking-wide text-primary uppercase mb-2">
            Company information
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
            {COMPANY.name}
          </h2>
          <dl className="rounded-2xl border border-slate-200 dark:border-slate-700 px-5">
            <Row label="Legal name">{COMPANY.name}</Row>
            <Row label="Company number">{COMPANY.companyNumber}</Row>
            <Row label="Registered in">{COMPANY.registeredIn}</Row>
            <Row label="Registered office">{COMPANY.registeredOffice}</Row>
            {COMPANY.email && (
              <Row label="Email">
                <a className="text-primary hover:underline" href={`mailto:${COMPANY.email}`}>
                  {COMPANY.email}
                </a>
              </Row>
            )}
            <Row label="Phone">
              <a className="text-primary hover:underline" href={`tel:${COMPANY.phone}`}>
                {COMPANY.phone}
              </a>
            </Row>
          </dl>
        </div>

      </div>
    </section>
  );
};

export default CompanyInfo;
