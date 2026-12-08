import React from 'react';
import SEO from '../components/SEO';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-20 px-4 font-sans">
      <SEO
        title="Privacy Policy"
        description="StudiRad Privacy Policy explaining how we collect, use, store, protect, and manage personal information on our website and mobile application."
      />
      <div className="container mx-auto max-w-4xl bg-white rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 shadow-sm border border-slate-100">
        <div className="border-b border-slate-100 pb-8 mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-600 mb-3">
            Legal &amp; Compliance
          </p>
          <h1 className="text-3xl md:text-4xl font-black text-[#002147] tracking-tight mb-3">
            STUDIRAD PRIVACY POLICY
          </h1>
          <p className="text-sm font-medium text-slate-500">
            Effective date: <span className="text-slate-800 font-semibold">1st January 2026</span>
          </p>
        </div>

        <div className="space-y-10 text-slate-600 leading-relaxed">
          {/* 1. Introduction */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#002147]">1. Introduction</h2>
            <p>
              StudiRad (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is an educational and
              professional development platform designed for radiography students and professionals.
            </p>
            <p>
              This Privacy Policy explains how StudiRad collects, uses, stores, protects and manages
              personal information when you use our website and mobile application.
            </p>
            <p>By using StudiRad, you acknowledge the practices described in this policy.</p>
          </section>

          {/* 2. Information We Collect */}
          <section className="space-y-5">
            <h2 className="text-lg font-bold text-[#002147]">2. Information We Collect</h2>
            <p>
              Depending on how you use StudiRad, we may collect the following information:
            </p>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-slate-900">Account Information</h3>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Name</li>
                <li>Email address</li>
                <li>Authentication information</li>
                <li>Profile information voluntarily provided by users</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-slate-900">
                Learning and Usage Information
              </h3>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Courses and learning materials accessed</li>
                <li>Learning activities and interactions</li>
                <li>Questions submitted to the AI Tutor</li>
                <li>User feedback and support requests</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-slate-900">User-Submitted Content</h3>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Documents and files uploaded by users</li>
                <li>Information included in messages, questions or other submissions</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-base font-semibold text-slate-900">Technical Information</h3>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Device and application information</li>
                <li>Log and diagnostic information</li>
                <li>Information necessary to maintain application security and functionality</li>
              </ul>
            </div>
          </section>

          {/* 3. How We Use Your Information */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#002147]">3. How We Use Your Information</h2>
            <p>We use collected information to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Create and manage user accounts.</li>
              <li>Provide access to learning materials, courses and educational resources.</li>
              <li>Deliver AI-assisted learning features.</li>
              <li>Store and process user-uploaded documents.</li>
              <li>Improve application performance and user experience.</li>
              <li>Respond to enquiries and provide technical support.</li>
              <li>Maintain platform security and prevent misuse.</li>
            </ul>
          </section>

          {/* 4. Third-Party Services */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#002147]">4. Third-Party Services</h2>
            <p>
              StudiRad uses third-party technology providers to support its services. These may
              include:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-slate-900">Firebase (Google):</strong> Used for user
                authentication, account management and associated application data.
              </li>
              <li>
                <strong className="text-slate-900">Google Gemini:</strong> Used to provide
                AI-assisted educational features. Information submitted to the AI Tutor may be
                processed by Google&apos;s AI services.
              </li>
              <li>
                <strong className="text-slate-900">Cloudinary:</strong> Used for cloud-based
                storage and delivery of user-uploaded files and other media where applicable.
              </li>
            </ul>
            <p>
              These providers process information according to their respective privacy policies and
              applicable service arrangements.
            </p>
            <p className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-700 font-medium">
              We do not include Paystack payment processing in the current version of the StudiRad
              mobile application.
            </p>
          </section>

          {/* 5. Data Sharing */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#002147]">5. Data Sharing</h2>
            <p>We do not sell users&apos; personal information.</p>
            <p>
              We may share information with service providers where necessary to operate, maintain
              and improve StudiRad.
            </p>
            <p>
              Information may also be disclosed where required by applicable law or where necessary
              to protect the security and rights of users and StudiRad.
            </p>
          </section>

          {/* 6. Data Storage and Security */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#002147]">6. Data Storage and Security</h2>
            <p>
              We use third-party infrastructure and appropriate security measures to protect
              information against unauthorised access, alteration, disclosure or destruction.
            </p>
            <p>
              However, no method of electronic storage or internet transmission can be guaranteed to
              be completely secure.
            </p>
          </section>

          {/* 7. Account Deletion */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#002147]">7. Account Deletion</h2>
            <p>
              Users can delete their accounts through the account deletion feature available within
              the StudiRad application.
            </p>
            <p>
              When an account is deleted, the associated Firebase account and personal data linked to
              that account are permanently deleted through our account deletion process.
            </p>
            <p>
              Users who no longer have access to the application can also request account and
              associated data deletion through our website:{' '}
              <a
                href="https://studirad.org/delete-account"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#002147] font-semibold underline hover:text-amber-600 transition-colors break-all"
              >
                https://studirad.org/delete-account
              </a>
            </p>
          </section>

          {/* 8. Children's Privacy */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#002147]">8. Children&apos;s Privacy</h2>
            <p>
              StudiRad is primarily intended for radiography students and professionals. We do not
              knowingly collect personal information from children in violation of applicable laws.
            </p>
            <p>
              Parents or guardians who believe that a child has provided personal information
              inappropriately may contact us.
            </p>
          </section>

          {/* 9. Your Privacy Rights */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#002147]">9. Your Privacy Rights</h2>
            <p>Depending on applicable law, users may have the right to:</p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Request access to their personal information.</li>
              <li>Request correction of inaccurate information.</li>
              <li>Request deletion of their accounts and associated personal information.</li>
              <li>Ask questions about how their information is processed.</li>
            </ul>
          </section>

          {/* 10. Changes to This Policy */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#002147]">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy when our services, technology or legal obligations
              change.
            </p>
            <p>
              Any updated version will be published on our website with a revised effective date.
            </p>
          </section>

          {/* 11. Contact Us */}
          <section className="space-y-3 pt-4 border-t border-slate-100">
            <h2 className="text-lg font-bold text-[#002147]">11. Contact Us</h2>
            <p>For questions, complaints or privacy-related requests, contact:</p>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-1.5 text-slate-700">
              <p className="font-bold text-[#002147]">StudiRad</p>
              <p>
                Website:{' '}
                <a
                  href="https://studirad.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#002147] font-medium underline hover:text-amber-600 transition-colors"
                >
                  https://studirad.org
                </a>
              </p>
              <p>
                Email:{' '}
                <a
                  href="mailto:studiradinfo@gmail.com"
                  className="text-[#002147] font-medium underline hover:text-amber-600 transition-colors"
                >
                  studiradinfo@gmail.com
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
