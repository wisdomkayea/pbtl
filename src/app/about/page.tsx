"use client";

import { useEffect, useState } from "react";
import "./page.css";
import ABOUT_PATTERN from "../../assets/images/about-pattern.png";
import VISION_IMAGE from "../../assets/images/pbtl-vision.webp";
import MISSION_IMAGE from "../../assets/images/pbtl-mission.webp";
import RING_LEFT from "../../assets/images/ring_left.png";
import RING_RIGHT from "../../assets/images/ring_right.png";
import { JusticeScale01Icon, ZapIcon, BulbIcon, TradeUpIcon } from "hugeicons-react";
import { pickByLanguage, useLanguage } from "../../lib/language";

const ABOUT_COPY = {
	en: {
		ariaLabel: "About PBTL",
		headingStart: "We are the",
		headingAccent: "Bridge",
		headingEnd: "Between Business and Technology",
		leadOne:
			"Proliance Business Technologies Limited was established with a singular purpose: to deliver technology that creates real, measurable impact for the organisations that depend on it.",
		leadTwo:
			"As a subsidiary of Proliance Ltd, we draw on decades of industry knowledge and consulting expertise to help businesses navigate digital transformation with clarity, confidence, and lasting results.",
		visionTitle: "Vision",
		visionBody:
			"To emerge as a leading technology services provider distinguished by our commitment to quality, standards and innovation.",
		missionTitle: "Mission",
		missionBody:
			"To drive the future of commerce by seamlessly integrating advanced technology into core business processes, turning digital transformation into a competitive advantage.",
		coreValuesTitle: "Core Values",
		statsAria: "Company statistics",
		visionAlt: "Hand holding a magnifier",
		missionAlt: "Ladder toward a target"
	},
	fr: {
		ariaLabel: "A propos de PBTL",
		headingStart: "Nous sommes le",
		headingAccent: "pont",
		headingEnd: "entre l'entreprise et la technologie",
		leadOne:
			"Proliance Business Technologies Limited a ete fondee avec un seul objectif: fournir une technologie qui cree un impact reel et mesurable pour les organisations qui en dependent.",
		leadTwo:
			"En tant que filiale de Proliance Ltd, nous mobilisons des decennies d'expertise pour aider les entreprises a reussir leur transformation digitale avec clarte, confiance et resultats durables.",
		visionTitle: "Vision",
		visionBody:
			"Devenir un leader des services technologiques reconnu pour la qualite, les standards et l'innovation.",
		missionTitle: "Mission",
		missionBody:
			"Faire avancer le commerce en integrant la technologie avancee au coeur des processus metiers, pour transformer le digital en avantage concurrentiel.",
		coreValuesTitle: "Valeurs fondamentales",
		statsAria: "Statistiques de l'entreprise",
		visionAlt: "Main tenant une loupe",
		missionAlt: "Echelle vers une cible"
	},
	es: {
		ariaLabel: "Sobre PBTL",
		headingStart: "Somos el",
		headingAccent: "puente",
		headingEnd: "entre negocio y tecnologia",
		leadOne:
			"Proliance Business Technologies Limited se creo con un unico proposito: entregar tecnologia que genere impacto real y medible para las organizaciones que dependen de ella.",
		leadTwo:
			"Como subsidiaria de Proliance Ltd, aprovechamos decadas de experiencia para ayudar a las empresas a avanzar en su transformacion digital con claridad, confianza y resultados duraderos.",
		visionTitle: "Vision",
		visionBody:
			"Ser un proveedor lider de servicios tecnologicos, distinguido por calidad, estandares e innovacion.",
		missionTitle: "Mision",
		missionBody:
			"Impulsar el futuro del comercio integrando tecnologia avanzada en los procesos centrales del negocio para convertir la transformacion digital en una ventaja competitiva.",
		coreValuesTitle: "Valores clave",
		statsAria: "Estadisticas de la empresa",
		visionAlt: "Mano sosteniendo una lupa",
		missionAlt: "Escalera hacia un objetivo"
	}
} as const;

const ABOUT_STATS = {
	en: ["Organizations Served", "Sectors", "Technology Products", "Client retention rate"],
	fr: ["Organisations accompagnees", "Secteurs", "Produits technologiques", "Taux de retention client"],
	es: ["Organizaciones atendidas", "Sectores", "Productos tecnologicos", "Tasa de retencion de clientes"]
} as const;

const ABOUT_VALUES = {
	en: ["Truth & Integrity", "Performance Driven", "Innovation", "Growth"],
	fr: ["Verite et integrite", "Performance", "Innovation", "Croissance"],
	es: ["Verdad e integridad", "Orientado a resultados", "Innovacion", "Crecimiento"]
} as const;

