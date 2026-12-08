"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY_NAME } from "../../lib/constants";
import CompanyLogoBlack from "../../assets/images/logo_black.png";
import { pickByLanguage, useLanguage } from "../../lib/language";

const FOOTER_COPY = {
	en: {
		solutions: "Solutions",
		industries: "Industries",
		contact: "Contact",
		about: "About Us",
		privacy: "Privacy Policy",
		copyright: "All rights reserved",
		footerNavigation: "Footer navigation"
	},
	fr: {
		solutions: "Solutions",
		industries: "Secteurs",
		contact: "Contact",
		about: "A propos",
		privacy: "Politique de confidentialite",
		copyright: "Tous droits reserves",
		footerNavigation: "Navigation de pied de page"
	},
	es: {
		solutions: "Soluciones",
		industries: "Industrias",
		contact: "Contacto",
		about: "Nosotros",
		privacy: "Politica de privacidad",
		copyright: "Todos los derechos reservados",
		footerNavigation: "Navegacion del pie"
	}
} as const;

function Footer() {
	const pathname = usePathname();
	const { language } = useLanguage();
	const copy = pickByLanguage(FOOTER_COPY, language);
	const isAboutPage = pathname === "/about";
	const isContactPage = pathname === "/contact";

	return (
		<footer
			className={`site-footer ${isAboutPage || isContactPage ? "about-bridge-footer" : ""}`}
		>
			<div className="container footer-content footer-content-extended">
				<Link
					href="/"
					className={`brand-mark site-brand footer-brand ${isAboutPage ? "about-bridge-brand" : ""}`}
					aria-label={`${COMPANY_NAME} home`}
				>
					<img src={CompanyLogoBlack.src} alt={`${COMPANY_NAME} logo`} className="footer-logo" />
				</Link>

				<nav aria-label={copy.footerNavigation} className="footer-nav">
					<ul className="nav-list footer-nav-list">
						<li>
							<Link href="/solutions" className="footer-nav-link">
								{copy.solutions}
							</Link>
						</li>
						<li>
							<Link href="/industries" className="footer-nav-link">
								{copy.industries}
							</Link>
						</li>
						<li>
							<Link href="/contact" className="footer-nav-link">
								{copy.contact}
							</Link>
						</li>
						<li>
							<Link href="/about" className="footer-nav-link">
								{copy.about}
							</Link>
						</li>
						<li>
							<Link href="/privacy-policy" className="footer-nav-link">
								{copy.privacy}
							</Link>
						</li>
					</ul>
				</nav>

				<p className="footer-copyright">
					{`Copyright © ${new Date().getFullYear()} ${COMPANY_NAME}. ${copy.copyright}`}
				</p>
			</div>
		</footer>
	);
}

export default Footer;
