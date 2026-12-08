"use client";

import "./page.css";
import Link from "next/link";
import ABOUT_PATTERN from "../../assets/images/about-pattern.png";
import SERVICE_SOFTWARE from "../../assets/images/services/service-software.webp";
import SERVICE_AUDIT from "../../assets/images/services/service-audit.webp";
import SERVICE_CARE from "../../assets/images/services/care-rostering.webp";
import SERVICE_INTEGRITY from "../../assets/images/services/service-integrity.webp";
import SERVICE_LIMS from "../../assets/images/services/service-verification.webp";
import SERVICE_MEDICAL from "../../assets/images/services/medical-administrative.webp";
import SERVICE_CERTIFICATE from "../../assets/images/services/certificate-management.webp";
import SERVICE_BRAND from "../../assets/images/services/service-brand.webp";
import { pickByLanguage, useLanguage } from "../../lib/language";

const SOLUTIONS_COPY = {
	en: {
		heroTitle: "Everything Your Business Needs to Grow, Backed by Technology",
		heroDescription:
			"PBTL builds innovative solutions across engineering, technology, consultancy, and enterprise operations helping businesses streamline processes, improve performance, and scale with confidence.",
		introTitle: "Solutions We Offer",
		introDescription:
			"Browse our full range of technology services below. Each one is delivered by a team of experts who understand your industry and are committed to getting it right.",
		ctaTitle: "Let's Find the Right Solution for You",
		ctaDescription:
			"See a service that fits your business? Reach out to our team and we will walk you through how PBTL can implement it for your organisation quickly and efficiently.",
		ctaButton: "Contact Us"
	},
	fr: {
		heroTitle: "Tout ce qu'il faut a votre entreprise pour grandir, avec la technologie",
		heroDescription:
			"PBTL construit des solutions innovantes pour l'ingenierie, la technologie, le conseil et les operations d'entreprise afin d'aider les organisations a optimiser leurs processus, ameliorer la performance et evoluer en confiance.",
		introTitle: "Nos solutions",
		introDescription:
			"Parcourez notre gamme complete de services technologiques. Chaque solution est livree par des experts qui comprennent votre secteur et vos priorites.",
		ctaTitle: "Trouvons la bonne solution pour vous",
		ctaDescription:
			"Une solution vous interesse ? Contactez notre equipe et nous vous montrerons comment PBTL peut la deployer rapidement et efficacement.",
		ctaButton: "Nous contacter"
	},
	es: {
		heroTitle: "Todo lo que su empresa necesita para crecer, respaldado por tecnologia",
		heroDescription:
			"PBTL desarrolla soluciones innovadoras en ingenieria, tecnologia, consultoria y operaciones empresariales para ayudar a las empresas a optimizar procesos, mejorar rendimiento y escalar con confianza.",
		introTitle: "Soluciones que ofrecemos",
		introDescription:
			"Explore nuestra gama completa de servicios tecnologicos. Cada solucion es entregada por expertos que entienden su industria y objetivos.",
		ctaTitle: "Encontremos la solucion adecuada para usted",
		ctaDescription:
			"Si ve un servicio que encaja con su negocio, contacte a nuestro equipo y le mostraremos como PBTL puede implementarlo de forma rapida y eficiente.",
		ctaButton: "Contactar"
	}
} as const;

const SERVICE_TITLES = {
	en: [
		"Software Development & Digital Solutions",
		"Technology Auditing and Assurance",
		"Care Rostering Management Systems",
		"Asset Integrity and Reliability",
		"Medical Administrative Records System:",
		"Corporate Branding & Digital Solutions",
		"Laboratory Information Management System",
		"Certificate Management and Verification System"
	],
	fr: [
		"Developpement logiciel et solutions digitales",
		"Audit et assurance technologique",
		"Systemes de gestion de planning des soins",
		"Integrite et fiabilite des actifs",
		"Systeme de dossiers administratifs medicaux:",
		"Branding corporate et solutions digitales",
		"Systeme de gestion d'information laboratoire",
		"Systeme de gestion et verification des certificats"
	],
	es: [
		"Desarrollo de software y soluciones digitales",
		"Auditoria y aseguramiento tecnologico",
		"Sistemas de gestion de turnos de cuidados",
		"Integridad y confiabilidad de activos",
		"Sistema de registros administrativos medicos:",
		"Branding corporativo y soluciones digitales",
		"Sistema de gestion de informacion de laboratorio",
		"Sistema de gestion y verificacion de certificados"
	]
} as const;

type ServiceItem = {
	title: string;
	description: string;
	image: string;
	accent: "soft" | "neutral";
};

