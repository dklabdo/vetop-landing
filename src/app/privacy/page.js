import React from 'react'
import styles from '../guide/guide.module.css'

function page() {
  return (
    <div className='flex flex-col w-full ' >
     <section className={styles.hero}>
        <div className={styles.heroBg}>
         
        </div>
        <div className={styles.heroOverlay} />
        <div className={styles.heroBlob1} />
        <div className={styles.heroBlob2} />

        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Privacy Policy 
          </h1>
          <p className={styles.heroSubtitle}>
            Discover how we manage your information.
          </p>
        
        </div>

        <div className={styles.heroScrollHint}>
          <span>Scroll to explore</span>
          <div className={styles.scrollLine} />
        </div>
      </section>
      <section className={styles.page}>
            <div className={styles.pageInner}>
                <h1 className={styles.pageTitle}>Privacy Policy</h1>
                <p className={styles.lastUpdated}>Last updated: March 3, 2026</p>

                {/* Introduction */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        Introduction
                    </h2>
                    <p className={styles.paragraph}>
                        Welcome to Resolu (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting your
                        personal information and your right to privacy. This Privacy Policy explains what
                        information we collect, how we use it, and what rights you have in relation to it.
                    </p>
                    <p className={styles.paragraph}>
                        By using the Resolu mobile application (&quot;App&quot;) and website, you agree to the
                        collection and use of information in accordance with this policy.
                    </p>
                </div>

                {/* Information We Collect */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        Information We Collect
                    </h2>
                    <p className={styles.paragraph}>
                        We collect information that you provide directly to us when you create an account,
                        use our services, or communicate with us.
                    </p>

                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 12, color: '#1A1A2E' }}>
                        Personal Information
                    </h3>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>Full name</li>
                        <li className={styles.listItem}>Email address</li>
                        <li className={styles.listItem}>Phone number</li>
                        <li className={styles.listItem}>Profile photo (optional)</li>
                        <li className={styles.listItem}>Location data (city, wilaya)</li>
                    </ul>

                    <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 12, marginTop: 20, color: '#1A1A2E' }}>
                        Usage Data
                    </h3>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>App usage statistics and interaction patterns</li>
                        <li className={styles.listItem}>Device information (model, OS version)</li>
                        <li className={styles.listItem}>IP address and browser type</li>
                        <li className={styles.listItem}>Search queries and browsing history within the app</li>
                    </ul>
                </div>

                {/* How We Use Your Information */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        How We Use Your Information
                    </h2>
                    <p className={styles.paragraph}>We use the information we collect for the following purposes:</p>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>To provide, maintain, and improve our services</li>
                        <li className={styles.listItem}>To connect you with relevant service providers in your area</li>
                        <li className={styles.listItem}>To process and manage your account</li>
                        <li className={styles.listItem}>To send you important notifications about your bookings</li>
                        <li className={styles.listItem}>To respond to your comments, questions, and support requests</li>
                        <li className={styles.listItem}>To detect, prevent, and address technical issues and fraud</li>
                        <li className={styles.listItem}>To comply with legal obligations</li>
                    </ul>
                </div>

                {/* Data Sharing */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        Data Sharing & Third Parties
                    </h2>
                    <p className={styles.paragraph}>
                        We do not sell your personal information. We may share your information in the
                        following situations:
                    </p>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>
                            <strong>With service providers:</strong> Your basic profile information (name, location)
                            may be shared with service providers you choose to contact
                        </li>
                        <li className={styles.listItem}>
                            <strong>With analytics partners:</strong> We use third-party analytics tools to understand
                            how our app is used (e.g., Google Analytics, Firebase)
                        </li>
                        <li className={styles.listItem}>
                            <strong>For legal reasons:</strong> When required by law, regulation, or legal process
                        </li>
                        <li className={styles.listItem}>
                            <strong>For safety:</strong> To protect the rights, property, or safety of Resolu, our users,
                            or the public
                        </li>
                    </ul>
                </div>

                {/* Data Retention */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        Data Retention
                    </h2>
                    <p className={styles.paragraph}>
                        We retain your personal information for as long as your account is active or as needed
                        to provide you with our services. If you request account deletion, we will delete your
                        data within 30 days, except where we are required to retain it for legal purposes.
                    </p>
                    <div className={styles.highlight}>
                        <p className={styles.highlightText}>
                            You can request deletion of your account and data at any time through the app settings
                            or by contacting us at <strong>support@vetop.space</strong>.
                        </p>
                    </div>
                </div>

                {/* Data Security */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        Data Security
                    </h2>
                    <p className={styles.paragraph}>
                        We implement appropriate technical and organizational measures to protect your personal
                        data against unauthorized access, alteration, disclosure, or destruction. These measures include:
                    </p>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>Encryption of data in transit and at rest</li>
                        <li className={styles.listItem}>Regular security assessments and audits</li>
                        <li className={styles.listItem}>Access controls and authentication mechanisms</li>
                        <li className={styles.listItem}>Secure data storage infrastructure</li>
                    </ul>
                </div>

                {/* Your Rights */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        Your Rights
                    </h2>
                    <p className={styles.paragraph}>You have the following rights regarding your personal data:</p>
                    <ul className={styles.list}>
                        <li className={styles.listItem}>
                            <strong>Access:</strong> You can request a copy of the personal data we hold about you
                        </li>
                        <li className={styles.listItem}>
                            <strong>Correction:</strong> You can update or correct your personal information through the app
                        </li>
                        <li className={styles.listItem}>
                            <strong>Deletion:</strong> You can request deletion of your account and associated data
                        </li>
                        <li className={styles.listItem}>
                            <strong>Portability:</strong> You can request your data in a machine-readable format
                        </li>
                        <li className={styles.listItem}>
                            <strong>Objection:</strong> You can object to the processing of your data for marketing purposes
                        </li>
                    </ul>
                </div>

                {/* Children's Privacy */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        Children&apos;s Privacy
                    </h2>
                    <p className={styles.paragraph}>
                        Our services are not intended for children under the age of 13. We do not knowingly
                        collect personal information from children. If you are a parent or guardian and believe
                        your child has provided us with personal data, please contact us so we can take
                        appropriate action.
                    </p>
                </div>

                {/* Changes to This Policy */}
                <div className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        Changes to This Policy
                    </h2>
                    <p className={styles.paragraph}>
                        We may update this Privacy Policy from time to time. We will notify you of any material
                        changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
                        We encourage you to review this policy periodically.
                    </p>
                </div>

                {/* Contact */}
                <div className={`${styles.section} bg-teal-500 p-4 rounded-3xl text-white `} >
                    <div className={styles.contactTitle}>Questions About Our Privacy Policy?</div>
                    <div className={styles.contactDesc}>
                        If you have any questions or concerns about this Privacy Policy, please don&apos;t
                        hesitate to reach out.
                    </div>
                    <a href="mailto:support@vetop.space" className={styles.contactEmail}>
                        ✉️ support@vetop.space
                    </a>
                </div>
            </div>
        </section>
    </div>
  )
}

export default page