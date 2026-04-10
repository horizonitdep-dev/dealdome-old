import { ArrowLeft, Mail } from "lucide-react";
import Link from "next/link";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Terms of Service
          </h1>
          <p className="text-gray-600">Last updated: December 26, 2025</p>
        </div>

        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed">
            Welcome to <strong className="text-blue-600">DealDome</strong>.
            These Terms and Conditions (&quot;Terms&quot;) govern your access to
            and use of the DealDome platform, including our website, mobile
            application, and related services (collectively, the
            &quot;Platform&quot;). By accessing or using the Platform, you agree
            to be bound by these Terms. If you do not agree, please do not use
            the Platform.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              1. Eligibility
            </h2>
            <p className="text-gray-700">
              You must be at least 18 years old or the legal age of majority in
              your jurisdiction to use DealDome. By using the Platform, you
              represent and warrant that you meet these requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              2. Use of the Platform
            </h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                You may use DealDome only for lawful purposes and in accordance
                with these Terms.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                You agree not to misuse the Platform by knowingly introducing
                viruses or attempting unauthorized access.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                You must not use any automated means to extract data from
                DealDome without our prior written consent.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              3. Deals and Promotions
            </h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                DealDome displays deals, offers, and promotions provided by
                third-party sellers (&quot;Sellers&quot;).
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                DealDome does not guarantee the availability, quality, or
                accuracy of any deal listed.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Redemption or purchase of deals is subject to the individual
                Seller&apos;s terms and conditions.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                We are not responsible for any disputes, refunds, or issues
                arising between you and the Seller.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              4. User Accounts
            </h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                You may be required to register an account to access certain
                features.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                You are responsible for maintaining the confidentiality of your
                account credentials.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                You agree to provide accurate, complete, and current information
                when creating an account.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              5. Intellectual Property
            </h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                All content on DealDome, including logos, text, images, and
                software, is the property of DealDome or its licensors.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                You may not reproduce, distribute, or create derivative works
                from our content without written permission.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              6. Privacy
            </h2>
            <p className="text-gray-700">
              Your privacy is important to us. Please refer to our{" "}
              <a
                href="/privacy"
                className="text-blue-600 hover:underline font-semibold"
              >
                Privacy Policy
              </a>{" "}
              to understand how we collect, use, and share your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              7. Termination
            </h2>
            <p className="text-gray-700">
              We may suspend or terminate your access to the Platform at any
              time and without notice if you violate these Terms or engage in
              harmful behavior.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              8. Limitation of Liability
            </h2>
            <p className="text-gray-700 mb-4">
              To the fullest extent permitted by law:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                DealDome shall not be liable for any indirect, incidental,
                special, or consequential damages.
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                DealDome does not guarantee uninterrupted access to the Platform
                or error-free content.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              9. Third-Party Links
            </h2>
            <p className="text-gray-700">
              DealDome may contain links to third-party websites. We are not
              responsible for the content or privacy practices of such websites.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              10. Changes to These Terms
            </h2>
            <p className="text-gray-700">
              We may update these Terms at any time. Continued use of the
              Platform after changes means you accept the revised Terms. We
              encourage users to review them periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              11. Governing Law
            </h2>
            <p className="text-gray-700">
              These Terms are governed by and construed in accordance with the
              laws of [Your Jurisdiction], without regard to its conflict of law
              provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              12. Contact Us
            </h2>
            <p className="text-gray-700 mb-4">
              If you have questions about these Terms, you may contact us at:
            </p>
            <div className="flex items-center space-x-2 text-blue-600 font-semibold">
              <Mail className="w-5 h-5" />
              <a href="mailto:support@dealdome.com" className="hover:underline">
                support@dealdome.com
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
