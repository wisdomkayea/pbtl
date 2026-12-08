"use client";

import "./page.css";
import { pickByLanguage, useLanguage } from "../../lib/language";

const PRIVACY_COPY = {
	en: {
		heading: "Privacy Policy",
		englishOnlyNotice: "",
		pageAria: "Privacy policy page",
		headingAria: "Privacy policy heading",
		contentAria: "Privacy policy content"
	},
	fr: {
		heading: "Politique de confidentialite",
		englishOnlyNotice: "Le texte juridique complet est actuellement disponible en anglais.",
		pageAria: "Page de politique de confidentialite",
		headingAria: "En-tete de politique de confidentialite",
		contentAria: "Contenu de politique de confidentialite"
	},
	es: {
		heading: "Politica de privacidad",
		englishOnlyNotice: "El texto legal completo esta disponible actualmente en ingles.",
		pageAria: "Pagina de politica de privacidad",
		headingAria: "Encabezado de politica de privacidad",
		contentAria: "Contenido de politica de privacidad"
	}
} as const;

function PrivacyPolicyPage() {
	const { language } = useLanguage();
	const copy = pickByLanguage(PRIVACY_COPY, language);

	return (
		<div className="privacy-page" aria-label={copy.pageAria}>
			<section className="privacy-hero" aria-label={copy.headingAria}>
				<div className="container privacy-hero-inner">
					<h1>{copy.heading}</h1>
				</div>
			</section>

			<section className="privacy-content-wrap" aria-label={copy.contentAria}>
				<div className="container privacy-content">
					{copy.englishOnlyNotice && <p>{copy.englishOnlyNotice}</p>}
					<h2>INTRODUCTION</h2>
					<p>
						proliancetechnologies.com is an enterprise technology solutions platform provided by Proliance Business Technologies Limited (PBTL), a subsidiary of Proliance Ltd, a company duly registered with the Corporate Affairs Commission of Nigeria with Certificate of Incorporation number RC 1451877.
						The platform is designed to deliver innovative, secure, and scalable technology solutions including enterprise systems, digital process automation, compliance platforms, and specialized software products to help organizations across various industries streamline operations, enhance efficiency, and achieve digital transformation.
					</p>
					<p>We understand the importance of protecting personal and business data. PBTL is fully committed to safeguarding the privacy and security of all information entrusted to us, in strict accordance with the Nigeria Data Protection Act (NDPA) 2023, the General Data Protection Regulation (GDPR), and other applicable global data protection laws and best practices.</p>

					<h2>DEFINITIONS</h2>
					<ul>
						<li>NDPA: Nigerian Data Protection Act, 2023</li>
						<li>NDPR: Nigerian Data Protection Regulation, 2019</li>
						<li>
							DPO: Data Protection Officer that is appointed under the Data Protection Laws
							and in accordance with its requirements.
						</li>
					</ul>
					<p>
						<strong>Data Subject</strong>: Any individual, person, who can be identified,
						directly or, through an identifier (example, an identification number,
						location data, or through other factors specific to the individual or
						person&apos;s physical, physiological, genetic, mental, economic, cultural or
						social identity.
					</p>
					<p>
						<strong>Data Processing</strong>: any operation or set of operations, which is
						performed on Personal Data or on sets of Personal Data, whether or not by
						automated means, such as collection, recording, organization, structuring,
						storage, adaptation or alteration, retrieval, consultation, use, disclosure by
						transmission, dissemination or otherwise making available, alignment or
						combination, restriction, erasure or destruction.
					</p>

					<h2>SCOPE</h2>
					<p>
						This policy covers PBTL requirements for the processing, protection
						and storage of data in manual, electronic or any other documented format for
						<a className="privacy-link" href="https://proliancetechnologies.com" target="_blank" rel="noreferrer">www.proliancetechnologies.com</a>
						records management services.
					</p>

					<h2>INFORMATION COLLECTION AND USE</h2>
					<p>
						We collect different types of information for various purposes to provide and
						continually improve our services to you.
					</p>

					<h2>TYPES OF DATA COLLECTED</h2>
					<p>
						We collect different types of information for various purposes to provide and
						continually improve our services to you.
					</p>

					<h2>Personal Data</h2>
					<p>
						For the purposes of service delivery, we may request that you provide us with
						certain personal information for identification that we can use for your
						identification and to contact. Such personally, identifiable information may
						include, but is not limited to:
					</p>
					<ul>
						<li>
							<strong>Name and Contact Data:</strong> We may collect your first name, middle
							and last name, email address, postal address, phone number, signature,
							date of birth, an identifiable document such work identity card, national
							identity card, and any other similar contact and identity data.
						</li>
						<li>
							<strong>Credentials:</strong> When you make use of any of our digital products,
							apply for a job position or as a supplier or register for our training
							programmes, you may be required to provide credentials such as educational
							or professional licenses, registration documents and statutory licenses to
							show evidence of qualifications for the particular services. We may also
							request for these credentials for reference when delivering services to
							you as a client and as may be needed. You may also be required to provide
							a user ID or password when using our digital products.
						</li>
						<li>
							<strong>Usage Data:</strong> We may collect certain information that your
							browser sends whenever you access our website or online platforms. This
							may include information such as your computer&apos;s Internet Protocol
							address (e.g. IP address), browser type, browser version, the pages of
							our service that you visit, time and period of your visit, duration spent
							on pages, geo-location information, mobile device access, mobile device
							data, tracking and cookies data and any other diagnostic data.
						</li>
						<li>
							<strong>Cookies Data:</strong> We use cookies and similar tracking technologies
							to track the activity on our services. Cookies are files with small amount
							of data which may include an anonymous unique identifier. We do not use
							cookies to track you or to retain any personal information, the cookies are
							used to store some information about the technical capabilities of your
							computer or device in order to give you a better experience. You can
							instruct your browser to refuse all cookies or to indicate when cookie is
							being sent.
						</li>
					</ul>

					<h2>Web Analytics</h2>
					<p>
						We use Google Analytics to measure behavior of users on the website. Google
						Analytics cookies records data about a user as well as remember user behavior
						across websites. A unique ID is assigned to users which does not identify
						personality and is not used to track personal information. It only enables
						Google to track individual activity and return visits. If you wish to prevent
						the collection of data regarding your activity on our website by Google
						Analytics, you can use Google Analytics opt-out browser add-on available at
						<a href="https://tools.google.com/dlpage/gaoptout/" target="_blank" rel="noreferrer"> https://tools.google.com/dlpage/gaoptout/ </a>
						. You can also prevent the storage of cookies by adjusting your browser
						software accordingly. For more information on the privacy policies of Google,
						please visit the Google Privacy &amp; Terms web page at
						<a href="https://policies.google.com/privacy?hl=en" target="_blank" rel="noreferrer"> https://policies.google.com/privacy?hl=en</a>
					</p>

					<h2>Links to Other Sites</h2>
					<p>
						Our website and online platforms may contain links to other sites that are not
						operated by PBTL or her partners. If you click on a third-party link,
						you will be directed to that third-party site. It is recommended that review
						the Privacy Policy of every site you visit and interact with.
					</p>

					<h2>Use of Data</h2>
					<p>
						PBTL collects Personal Data provided to us only for the purpose(s)
						identified accordingly by the Data Subject and for which consent has been
						obtained. Such Personal Data cannot be reused for another purpose that is
						incompatible with the original purpose, except if a new Consent is obtained.
						The purposes for which we will use your personal data include:
					</p>
					<ul>
						<li>
							For the provision of services to you. For example, when you request for our
							services or apply for a job opening, we will use your personal data to
							process your requests.
						</li>
						<li>
							To process and issue completion certificates, display customized service and
							training content, and facilitate communication with other users, as
							applicable.
						</li>
						<li>
							For customer care and billing, as may be applicable. When you use our
							services, we will use your personal information to bill you and to respond to
							inquiries and concerns that you may have about our services.
						</li>
						<li>
							Fraud prevention and security. We will process your personal and traffic data
							to protect you against and detect fraud, to protect and detect misuse or
							damage to our platforms, services or products.
						</li>
					</ul>

					<h2>BASIS FOR LAWFUL PROCESSING</h2>
					<p>
						The personal data we collect and how we collect it depends on the nature of
						services or requests we receive. Please note that we only process your
						personal data in line with the Nigeria Data Protection Regulation and the
						Nigeria Data Protection Act, 2023. We rely on the basis of the following for
						lawful processing:
					</p>
					<ul>
						<li>
							Where you give us consent to the processing of your Personal Data for one
							or more specific purposes. You are at liberty to withdraw the consent and
							PBTL will cease to process your Personal Data where there is no
							other basis to do so.
						</li>
						<li>
							Where the processing is necessary for the performance of a contract to which
							the Data Subject is party or in order to take steps at the request of the
							Data Subject prior to entering into a contract.
						</li>
						<li>
							Processing is necessary for compliance with a legal obligation to which
							PBTL is subject.
						</li>
						<li>
							Processing is necessary for the performance of a task carried out in the
							public interest or in the exercise of official public mandate vested in
							PBTL.
						</li>
						<li>
							For the purpose of legitimate interests pursued by the data controller or
							data processor or by a third party to whom the data is disclosed so such
							legitimate interests are within the scope of the Nigeria Data Protection
							Act, 2023.
						</li>
					</ul>

					<h2>TRANSFER OF DATA</h2>
					<ul>
						<li>
							PBTL will not share your personal data with a third party. Where it
							becomes necessary to do so, for security reasons and as maybe required by
							law, adequate security measures will be taken to protect the data from
							access by recipients other than those for which it is intended.
						</li>
						<li>
							All data we collect will reside in PBTL computer systems in Nigeria
							and any other of her locations as may be applicable. Where cloud services
							are used, adequate governance measures that apply to such cloud services
							will be complied with.
						</li>
						<li>
							PBTL will take all steps reasonably necessary to ensure that your
							data is treated securely and in accordance with this Privacy Policy. No
							transfer of your Personal Data will take place to another organization that
							is not part of PBTL or country unless there are adequate controls
							in place including the security of your data and other personal information.
						</li>
						<li>
							Transfer of Personal Data to a Foreign Country: Where Personal Data is to be
							transferred to a country outside Nigeria, PBTL shall put adequate
							measures in place to ensure the security of such Personal Data. In
							particular, we shall, among other things, conduct a detailed assessment of
							whether the said country is on the Nigeria Data Protection Commission&apos;s
							White List of Countries with adequate data protection laws.
						</li>
					</ul>
					<p>
						Transfer of Personal Data out of Nigeria would be in accordance with the
						provisions of the Nigeria Data Protection Regulation, 2019 (NDPR) and the
						Nigeria Data Protection Act, 2023. PBTL will therefore only transfer
						Personal Data out of Nigeria or process data on one of the following
						conditions:
					</p>
					<ul>
						<li>The consent of the Data Subject has been obtained.</li>
						<li>
							It is necessary for the performance of a contract between PBTL and
							the Data Subject or implementation of pre-contractual measures taken at the
							Data Subject&apos;s request.
						</li>
						<li>
							It is necessary to conclude a contract between us and a third party in the
							interest of the Data Subject.
						</li>
						<li>It is necessary for reason of public interest.</li>
						<li>It is for the establishment, exercise or defense of legal claims.</li>
						<li>
							It is necessary in order to protect the vital interests of the Data Subjects
							or other persons, where the Data Subject is physically or legally incapable
							of giving consent.
						</li>
						<li>
							It is necessary for the purposes of the legitimate interests pursued by
							PBTL or by a third party to whom the data is disclosed. Provided,
							in all circumstances, that the Data Subject has been manifestly made to
							understand through clear warnings of the specific principle(s) of data
							protection that are likely to be violated in the event of transfer to a
							third country, this provision shall not apply to any instance where the Data
							Subject is answerable in duly established legal action for any civil or
							criminal claim in a third country. PBTL will take all necessary
							steps to ensure that the Personal Data is transmitted in a safe and secure
							manner. Details of the protection given to your information when it is
							transferred outside Nigeria shall be provided upon the Data Subject&apos;s
							request. Where the recipient country is not on the Whitelist and none of
							the conditions stipulated in this Privacy Policy are met, PBTL will
							engage with relevant authorities for approval with respect to such transfer.
						</li>
					</ul>

					<h2>DISCLOSURE OF DATA</h2>
					<p>
						PBTL will only share and disclose your information in any of the
						following situations:
					</p>
					<ul>
						<li>
							Compliance with relevant laws: We may disclose your information where we are
							legally required to do so in order to comply with applicable law, security
							purposes, governmental requests, a judicial proceeding, court order, or legal
							process, such as response to a court order or subpoena.
						</li>
						<li>
							Performance of contractual obligations: We may disclose your data to perform
							and conclude a contract to which the Data Subject is party.
						</li>
						<li>
							Vital interests and Legal Rights: We may disclose your personal data where
							we believe it is necessary to investigate, prevent, or take action regarding
							potential violations of our policies, suspected fraud, situations involving
							potential threats to the safety of any person and illegal activities, or as
							evidence in litigation in which we are involved.
						</li>
						<li>
							External Service Provider: We may disclose your data with third-party
							external service providers (suppliers, contractors, or company agents) who
							perform services on our behalf and require access to such information to
							perform assigned functions accordingly.
						</li>
						<li>
							Business Partnership and Continual Improvement: We may share your
							information in the event of negotiations of any business partnership or
							acquisitions, sale of company assets, or financing.
						</li>
						<li>
							We may disclose your information other than the listed on your consent.
						</li>
					</ul>

					<h2>PROTECTION OF YOUR DATA</h2>
					<p>
						PBTL have established adequate controls to protect the integrity and
						confidentiality of Personal Data, both in digital and physical format, and to
						prevent personal data from being accidentally or deliberately compromised.
						Personal information of Data Subjects must be protected from unauthorized
						viewing or access and from unauthorized changes to ensure that it is reliable
						and correct.
					</p>
					<p>
						Our website is secure and duly encrypted to ensure adequacy in protection of
						your personal data. We shall carry out routine maintenance and reviews to
						ensure only authorised party have access to your personal information.
					</p>

					<h2>GENERAL PRINCIPLES FOR PROCESSING OF PERSONAL DATA</h2>
					<p>
						PBTL is committed to maintaining the principles in the NDPR regarding
						the processing of Personal Data. To demonstrate this commitment as well as our
						aim of creating a positive privacy culture within the company, PBTL
						adheres to the following basic principles relating to the processing of
						personal data:
					</p>

					<h2>Lawfulness, Fairness and Transparency:</h2>
					<p>
						Personal Data must be processed lawfully, fairly and in a transparent manner
						at all times. This implies that Personal Data collected and processed by or
						on behalf of PBTL must be in accordance with the specific,
						legitimate and lawful purpose consented to by the Data Subject, save where
						the processing is otherwise allowed by law or within other legal grounds
						recognized in the NDPR and the Nigeria Data Protection Act 2023.
					</p>

					<h2>Data Accuracy:</h2>
					<p>
						Personal Data must be accurate and kept up to date. In this regard, Proliance
						Ltd shall:
					</p>
					<ul>
						<li>
							Ensure that any data it collects and/or processes is accurate and not
							misleading in a way that could be harmful to the Data Subject.
						</li>
						<li>Make efforts to keep Personal Data updated where reasonable and applicable.</li>
						<li>
							Make timely efforts to correct or erase Personal Data when inaccuracies are
							discovered.
						</li>
					</ul>

					<h2>Purpose Limitations:</h2>
					<p>
						PBTL collects Personal Data only for the purposes identified in the
						appropriate Privacy Notice provided to the Data Subject and for which consent
						has been obtained. Such Personal Data cannot be reused for another purpose
						that is incompatible with the original purpose, except a new consent is
						obtained, save where the processing is otherwise allowed by law or within
						other legal grounds recognized in the NDPR and the Nigeria Data Protection
						Act 2023.
					</p>

					<h2>Data Minimization:</h2>
					<p>
						We limit Personal Data collection and usage to data that is relevant,
						adequate, and necessary for carrying out the purpose for which the data is
						processed. PBTL will evaluate whether and to what extent the
						processing of personal data is necessary and where the purpose allows,
						anonymized and/or pseudonymized data must be used.
					</p>

					<h2>Integrity and Confidentiality:</h2>
					<p>
						PBTL shall establish adequate controls in order to protect the
						integrity and confidentiality of Personal Data, both in digital and physical
						format and to prevent personal data from being accidentally or deliberately
						compromised. Personal data of Data Subjects must be protected from
						unauthorized viewing or access and from unauthorized changes to ensure that it
						is reliable and correct.
					</p>
					<p>
						Any personal data processing undertaken by an employee who has not been
						authorized to carry such out as part of their legitimate duties is
						un-authorized. Employees may have access to Personal Data only as is
						appropriate for the type and scope of the task in question and are forbidden
						to use Personal Data for their own private or commercial purposes or to
						disclose them to unauthorized persons, or to make them available in any other
						way. All employees are required to be fully informed about this privacy policy
						during induction and on a continual basis through awareness and signed
						declarations.
					</p>

					<h2>Personal Data Retention:</h2>
					<p>
						All personal information shall be retained, stored and destroyed by Proliance
						Ltd in line with legislative and regulatory guidelines. For all Personal Data
						and records obtained, used and stored within the company, we shall perform
						periodical reviews of the data retained to confirm the accuracy, purpose,
						validity and to the extent permitted by applicable laws and without prejudice
						to the company&apos;s document retention process, the length of storage of Personal
						Data shall, amongst other things, be determined by:
					</p>
					<ul>
						<li>
							The contract terms agreed between the Company and the Data Subject or as
							long as it is needed for the purpose for which it was obtained.
						</li>
						<li>
							Whether the transaction or relationship has statutory implication or a
							required retention period.
						</li>
						<li>
							Whether there is an express request for deletion of Personal Data by the
							Data Subject, provided that such request will only be treated where there
							are no legal or regulatory requirements to keep such data, or the Data
							Subject is not under any investigation which may require us to retain such
							Personal Data or there is no subsisting contractual arrangement with the
							Data Subject that would require the processing of the Personal Data.
						</li>
						<li>
							Whether PBTL has another lawful basis for retaining that
							information beyond the period for which it is necessary to serve the
							original purpose. Notwithstanding the foregoing and pursuant to the NDPR and
							the Nigeria Data Protection Act, 2023, we shall be entitled to retain and
							process Personal Data for archiving, scientific research, historical research
							or statistical purposes for public interest.
						</li>
						<li>
							PBTL would forthwith delete Personal Data in the Company&apos;s
							possession where such Personal Data is no longer required by the Company or
							in line with PBTL&apos;s Retention Policy, provided no law or regulation
							being in force requires the Company to retain such Personal Data. We will
							only keep your personal information for as long as it is necessary for the
							purposes set out in this Privacy Policy, unless a longer retention period is
							required or permitted by law.
						</li>
					</ul>

					<h2>Accountability:</h2>
					<ul>
						<li>
							PBTL demonstrates accountability in line with the NDPR obligations
							by monitoring and continuously improving data privacy practices within the
							company.
						</li>
						<li>
							Any individual or employee who breaches this Privacy Policy may be subject
							to internal disciplinary action (up to and including termination of their
							employment); and may also face civil or criminal liability if their action
							violates the law.
						</li>
					</ul>
					<p>
						When a potential breach has occurred, PBTL will investigate to
						determine if an actual breach has occurred and take the necessary actions
						required to manage and investigate the breach. Such actions include:
					</p>
					<ul>
						<li>Validating the Personal Data breach.</li>
						<li>
							Ensuring proper and impartial investigation (including digital forensics if
							necessary) is initiated, conducted, documented, and concluded
						</li>
						<li>Identifying remediation requirements and track resolution</li>
						<li>Reporting all findings to the company leadership.</li>
						<li>Coordinating with appropriate authorities as needed.</li>
						<li>
							Ensuring that impacted Data Subjects are properly notified, if necessary.
						</li>
					</ul>

					<h2>CONSENT OF MINORS</h2>
					<p>
						We do not knowingly collect personally identifiable information from anyone
						under the age of 18. In the unlikely event that we deal with minors, the
						consent of minors will always be protected and obtained from minors&apos;
						representatives in accordance with NDPR and applicable regulatory
						requirements.
					</p>

					<h2>YOUR PRIVACY RIGHTS</h2>
					<p>
						PBTL collects Personal Data only for the purposes identified in this
						Policy and such information cannot be reused for another purpose that is
						incompatible with the original purpose.
					</p>
					<p>
						You can exercise the following rights with respect to your Personal Data with
						PBTL:
					</p>
					<ul>
						<li>Request for and access your Personal Data collected and stored by PBTL.</li>
						<li>
							Withdraw consent at any time. For example, you can withdraw your consent to
							the receipt of our marketing or promotional materials or unsubscribe to our
							newsletters.
						</li>
						<li>Object to automated decision making.</li>
						<li>Request rectification and modification of Personal Data kept by PBTL.</li>
						<li>Request for deletion of your Personal Data.</li>
						<li>
							Be informed of and entitled to provide consent prior to the processing of
							Personal Data for purposes other than that for which the Personal Data was
							collected.
						</li>
						<li>Request that PBTL restricts processing of your Personal Data.</li>
						<li>
							Request for information regarding any specific processing of your personal
							data.
						</li>
						<li>Lodge a complaint with the Nigeria Data Protection Commission.</li>
					</ul>
					<p>
						If you wish to exercise any of these rights, you may contact our Data
						Protection Officer (DPO) using the contact details provided below.
					</p>

					<h2>TRAINING</h2>
					<p>
						PBTL shall ensure that personnel performing work on behalf of the
						Company and who collect, access and process Personal Data are equipped with
						the required training and awareness to execute their task impartially and in
						accordance with requirements of this policy, NDPR and the Nigeria Data
						Protection Act of 2023.
					</p>

					<h2>DATA PROTECTION OFFICER (DPO)</h2>
					<p>
						PBTL shall appoint a Data Protection Officer (DPO) under the Risk
						&amp; Compliance Unit of our Corporate Services Division. The DPO has the core
						responsibility for overseeing the Company&apos;s data protection programmes and its
						implementation to ensure compliance with the NDPR and the Nigeria Data
						Protection Act (2023) requirements. The DPO shall be a knowledgeable person on
						data privacy, Quality Assurance, Internal Auditing and protection principles
						and shall be familiar with the provisions of the NDPR and the Nigeria Data
						Protection Act (2023) and the European General Data Protection Regulation
						(GDPR).
					</p>

					<h2>DATA PROTECTION PERFORMANCE EVALUATION</h2>
					<p>
						PBTL shall conduct an annual data protection to verify our
						compliance with the provisions of the NDPR, the Nigeria Data Protection Act
						(2023) and other applicable data protection laws.
					</p>

					<h2>CONTACT US</h2>
					<p>
						If you require any question or comments regarding this policy or any of our
						policies, email us at:
					</p>
					<div className="privacy-contact-wrap">
						<span className="contact-site-detail-icon" aria-hidden="true">
							<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
								<path d="M10.2133 16.0252C9.88804 16.3298 9.45329 16.5 9.00084 16.5C8.54839 16.5 8.11364 16.3298 7.78837 16.0252C4.80977 13.2195 0.818072 10.0852 2.7647 5.53475C3.81723 3.07437 6.34376 1.5 9.00084 1.5C11.6579 1.5 14.1845 3.07437 15.237 5.53475C17.1811 10.0795 13.1993 13.2292 10.2133 16.0252Z" stroke="#9E371A" strokeWidth="1.5"/>
								<path opacity="0.4" fillRule="evenodd" clipRule="evenodd" d="M9.00084 16.5C9.45329 16.5 9.88804 16.3298 10.2133 16.0252C10.4404 15.8126 10.6733 15.5978 10.9089 15.3806C13.7707 12.7419 17.0333 9.73378 15.237 5.53475C14.1845 3.07437 11.6579 1.5 9.00084 1.5C6.34376 1.5 3.81723 3.07437 2.7647 5.53475C0.9757 9.71672 4.20225 12.7026 7.04856 15.3366C7.29934 15.5687 7.54718 15.798 7.78837 16.0252C8.11364 16.3298 8.54839 16.5 9.00084 16.5ZM9 10.875C10.4497 10.875 11.625 9.69975 11.625 8.25C11.625 6.80025 10.4497 5.625 9 5.625C7.55025 5.625 6.375 6.80025 6.375 8.25C6.375 9.69975 7.55025 10.875 9 10.875Z" fill="#9E371A"/>
								<path d="M11.625 8.25C11.625 9.69975 10.4497 10.875 9 10.875C7.55025 10.875 6.375 9.69975 6.375 8.25C6.375 6.80025 7.55025 5.625 9 5.625C10.4497 5.625 11.625 6.80025 11.625 8.25Z" stroke="#9E371A" strokeWidth="1.5"/>
							</svg>
						</span>
						<div className="privacy-contact">
							<p className="contact-site-detail-text">
								Plot 5 Owule Ojuan Street, off Peter Odili Road, Trans Amadi, Port Harcourt,
								Rivers
							</p>
						</div>
					</div>
					<div className="privacy-contact-wrap">
						<span className="contact-site-detail-icon" aria-hidden="true">
							<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
								<path opacity="0.4" d="M6.86869 4.28417L6.5667 3.60469C6.36924 3.16041 6.27051 2.93826 6.12285 2.76826C5.93781 2.55521 5.6966 2.39845 5.42676 2.31588C5.21144 2.25 4.96834 2.25 4.48216 2.25C3.77093 2.25 3.41532 2.25 3.1168 2.38672C2.76515 2.54777 2.44757 2.89746 2.32105 3.26295C2.21363 3.57322 2.2444 3.89207 2.30593 4.52977C2.96093 11.3176 6.68236 15.0391 13.4702 15.6941C14.1079 15.7556 14.4268 15.7864 14.7371 15.679C15.1025 15.5524 15.4522 15.2349 15.6133 14.8832C15.75 14.5847 15.75 14.2291 15.75 13.5178C15.75 13.0317 15.75 12.7886 15.6841 12.5732C15.6015 12.3034 15.4448 12.0622 15.2317 11.8771C15.0617 11.7295 14.8396 11.6308 14.3953 11.4333L13.7158 11.1313C13.2347 10.9175 12.9941 10.8105 12.7496 10.7873C12.5157 10.765 12.2798 10.7979 12.0608 10.8831C11.832 10.9722 11.6297 11.1408 11.2253 11.4779C10.8226 11.8134 10.6213 11.9812 10.3753 12.071C10.1572 12.1507 9.86892 12.1802 9.63924 12.1463C9.38015 12.1082 9.18175 12.0021 8.78497 11.7901C7.55041 11.1304 6.86964 10.4496 6.2099 9.21503C5.99785 8.81825 5.89183 8.61985 5.85365 8.36076C5.81981 8.13108 5.84931 7.84277 5.92897 7.6247C6.01884 7.37871 6.18661 7.17739 6.52214 6.77475C6.85921 6.37026 7.02775 6.16802 7.11686 5.93919C7.20214 5.7202 7.23496 5.4843 7.21271 5.25036C7.18946 5.00589 7.08253 4.76532 6.86869 4.28417Z" fill="#9E371A" stroke="#9E371A" strokeWidth="1.5" strokeLinecap="round"/>
								<path d="M6.86869 4.28417L6.5667 3.60469C6.36924 3.16041 6.27051 2.93826 6.12285 2.76826C5.93781 2.55521 5.6966 2.39845 5.42676 2.31588C5.21144 2.25 4.96834 2.25 4.48216 2.25C3.77093 2.25 3.41532 2.25 3.1168 2.38672C2.76515 2.54777 2.44757 2.89746 2.32105 3.26295C2.21363 3.57322 2.2444 3.89207 2.30593 4.52977C2.96093 11.3176 6.68236 15.0391 13.4702 15.6941C14.1079 15.7556 14.4268 15.7864 14.737 15.679C15.1025 15.5524 15.4522 15.2349 15.6133 14.8832C15.75 14.5847 15.75 14.2291 15.75 13.5178C15.75 13.0317 15.75 12.7886 15.6841 12.5732C15.6015 12.3034 15.4448 12.0622 15.2317 11.8771C15.0617 11.7295 14.8396 11.6308 14.3953 11.4333L13.7158 11.1313C13.2347 10.9175 12.9941 10.8105 12.7496 10.7873C12.5157 10.765 12.2798 10.7979 12.0608 10.8831C11.832 10.9722 11.6297 11.1408 11.2252 11.4779C10.8226 11.8134 10.6213 11.9812 10.3753 12.071C10.1572 12.1507 9.86892 12.1802 9.63924 12.1463C9.38015 12.1082 9.18175 12.0021 8.78497 11.7901C7.55041 11.1304 6.86964 10.4496 6.2099 9.21503C5.99785 8.81825 5.89183 8.61985 5.85365 8.36076C5.81981 8.13108 5.84931 7.84277 5.92897 7.6247C6.01884 7.37871 6.18661 7.17739 6.52214 6.77475C6.85921 6.37026 7.02775 6.16802 7.11686 5.93919C7.20214 5.7202 7.23496 5.4843 7.21271 5.25036C7.18946 5.00589 7.08253 4.76532 6.86869 4.28417Z" stroke="#9E371A" strokeWidth="1.5" strokeLinecap="round"/>
							</svg>
						</span>
						<div className="privacy-contact">
							<p>+234 911 4597 013, +234 813 4459 519</p>
						</div>
					</div>
					<div className="privacy-contact-wrap">
						<span className="contact-site-detail-icon" aria-hidden="true">
							<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
								<path opacity="0.4" d="M6.82412 15.3476C8.27948 15.3841 9.72052 15.3841 11.1759 15.3476C13.5373 15.2883 14.7179 15.2586 15.5663 14.407C16.4146 13.5554 16.4391 12.4059 16.4882 10.1067V10.1067C16.5039 9.36745 16.5039 8.63256 16.4882 7.8933C16.4544 6.30946 16.4323 5.27115 16.1444 4.5L9 8.25L1.85558 4.5C1.56774 5.27115 1.5456 6.30945 1.51182 7.89328C1.49606 8.63255 1.49606 9.36745 1.51182 10.1067C1.56086 12.4059 1.58537 13.5554 2.43372 14.407C3.28206 15.2586 4.46275 15.2883 6.82412 15.3476Z" fill="#9E371A" stroke="#9E371A" strokeWidth="1.5" strokeLinejoin="round"/>
								<path d="M1.5 4.5L6.68477 7.43773C8.5962 8.52076 9.4038 8.52076 11.3152 7.43773L16.5 4.5" stroke="#9E371A" strokeWidth="1.5" strokeLinejoin="round"/>
								<path d="M1.51182 10.1067C1.56086 12.4059 1.58537 13.5554 2.43372 14.407C3.28206 15.2586 4.46275 15.2883 6.82412 15.3476C8.27948 15.3841 9.72052 15.3841 11.1759 15.3476C13.5373 15.2883 14.7179 15.2586 15.5663 14.407C16.4146 13.5554 16.4391 12.4059 16.4882 10.1067C16.5039 9.36745 16.5039 8.63256 16.4882 7.8933C16.4391 5.59415 16.4146 4.44457 15.5663 3.593C14.7179 2.74142 13.5373 2.71176 11.1759 2.65243C9.72052 2.61586 8.27948 2.61586 6.82412 2.65242C4.46275 2.71175 3.28206 2.74141 2.43371 3.59299C1.58537 4.44456 1.56085 5.59413 1.51182 7.89328C1.49606 8.63255 1.49606 9.36745 1.51182 10.1067Z" stroke="#9E371A" strokeWidth="1.5" strokeLinejoin="round"/>
							</svg>
						</span>
						<div className="privacy-contact">
							<a href="mailto:privacy@prolianceltd.com">privacy@prolianceltd.com</a>
						</div>
					</div>
					
				</div>
			</section>
		</div>
	);
}

export default PrivacyPolicyPage;
