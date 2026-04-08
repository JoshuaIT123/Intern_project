export default function GuidelinesPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-6">Community Guidelines</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Standards for engaging with NextGen Africa Media Group
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-600">
            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Commitment</h2>
            <p className="mb-6">
              NextGen Africa Media Group is committed to fostering a respectful, informative, and inclusive community. These guidelines outline our expectations for all users of our platform.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Respectful Engagement</h2>
            <p className="mb-4">We expect all community members to:</p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Treat others with respect and dignity</li>
              <li>Avoid hate speech, discrimination, or harassment</li>
              <li>Engage in constructive dialogue</li>
              <li>Respect diverse opinions and perspectives</li>
              <li>Refrain from personal attacks or trolling</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Content Standards</h2>
            <p className="mb-4">When submitting content or comments:</p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Ensure information is accurate and verifiable</li>
              <li>Do not spread misinformation or fake news</li>
              <li>Respect copyright and intellectual property</li>
              <li>Avoid graphic or disturbing content without context</li>
              <li>Do not post spam or promotional material</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">News Submission Guidelines</h2>
            <p className="mb-4">For those submitting news tips or stories:</p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Provide sources when possible</li>
              <li>Include specific dates, times, and locations</li>
              <li>Attach supporting evidence (photos, videos, documents)</li>
              <li>Respect the privacy of individuals mentioned</li>
              <li>Understand that we may edit for clarity and accuracy</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Journalistic Integrity</h2>
            <p className="mb-6">
              We adhere to the highest standards of journalistic ethics. Our reporting is:
            </p>
            <ul className="list-disc pl-6 mb-6 space-y-2">
              <li>Fact-based and thoroughly researched</li>
              <li>Balanced and fair in coverage</li>
              <li>Transparent about sources and methods</li>
              <li>Independent from political or commercial influence</li>
              <li>Respectful of the communities we serve</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Protection of Sources</h2>
            <p className="mb-6">
              We take source protection seriously. Anonymous sources are protected, and we never reveal confidential information without consent. Whistleblowers and those sharing sensitive information can trust our commitment to confidentiality.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Enforcement</h2>
            <p className="mb-6">
              Violations of these guidelines may result in content removal, account suspension, or permanent banning from our platforms. Serious violations may be reported to appropriate authorities.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Reporting Concerns</h2>
            <p className="mb-6">
              If you encounter content that violates these guidelines or have concerns about our coverage, please contact us at{" "}
              <a href="mailto:info@ngamediagroup.com" className="text-red-600 hover:text-red-700">info@ngamediagroup.com</a>.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Updates to Guidelines</h2>
            <p className="mb-6">
              These guidelines may be updated periodically to reflect changes in our services or community needs. Updates will be posted on this page.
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