const STATS = [
	{ end: 500, suffix: "+" },
	{ end: 8, suffix: "+" },
	{ end: 4, suffix: "+" },
	{ end: 99, suffix: "%" }
];

const CORE_VALUES = [
	{
		icon: <JusticeScale01Icon />
	},
	{
		icon: <ZapIcon />
	},
	{
		icon: <BulbIcon />
	},
	{
		icon: <TradeUpIcon />
	}
];

function AboutUsPage() {
	const { language } = useLanguage();
	const copy = pickByLanguage(ABOUT_COPY, language);
	const statLabels = pickByLanguage(ABOUT_STATS, language);
	const valueLabels = pickByLanguage(ABOUT_VALUES, language);
	const [animatedStats, setAnimatedStats] = useState<number[]>(() => STATS.map(() => 0));

	useEffect(() => {
		const duration = 1400;
		const start = performance.now();
		let frameId = 0;

		const animate = (now: number) => {
			const progress = Math.min((now - start) / duration, 1);
			setAnimatedStats(STATS.map((stat) => Math.round(stat.end * progress)));

			if (progress < 1) {
				frameId = window.requestAnimationFrame(animate);
			}
		};

		frameId = window.requestAnimationFrame(animate);

		return () => {
			window.cancelAnimationFrame(frameId);
		};
	}, []);

	return (
		<div className="about-bridge-page" aria-label={copy.ariaLabel}>
			<section className="about-bridge-hero" data-reveal="zoom">
				<div
					className="about-bridge-pattern"
					style={{ backgroundImage: `url(${ABOUT_PATTERN.src})` }}
					aria-hidden="true"
				/>
				<div className="container about-bridge-hero-content" data-reveal data-reveal-delay="70">
					<h1>
						{copy.headingStart} <span>{copy.headingAccent}</span> {copy.headingEnd}
					</h1>
					<div className="about-bridge-lead-copy">
						<p>
							{copy.leadOne}
						</p>
						<p>
							{copy.leadTwo}
						</p>
					</div>
				</div>
			</section>

			<section className="about-bridge-stats" aria-label={copy.statsAria} data-reveal>
				<div className="container about-bridge-stats-grid">
					{STATS.map((stat, index) => (
						<div key={statLabels[index]} className="about-stat-item" data-reveal="zoom" data-reveal-delay={String(200 + index * 200)}>
							<p className="about-stat-value">{`${animatedStats[index]}${stat.suffix}`}</p>
							<p className="about-stat-label">{statLabels[index]}</p>
						</div>
					))}
				</div>
			</section>

			<section className="about-bridge-mission-vision" data-reveal>
				<div className="container about-bridge-mv-wrap">
					<img src={RING_LEFT.src} className="about-bridge-ring about-bridge-ring-left" alt="" aria-hidden="true" />
					<img src={RING_RIGHT.src} className="about-bridge-ring about-bridge-ring-right" alt="" aria-hidden="true" />

					<div className="about-bridge-row about-bridge-row-vision" data-reveal>
						<div className="about-bridge-image-wrap" data-reveal="left">
							<img src={VISION_IMAGE.src} alt={copy.visionAlt}/>
						</div>
						<div className="about-bridge-text-wrap" data-reveal="right" data-reveal-delay="80">
							<h2>{copy.visionTitle}</h2>
							<p>
								{copy.visionBody}
							</p>
						</div>
					</div>

					<div className="about-bridge-row about-bridge-row-mission" data-reveal>
						<div className="about-bridge-text-wrap" data-reveal="left">
							<h2>{copy.missionTitle}</h2>
							<p>
								{copy.missionBody}
							</p>
						</div>
						<div className="about-bridge-image-wrap" data-reveal="right" data-reveal-delay="80">
							<img src={MISSION_IMAGE.src} alt={copy.missionAlt} />
						</div>
					</div>

					<div className="about-bridge-core-values" data-reveal>
						<h2 data-reveal="left">{copy.coreValuesTitle}</h2>
						<div className="about-bridge-values-grid">
							{CORE_VALUES.map((value, index) => (
								<div
									key={valueLabels[index]}
									className="about-value-chip"
									data-reveal="zoom"
									data-reveal-delay={String(50 + index * 70)}
								>
									<span className="about-value-icon" aria-hidden="true">
										{value.icon}
									</span>
									<span className="about-value-label">{valueLabels[index]}</span>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}

export default AboutUsPage;
