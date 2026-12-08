import Link from "next/link";
import { COMPANY_NAME } from "../../lib/constants";
import Section from "../common/Section";
import { pickByLanguage, useLanguage } from "../../lib/language";

const HERO_SECTION_COPY = {
	en: {
		titleSuffix: "Company Landing Page",
		lead: "Boilerplate structure for a scalable company website with dedicated pages and reusable sections.",
		contactCta: "Contact Us"
	},
	fr: {
		titleSuffix: "Page d'accueil de l'entreprise",
		lead: "Structure de base pour un site d'entreprise evolutif avec des pages dediees et des sections reutilisables.",
		contactCta: "Contactez-nous"
	},
	es: {
		titleSuffix: "Pagina principal de la empresa",
		lead: "Estructura plantilla para un sitio de empresa escalable con paginas dedicadas y secciones reutilizables.",
		contactCta: "Contactenos"
	}
} as const;

function HeroSection() {
	const { language } = useLanguage();
	const copy = pickByLanguage(HERO_SECTION_COPY, language);

	return (
		<Section className="hero-section">
			<div className="container">
				<h1>{`${COMPANY_NAME} ${copy.titleSuffix}`}</h1>
				<p>{copy.lead}</p>
				<div className="hero-actions">
					<Link href="/contact" className="btn btn-link">
						{copy.contactCta}
					</Link>
				</div>
			</div>
		</Section>
	);
}

export default HeroSection;
