import { ArrowLeft, Mail } from "lucide-react";
import Link from "next/link";

const PrivacyPolicy = () => {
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
            Privacy Policy
          </h1>
          <p className="text-gray-600">Last updated: June 22, 2025</p>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-700 leading-relaxed">
            At <strong className="text-blue-600">DealDome</strong>, your privacy
            is important to us. This Privacy Policy outlines how we collect,
            use, and protect your personal information when you use our
            platform, which includes our website, mobile applications, and
            related services (collectively, the Platform).
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              1. Information We Collect
            </h2>
            <p className="text-gray-700 mb-4">
              We collect personal information directly from you when you use
              DealDome, including:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Name
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Email address
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Phone number in Sign up (Optional)
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Phone number in add posting
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Address
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Profile picture
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Login credentials via Google (only standard profile information
                such as name, email, and profile picture)
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Login credentials via Apple (only standard profile information
                such as name, email, and profile picture)
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Location data (if permission is granted)
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Device and browser information
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Deal interaction history (e.g., saved deals, redemptions,
                clicks)
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              2. How We Use Your Information
            </h2>
            <p className="text-gray-700 mb-4">We use your information to:</p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Create and manage your DealDome account
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Personalize your experience on the platform
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Show deals relevant to your interests and location
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Communicate with you about offers, updates, and support
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Improve our platform&apos;s functionality and user experience
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Detect and prevent fraud or abuse
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              3. Google Login and Third-Party Services
            </h2>
            <p className="text-gray-700">
              When you sign in with Google, we only access basic profile
              information (name, email, profile picture) in accordance with
              Google&apos;s authentication policies. We do not access your
              password or any other sensitive Google account data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              4. Data Sharing and Disclosure
            </h2>
            <p className="text-gray-700 mb-4 font-semibold">
              We do not sell your personal information.
            </p>
            <p className="text-gray-700 mb-4">
              We may share your information with:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Trusted third-party service providers who assist with analytics,
                hosting, or communications (under confidentiality agreements)
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Merchants only when you interact directly with their deals
                (e.g., for redemptions or booking)
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Law enforcement or regulatory bodies if required by law
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              5. Data Security
            </h2>
            <p className="text-gray-700">
              We use industry-standard measures to secure your personal
              information, including encryption, secure storage, and access
              controls. However, no method of transmission or storage is 100%
              secure.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              6. Your Choices and Rights
            </h2>
            <p className="text-gray-700 mb-4">You can:</p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Access or update your profile information in your account
                settings
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Delete your account by contacting our support team
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Opt out of marketing emails via the unsubscribe link
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              7. Cookies and Tracking
            </h2>
            <p className="text-gray-700 mb-4">
              We use cookies and similar tracking technologies to:
            </p>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Remember your preferences
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Understand user behavior
              </li>
              <li className="flex items-start">
                <span className="w-2 h-2 bg-indigo-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                Improve performance and personalize content
              </li>
            </ul>
            <p className="text-gray-700 mt-4">
              You can manage cookie preferences through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              8. Children&apos;s Privacy
            </h2>
            <p className="text-gray-700">
              DealDome is not intended for children under 13. We do not
              knowingly collect personal information from anyone under that age.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              9. Changes to This Policy
            </h2>
            <p className="text-gray-700">
              We may update this Privacy Policy from time to time. If we make
              material changes, we will notify you through the platform or by
              email.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-blue-100 pb-2 mt-4">
              10. Contact Us
            </h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about this Privacy Policy, please
              contact us at:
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

export default PrivacyPolicy;
