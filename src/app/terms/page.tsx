export default function TermsPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Terms of Service</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Terms and conditions for using our website and services
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-600">
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Acceptance of Terms</h2>
            <p className="mb-6">
              By accessing and using the NextGen Africa Media Group website, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Use of Website</h2>
            <p className="mb-4">You agree to use our website only for lawful purposes. You must not:</p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Use the website in any way that violates applicable laws</li>
              <li>Transmit any harmful or malicious content</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with other users&apos; use of the website</li>
              <li>Scrape or copy content without permission</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Intellectual Property</h2>
            <p className="mb-6">
              All content on this website, including text, graphics, logos, images, and videos, is the property of NextGen Africa Media Group or our content partners and is protected by copyright and other intellectual property laws.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">User Submissions</h2>
            <p className="mb-4">When you submit content to us (news tips, applications, etc.):</p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>You grant us permission to use, edit, and publish the content</li>
              <li>You confirm that the information is accurate to your knowledge</li>
              <li>You retain your rights but grant us a license to use the content</li>
              <li>You are responsible for any content you submit</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Disclaimer</h2>
            <p className="mb-6">
              The information on this website is provided for general information purposes only. While we strive for accuracy, we make no warranties about the completeness, reliability, or accuracy of this information.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Limitation of Liability</h2>
            <p className="mb-6">
              NextGen Africa Media Group shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the website.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Changes to Terms</h2>
            <p className="mb-6">
              We reserve the right to modify these terms at any time. We will notify users of significant changes by posting a notice on our website.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Governing Law</h2>
            <p className="mb-6">
              These terms shall be governed by and construed in accordance with the laws of the Democratic Republic of Congo.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact Information</h2>
            <p className="mb-6">
              For questions about these terms, please contact us at{" "}
              <a href="mailto:info@ngamediagroup.com" className="text-red-600 hover:text-red-700">info@ngamediagroup.com</a>.
            </p>

            <p className="text-sm text-gray-500 mt-8">
              Last updated: April 2026
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
