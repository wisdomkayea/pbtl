import Link from "next/link";
import Section from "../common/Section";
import { pickByLanguage, useLanguage } from "../../lib/language";

const CONTACT_CTA_COPY = {
	en: {
		heading: "Need to reach us?",
		body: "Use the contact page boilerplate and plug in your company channels when ready.",
		cta: "Go to Contact Us"
	},
	fr: {
		heading: "Besoin de nous joindre ?",
		body: "Utilisez la page de contact et renseignez vos canaux lorsque vous etes pret.",
		cta: "Aller a la page de contact"
	},
	es: {
		heading: "Necesita contactarnos?",
		body: "Use la pagina de contacto y agregue los canales de su empresa cuando este listo.",
		cta: "Ir a Contactenos"
	}
} as const;

function ContactCtaSection() {
	const { language } = useLanguage();
	const copy = pickByLanguage(CONTACT_CTA_COPY, language);

	return (
		<Section className="contact-cta-section">
			<div className="container">
				<h2>{copy.heading}</h2>
				<p>{copy.body}</p>
				<Link href="/contact" className="btn btn-link">
					{copy.cta}
				</Link>
			</div>
		</Section>
	);
}

export default ContactCtaSection;