const SERVICE_ITEMS: ServiceItem[] = [
	{
		title: "Software Development & Digital Solutions",
		description:
			"We design, develop, and implement customized software solutions and enterprise systems including ERP (HR, Recruitment, Care Rostering, Task Manager, Onboarding), Learning Management Systems, Electronic Document Management Systems, Customer Relationship Management (CRM) Systems, and Asset Management Systems.",
		image: SERVICE_SOFTWARE.src,
		accent: "neutral"
	},
	{
		title: "Technology Auditing and Assurance",
		description:
			"We conduct independent Technology Auditing and Assurance services to evaluate the effectiveness, security, reliability, and compliance of existing IT systems and digital infrastructure. Our audits help organizations identify vulnerabilities, improve system performance, and ensure their technology investments are well protected and optimally utilized.",
		image: SERVICE_AUDIT.src,
		accent: "soft"
	},
	{
		title: "Care Rostering Management Systems",
		description:
			"Our Care Rostering Management System is a powerful, user-friendly solution designed to optimize staff scheduling, shift management, and resource allocation in healthcare and social care environments. It automates rostering processes, reduces scheduling conflicts, ensures adequate coverage, and improves workforce efficiency while maintaining compliance with working hour regulations and staff preferences. With real-time updates and insightful reporting, organizations can minimize overtime costs, reduce staff burnout, and enhance overall service delivery quality.",
		image: SERVICE_CARE.src,
		accent: "neutral"
	},
	{
		title: "Asset Integrity and Reliability",
		description:
			"We specialize in Reliability Engineering and Asset Integrity Management, including Risk-Based Inspection (RBI) programs. Our solutions help clients maintain the integrity of critical assets, predict failures before they occur, and optimize maintenance strategies to reduce downtime and maintenance costs.",
		image: SERVICE_INTEGRITY.src,
		accent: "soft"
	},
	{
		title: "Medical Administrative Records System: ",
		description:
			"We provide a secure and efficient Medical Administrative Records System that streamlines patient registration, appointment management, billing, and administrative workflows in healthcare facilities. The system ensures accurate documentation, quick retrieval of records, and seamless coordination between departments while maintaining strict data privacy and regulatory compliance. By digitizing administrative processes, healthcare providers can significantly reduce paperwork, minimize errors, improve patient experience, and focus more on quality clinical care.",
		image: SERVICE_MEDICAL.src,
		accent: "soft"
	},
	{
		title: "Corporate Branding & Digital Solutions",
		description:
			"Great brands are not made by accident - they are built with intention. PBTL combines strategic thinking with creative execution to deliver brand identities that are professional, memorable, and aligned with your business goals.",
		image: SERVICE_BRAND.src,
		accent: "soft"
	},
	{
		title: "Laboratory Information Management System",
		description:
			"Our Laboratory Information Management System (LIMS) is a comprehensive digital solution that automates laboratory operations, from sample management and test scheduling to result recording, reporting, and quality control. ",
		image: SERVICE_LIMS.src,
		accent: "neutral"
	},
	{
		title: "Certificate Management and Verification System",
		description:
			"Our Certificate Management and Verification System offers a secure, centralized platform for issuing, storing, tracking, and verifying professional certificates, training credentials, and compliance documents. It eliminates the risks associated with fake certificates through blockchain-enabled or advanced digital verification features, giving organizations and stakeholders instant confidence in the authenticity of credentials. This solution is ideal for training institutions, regulatory bodies, and companies seeking to strengthen competence management and compliance assurance.",
		image: SERVICE_CERTIFICATE.src,
		accent: "neutral"
	}
];

