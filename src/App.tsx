
import React from 'react';
import './index.css';

function App() {
  return (
    <div>
      <a href="#main" className="skip-link">Skip to main content</a>
      <header className="header" role="banner">
        <div className="container">
          <div className="header-content">
            <a href="#top" className="logo" aria-label="Resume Builder Home">
              Resume Builder
            </a>
            <nav className="nav" role="navigation" aria-label="Main navigation">
              <a href="#privacy-policy" className="nav-link">Privacy Policy</a>
              <a href="#faq" className="nav-link">FAQ</a>
              <a href="#terms" className="nav-link">Terms</a>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>
            <button className="menu-button" aria-label="Open navigation menu">☰</button>
          </div>
        </div>
      </header>
      <main id="main" className="main" role="main">
        <div className="container">
          <section className="hero">
            <h1 className="hero-title">Privacy Policy — Resume Builder</h1>
            <p className="hero-subtitle">
              Your privacy matters. Learn how we protect your data with local storage and no third-party sharing.
            </p>
          </section>
          <div className="content">
            {/* Privacy Policy Section */}
            <section id="privacy-policy" className="section">
              <h2 className="section-title">Privacy Policy</h2>
              <div>
                <h3 className="subsection-title">Introduction &amp; Scope</h3>
                <p className="text">
                  This Privacy Policy describes how <strong>we</strong> collects, uses, and protects information when you use the <strong>Resume Builder</strong> mobile application ("the App"). This policy applies to the App available through Google Play Store and covers all features and services provided within the App.
                </p>
                <p className="text">
                  Resume Builder is designed with privacy in mind. All your resume data is stored locally on your device, giving you complete control over your personal information.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">What Data We Collect</h3>
                <p className="text">We collect only the information you voluntarily provide while using the App:</p>
                <ul className="list">
                  <li><strong>Resume Content:</strong> Personal information, work experience, education, skills, and other content you enter into your resume</li>
                  <li><strong>Profile Information:</strong> Name, contact details, and profile photos you choose to include</li>
                  <li><strong>Template Selections:</strong> Your choices of resume templates and formatting preferences</li>
                  <li><strong>App Settings:</strong> Your preferences for app functionality and display options</li>
                </ul>
                <p className="text">
                  <strong>We do not collect:</strong> Device identifiers, location data, contacts, browsing history, or any data from other apps on your device.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">How Data is Stored, Retained, and Controlled</h3>
                <p className="text">
                  <strong>Local Storage Only:</strong> All your data is stored locally on your device using SQLite database technology. No information is transmitted to our servers or any cloud services by default.
                </p>
                <p className="text">
                  <strong>Data Retention:</strong> Your data remains on your device for as long as you keep the App installed. You have complete control to edit, export, or delete your data at any time through the App's interface.
                </p>
                <p className="text">
                  <strong>User Control:</strong> You can:
                </p>
                <ul className="list">
                  <li>Edit or update any information in your resumes</li>
                  <li>Export your resumes as PDF files</li>
                  <li>Delete individual resumes or all data within the App</li>
                  <li>Uninstall the App to remove all associated data</li>
                </ul>
              </div>
              <div>
                <h3 className="subsection-title">Device Permissions</h3>
                <p className="text">The App may request the following optional permissions:</p>
                <ul className="list">
                  <li><strong>Storage/Media Access:</strong> To export PDF files to your device's storage and to access photos for your resume profile picture</li>
                </ul>
                <p className="text">
                  These permissions are entirely optional and the App will function without them. You can manage these permissions through your device settings at any time.
                </p>
                <p className="text">
                  <strong>We do not request:</strong> Location access, contact access, microphone access, camera access (except for selecting existing photos), or access to other apps.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">Third-Party Services</h3>
                <p className="text">
                  <strong>Within the App:</strong> We do not use any third-party analytics, advertising, or tracking services. The App operates entirely offline and does not connect to external services during normal operation.
                </p>
                <p className="text">
                  <strong>Distribution Only:</strong> Google Play Services are used solely for app distribution through the Google Play Store. This is managed by Google and subject to their privacy policies.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">Data Sharing &amp; Selling</h3>
                <p className="text">
                  <strong>We do not sell, rent, trade, or share your personal data with any third parties.</strong> Since all data is stored locally on your device, we don't have access to your resume information or personal details.
                </p>
                <p className="text">
                  The only data sharing occurs when you voluntarily export and share your resume PDF files through your device's sharing capabilities.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">Security Measures</h3>
                <p className="text">
                  Security of your data is primarily achieved through local storage on your device:
                </p>
                <ul className="list">
                  <li><strong>Local Storage:</strong> Data remains on your device and is subject to your device's security measures</li>
                  <li><strong>No Network Transmission:</strong> Resume data is not transmitted over the internet during normal app operation</li>
                  <li><strong>App Permissions:</strong> Minimal permission requests to reduce potential security risks</li>
                </ul>
                <p className="text">
                  <strong>Your Responsibility:</strong> We recommend securing your device with a screen lock, keeping your operating system updated, and being cautious when sharing exported resume files.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">Children's Privacy</h3>
                <p className="text">
                  Resume Builder is not directed toward children under 13 years of age. Our Terms of Service require users to be at least 13 years old. We do not knowingly collect personal information from children under 13.
                </p>
                <p className="text">
                  If you believe we have inadvertently collected information from a child under 13, please contact us immediately at <a href="mailto:abenezertadesse22@gmail.com">abenezertadesse22@gmail.com</a> so we can address the situation promptly.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">International Users &amp; Legal Bases</h3>
                <p className="text">
                  <strong>For users in the European Union (GDPR):</strong> Our legal basis for processing your data is your consent when you voluntarily enter information into the App, and our legitimate interest in providing resume building functionality.
                </p>
                <p className="text">
                  <strong>For users in California (CCPA/CPRA):</strong> Since we don't collect personal information in the traditional sense (all data stays on your device), most CCPA requirements don't apply. However, you have full control over any data you enter.
                </p>
                <p className="text">
                  Regardless of your location, you maintain complete control over your data through the App's built-in features.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">Your Rights</h3>
                <p className="text">You have the following rights regarding your data:</p>
                <ul className="list">
                  <li><strong>Access:</strong> View all your data within the App at any time</li>
                  <li><strong>Correction:</strong> Edit and update any information directly in the App</li>
                  <li><strong>Deletion:</strong> Delete individual resumes or all data through the App settings</li>
                  <li><strong>Portability:</strong> Export your resumes as PDF files</li>
                  <li><strong>Withdrawal of Consent:</strong> Stop using the App or uninstall it to cease all data processing</li>
                </ul>
                <p className="text">
                  <strong>GDPR and CCPA Rights:</strong> If you need assistance with data rights or have concerns not addressable through the App, contact us at <a href="mailto:abenezertadesse22@gmail.com">abenezertadesse22@gmail.com</a>.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">Changes to This Policy</h3>
                <p className="text">
                  We may update this Privacy Policy from time to time to reflect changes in our practices or for legal reasons. When we make changes:
                </p>
                <ul className="list">
                  <li>We will update the "Last Updated" date at the bottom of this policy</li>
                  <li>Significant changes will be communicated through the App or App Store update notes</li>
                  <li>The updated policy will be available on our website and within the App</li>
                </ul>
                <p className="text">
                  Your continued use of the App after changes indicates your acceptance of the updated policy.
                </p>
              </div>
            </section>
            {/* FAQ Section */}
            <section id="faq" className="section">
              <h2 className="section-title">Frequently Asked Questions</h2>
              <div className="faq-item">
                <div className="faq-question">
                  Can I use Resume Builder completely offline?
                </div>
                <div className="faq-answer">
                  <p className="text">
                    Yes, absolutely! Resume Builder is designed to work completely offline. All features, including creating, editing, and exporting resumes, work without an internet connection. Your data never leaves your device during normal operation.
                  </p>
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">
                  What happens to my data if I uninstall the app?
                </div>
                <div className="faq-answer">
                  <p className="text">
                    When you uninstall Resume Builder, all your resume data stored locally on your device will be permanently deleted. Make sure to export any resumes you want to keep as PDF files before uninstalling. We recommend backing up important resumes to your preferred cloud storage or email them to yourself.
                  </p>
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">
                  How do I completely delete all my data?
                </div>
                <div className="faq-answer">
                  <p className="text">
                    You can delete your data in two ways: (1) Use the "Clear All Data" option in the App settings to delete all resumes while keeping the App installed, or (2) Uninstall the App completely, which will remove all associated data from your device.
                  </p>
                </div>
              </div>
              <div className="faq-item">
                <div className="faq-question">
                  How are refunds handled?
                </div>
                <div className="faq-answer">
                  <p className="text">
                    All purchase transactions are handled by Google Play Store. Refund requests must be submitted through Google Play's refund system. We follow Google's refund policies and cannot process refunds directly. You can request a refund through Google Play within the eligible timeframe after purchase.
                  </p>
                </div>
              </div>
            </section>
            {/* Terms Section */}
            <section id="terms" className="section">
              <h2 className="section-title">Terms Summary</h2>
              <div className="callout">
                <h3 className="callout-title">Quick Terms Overview</h3>
                <p className="callout-text">
                  This is a simplified summary of our key terms. By using Resume Builder, you agree to these terms.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">License to Use</h3>
                <p className="text">
                  We grant you a personal, non-exclusive, non-transferable license to use Resume Builder on your mobile device. You may create, edit, and export resumes for your personal or professional use.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">User Responsibilities</h3>
                <p className="text">You agree to:</p>
                <ul className="list">
                  <li>Use the App for lawful purposes only</li>
                  <li>Provide accurate information in your resumes</li>
                  <li>Respect intellectual property rights when using templates</li>
                  <li>Keep your device secure to protect your data</li>
                  <li>Not attempt to reverse engineer or modify the App</li>
                </ul>
              </div>
              <div>
                <h3 className="subsection-title">No Warranty</h3>
                <p className="text">
                  Resume Builder is provided "as is" without warranties of any kind. While we strive to provide a reliable service, we cannot guarantee the App will be error-free or always available. We recommend regularly backing up important resumes.
                </p>
              </div>
              <div>
                <h3 className="subsection-title">Limitation of Liability</h3>
                <p className="text">
                  To the maximum extent permitted by law, Yize Tech shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the App, including but not limited to data loss or employment outcomes.
                </p>
              </div>
            </section>
            {/* Contact Section */}
            <section id="contact" className="section">
              <h2 className="section-title">Contact Information</h2>
              <div className="contact-info">
                <p className="text">
                  If you have questions about this Privacy Policy, need assistance with your data rights, or want to report a concern, please contact us:
                </p>
                <p>
                  <a href="mailto:abenezertadesse22@gmail.com" className="contact-email">abenezertadesse22@gmail.com</a>
                </p>
                <p className="text">
                  <strong>Company:</strong> Yize Tech<br />
                  <strong>App:</strong> Resume Builder<br />
                  <strong>Response Time:</strong> We aim to respond to all inquiries within 48 hours.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <footer className="footer" role="contentinfo">
        <div className="container">
          <div className="footer-content">
            <div>
              <p className="footer-text">
                © 2024 Yize Tech. All rights reserved.
              </p>
            </div>
            <div>
              <p className="footer-text">
                <a href="mailto:abenezertadesse22@gmail.com">abenezertadesse22@gmail.com</a> •
                Last updated: [LAST_UPDATED_DATE]
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
