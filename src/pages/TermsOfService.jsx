import Legal from './Legal';

const TermsOfService = () => {
  return (
    <Legal title="Terms of Service" lastUpdated="April 2026">
      <h2>1. Acceptance of Terms</h2>
      <p>
        By accessing and using the services provided by Location Technologies ("we," "our," "us"), including our website, APIs (e.g., RouteOptima), and SaaS platforms (e.g., TerraStream), you agree to comply with and be bound by these Terms of Service.
      </p>

      <h2>2. Enterprise Software Licenses</h2>
      <p>
        Use of TerraStream, RouteOptima, and other proprietary tools requires a valid enterprise license. Licenses are non-transferable, non-exclusive, and explicitly for the internal business operations of the purchasing entity.
      </p>

      <h2>3. Data Ownership</h2>
      <p>
        You retain all rights, title, and interest in the raw geospatial data you upload to our platforms. You grant Location Technologies a limited license to process this data solely for the purpose of providing the agreed-upon services.
      </p>

      <h2>4. Service Availability & SLAs</h2>
      <p>
        We strive for 99.9% uptime for our core API services. However, we do not guarantee uninterrupted access. Specific Service Level Agreements (SLAs) are defined in individual enterprise contracts.
      </p>

      <h2>5. Limitation of Liability</h2>
      <p>
        Location Technologies provides spatial intelligence tools for informational and analytical purposes. We are not liable for any direct, indirect, incidental, or consequential damages resulting from business decisions made based on our data models.
      </p>
    </Legal>
  );
};

export default TermsOfService;