const SERVICE_DESCRIPTIONS = {
	en: [
		"We design, develop, and implement customized software solutions and enterprise systems including ERP (HR, Recruitment, Care Rostering, Task Manager, Onboarding), Learning Management Systems, Electronic Document Management Systems, Customer Relationship Management (CRM) Systems, and Asset Management Systems.",
		"We conduct independent Technology Auditing and Assurance services to evaluate the effectiveness, security, reliability, and compliance of existing IT systems and digital infrastructure. Our audits help organizations identify vulnerabilities, improve system performance, and ensure their technology investments are well protected and optimally utilized.",
		"Our Care Rostering Management System is a powerful, user-friendly solution designed to optimize staff scheduling, shift management, and resource allocation in healthcare and social care environments. It automates rostering processes, reduces scheduling conflicts, ensures adequate coverage, and improves workforce efficiency while maintaining compliance with working hour regulations and staff preferences.",
		"We specialize in Reliability Engineering and Asset Integrity Management, including Risk-Based Inspection (RBI) programs. Our solutions help clients maintain the integrity of critical assets, predict failures before they occur, and optimize maintenance strategies to reduce downtime and maintenance costs.",
		"We provide a secure and efficient Medical Administrative Records System that streamlines patient registration, appointment management, billing, and administrative workflows in healthcare facilities.",
		"PBTL combines strategic thinking with creative execution to deliver brand identities that are professional, memorable, and aligned with your business goals.",
		"Our Laboratory Information Management System (LIMS) is a comprehensive digital solution that automates laboratory operations, from sample management and test scheduling to result recording, reporting, and quality control.",
		"Our Certificate Management and Verification System offers a secure, centralized platform for issuing, storing, tracking, and verifying professional certificates, training credentials, and compliance documents."
	],
	fr: [
		"Nous concevons, developpons et deployons des solutions logicielles personnalisees et des systemes d'entreprise incluant ERP (RH, recrutement, planification des soins, gestion des taches, integration), LMS, gestion electronique des documents, CRM et gestion des actifs.",
		"Nous effectuons des audits technologiques et des services d'assurance pour evaluer l'efficacite, la securite, la fiabilite et la conformite des systemes informatiques existants et de l'infrastructure numerique.",
		"Notre systeme de planification des soins est une solution conviviale con ue pour optimiser la planification du personnel, la gestion des quarts et l'allocation des ressources dans les environnements de soins.",
		"Nous sommes specialises en ingenierie de la fiabilite et gestion de l'integrite des actifs, y compris les programmes RBI. Nos solutions aident a maintenir l'integrite des actifs critiques et a optimiser les strategies de maintenance.",
		"Nous proposons un systeme securise et efficace de dossiers administratifs medicaux qui rationalise l'enregistrement des patients, la gestion des rendez-vous, la facturation et les flux administratifs.",
		"PBTL allie reflexion strategique et execution creative pour creer des identites de marque professionnelles et memorables.",
		"Notre LIMS est une solution numerique complete qui automatise les operations de laboratoire, de la gestion des echantillons a la planification des tests et au controle de qualite.",
		"Notre systeme de gestion et verification des certificats offre une plateforme securisee et centralisee pour emettre, stocker, suivre et verifier les certificats professionnels et documents de conformite."
	],
	es: [
		"Diseñamos, desarrollamos e implementamos soluciones de software personalizadas y sistemas empresariales, incluyendo ERP (RRHH, Reclutamiento, Programacion de Cuidados, Gestor de Tareas, Integracion), LMS, sistemas de gestion electronica de documentos, CRM y gestion de activos.",
		"Realizamos auditorias tecnologicas y servicios de aseguramiento para evaluar la eficacia, seguridad, fiabilidad y cumplimiento de los sistemas de TI existentes y la infraestructura digital.",
		"Nuestro sistema de programacion de cuidados es una solucion facil de usar diseñada para optimizar la programacion del personal, la gestion de turnos y la asignacion de recursos en entornos de salud.",
		"Nos especializamos en ingenieria de confiabilidad y gestion de la integridad de activos, incluidos programas RBI. Nuestras soluciones ayudan a mantener la integridad de activos criticos y optimizar estrategias de mantenimiento.",
		"Proveemos un sistema seguro y eficiente de registros administrativos medicos que agiliza el registro de pacientes, la gestion de citas, la facturacion y los flujos administrativos.",
		"PBTL combina pensamiento estrategico con ejecucion creativa para entregar identidades de marca profesionales y memorables.",
		"Nuestro LIMS es una solucion digital completa que automatiza las operaciones de laboratorio, desde la gestion de muestras hasta la programacion de pruebas y el control de calidad.",
		"Nuestro sistema de gestion y verificacion de certificados ofrece una plataforma segura y centralizada para emitir, almacenar, rastrear y verificar certificados profesionales y documentos de cumplimiento."
	]
} as const;

function SolutionsPage() {
	const { language } = useLanguage();
	const copy = pickByLanguage(SOLUTIONS_COPY, language);
	const titles = pickByLanguage(SERVICE_TITLES, language);
	const descriptions = pickByLanguage(SERVICE_DESCRIPTIONS, language);
	return (
		<div className="services-page" aria-label="Solutions offered by PBTL">
			<section className="services-hero" data-reveal="zoom">
				<div
					className="services-hero-pattern"
					style={{ backgroundImage: `url(${ABOUT_PATTERN.src})` }}
					aria-hidden="true"
				/>
				<div className="container services-hero-content">
					<h1 data-reveal data-reveal-delay="40">
						{copy.heroTitle}
					</h1>
					<p data-reveal data-reveal-delay="100">
						{copy.heroDescription}
					</p>
				</div>
			</section>

			<section className="services-intro" data-reveal>
				<div className="container">
					<h2 data-reveal data-reveal-delay="30">{copy.introTitle}</h2>
					<p data-reveal data-reveal-delay="70">
						{copy.introDescription}
					</p>
				</div>
			</section>

			<section className="services-list" aria-label="Service categories" >
				{SERVICE_ITEMS.map((item, index) => {
					const isReversed = index % 2 === 1;
					return (
						<article
							key={titles[index]}
							className={`services-card services-card-${item.accent} ${isReversed ? "services-card-reversed" : ""}`}
							data-reveal
						>
							<div
								className="container services-card-inner"
								data-reveal="zoom"
								data-reveal-delay={String(50 + (index % 2) * 20)}
							>
								<div className="services-card-copy">
									<h3>{titles[index]}</h3>
										<p>{descriptions[index]}</p>
								</div>
								<div className="services-card-image-wrap">
									<img src={item.image} alt={titles[index]} className={`${isReversed ? "services-card-image" : "services-card-image-reversed"} `} />
								</div>
							</div>
						</article>
					);
				})}
			</section>

			<section className="services-cta" data-reveal="zoom">
				<div className="container services-cta-content">
					<h2>{copy.ctaTitle}</h2>
					<p>
						{copy.ctaDescription}
					</p>
					<Link href="/contact" className="services-cta-button">
						{copy.ctaButton}
					</Link>
				</div>
			</section>
		</div>
	);
}

export default SolutionsPage;
