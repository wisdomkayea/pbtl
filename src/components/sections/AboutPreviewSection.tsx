import Link from "next/link";
import Section from "../common/Section";
import { pickByLanguage, useLanguage } from "../../lib/language";

const ABOUT_PREVIEW_COPY = {
	en: {
		title: "About PBTL",
		body: "This starter includes a dedicated About page so your company story, mission, and values can scale as content grows.",
		cta: "Learn more"
	},
	fr: {
		title: "A propos de PBTL",
		body: "Cette version contient une page A propos pour decrire votre histoire, mission et valeurs au fur et a mesure que le contenu se developpe.",
		cta: "En savoir plus"
	},
	es: {
		title: "Sobre PBTL",
		body: "Esta plantilla incluye una pagina Acerca de para que la historia, mision y valores de su empresa crezcan con el contenido.",
		cta: "Aprende mas"
	}
} as const;

function AboutPreviewSection() {
	const { language } = useLanguage();
	const copy = pickByLanguage(ABOUT_PREVIEW_COPY, language);

	return (
		<Section>
			<div className="container">
				<h2>{copy.title}</h2>
				<p>{copy.body}</p>
				<Link href="/about" className="text-link">
					{copy.cta}
				</Link>
			</div>
		</Section>
	);
}

export default AboutPreviewSection;
