"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { COMPANY_NAME } from "../../lib/constants";
import CompanyLogoBlack from "../../assets/images/logo_black.png";
import CompanyLogoWhite from "../../assets/images/logo_white.png";
import { Globe02Icon } from "hugeicons-react";
import { LANGUAGE_OPTIONS, pickByLanguage, useLanguage } from "../../lib/language";

const HEADER_COPY = {
	en: {
		solutions: "Solutions",
		products: "Products",
		industries: "Industries",
		contact: "Contact",
		about: "About Us",
		company: "Company",
		requestDemo: "Request a Demo",
		mainNavigation: "Main navigation",
		openMenu: "Open menu",
		closeMenu: "Close menu",
		changeLanguage: "Change language",
		selectLanguage: "Select language"
	},
	fr: {
		solutions: "Solutions",
		products: "Produits",
		industries: "Secteurs",
		contact: "Contact",
		about: "A propos",
		company: "Entreprise",
		requestDemo: "Demander une demo",
		mainNavigation: "Navigation principale",
		openMenu: "Ouvrir le menu",
		closeMenu: "Fermer le menu",
		changeLanguage: "Changer la langue",
		selectLanguage: "Choisir la langue"
	},
	es: {
		solutions: "Soluciones",
		products: "Productos",
		industries: "Industrias",
		contact: "Contacto",
		about: "Nosotros",
		company: "Empresa",
		requestDemo: "Solicitar demo",
		mainNavigation: "Navegacion principal",
		openMenu: "Abrir menu",
		closeMenu: "Cerrar menu",
		changeLanguage: "Cambiar idioma",
		selectLanguage: "Seleccionar idioma"
	}
} as const;

function Header() {
	const pathname = usePathname();
	const router = useRouter();
	const { language, setLanguage } = useLanguage();
	const isAboutPage = pathname === "/about";
	const isCompanySection = pathname === "/about" || pathname === "/contact";
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isCompanyOpen, setIsCompanyOpen] = useState(false);
	const [isLanguageOpen, setIsLanguageOpen] = useState(false);
	const languageMenuRef = useRef<HTMLDivElement>(null);
	const copy = pickByLanguage(HEADER_COPY, language);

	const getNavClass = (isActive: boolean) =>
		`nav-link site-nav-link ${isAboutPage ? "about-bridge-nav-link" : ""} ${isActive ? "site-nav-link-active" : ""}`;

	useEffect(() => {
		setIsMenuOpen(false);
		setIsCompanyOpen(false);
		setIsLanguageOpen(false);
	}, [pathname]);

	useEffect(() => {
		const closeOnOutsideClick = (event: MouseEvent) => {
			if (!languageMenuRef.current?.contains(event.target as Node)) {
				setIsLanguageOpen(false);
			}
		};

		document.addEventListener("mousedown", closeOnOutsideClick);
		return () => {
			document.removeEventListener("mousedown", closeOnOutsideClick);
		};
	}, []);

	useEffect(() => {
		const routesToPrefetch = ["/", "/solutions", "/industries", "/about", "/contact", "/request-quote", "/privacy-policy"];
		routesToPrefetch.forEach((route) => router.prefetch(route));
	}, [router]);

	return (
		<header className={`site-header site-nav ${isAboutPage ? "about-bridge-header" : ""}`}>
			<div className="container header-content site-nav-content">
				<Link
					href="/"
					className={`brand-mark site-brand ${isAboutPage ? "about-bridge-brand" : ""}`}
					aria-label={`${COMPANY_NAME} home`}
				>
					<img
						src={(isAboutPage ? CompanyLogoWhite : CompanyLogoBlack).src}
						alt={`${COMPANY_NAME} logo`}
						className="header-logo"
					/>
				</Link>
				<button
					type="button"
					className={`site-mobile-menu-toggle ${isMenuOpen ? "site-mobile-menu-toggle-open" : ""} ${isAboutPage ? "about-bridge-menu-toggle" : ""}`}
					onClick={() => setIsMenuOpen((open) => !open)}
					aria-expanded={isMenuOpen}
					aria-controls="site-primary-navigation"
					aria-label={isMenuOpen ? copy.closeMenu : copy.openMenu}
				>
					<span className="site-mobile-menu-line" aria-hidden="true" />
					<span className="site-mobile-menu-line" aria-hidden="true" />
					<span className="site-mobile-menu-line" aria-hidden="true" />
				</button>

				<div className={`site-mobile-panel ${isMenuOpen ? "site-mobile-panel-open" : ""}`}>
					<nav
						id="site-primary-navigation"
						aria-label={copy.mainNavigation}
						className="site-nav-links-wrap"
					>
						<ul className="nav-list site-nav-list">
							<li>
								<Link
									href="/solutions"
									onClick={() => setIsMenuOpen(false)}
									className={getNavClass(pathname === "/solutions")}
								>
									{copy.solutions}
								</Link>
							</li>
								<li>
								<Link
									href="/#product"
									onClick={() => setIsMenuOpen(false)}
									className={getNavClass(pathname === "/")}
								>
									{copy.products}
								</Link>
							</li>
							<li>
								<Link
									href="/industries"
									onClick={() => setIsMenuOpen(false)}
									className={getNavClass(pathname === "/industries")}
								>
									{copy.industries}
								</Link>
							</li>
						
							<li className="site-nav-mobile-only">
								<Link
									href="/contact"
									onClick={() => {
										setIsMenuOpen(false);
										setIsCompanyOpen(false);
									}}
									className={getNavClass(pathname === "/contact")}
								>
									{copy.contact}
								</Link>
							</li>
							<li className="site-nav-mobile-only">
								<Link
									href="/about"
									onClick={() => {
										setIsMenuOpen(false);
										setIsCompanyOpen(false);
									}}
									className={getNavClass(pathname === "/about")}
								>
									{copy.about}
								</Link>
							</li>

							<li className={`site-nav-item-with-submenu site-nav-desktop-only ${isCompanyOpen ? "site-nav-item-open" : ""}`}>
									<button
										type="button"
										className={`nav-link site-nav-link site-nav-submenu-trigger ${isAboutPage ? "about-bridge-nav-link" : ""} ${isCompanySection ? "site-nav-link-active" : ""}`}
										onClick={() => setIsCompanyOpen((open) => !open)}
										aria-expanded={isCompanyOpen}
										aria-controls="company-submenu"
									>
										{copy.company}
									</button>
									<ul
										id="company-submenu"
										className={`site-nav-submenu ${isCompanyOpen ? "site-nav-submenu-open" : ""}`}
									>
										<li>
											<Link
												href="/contact"
												onClick={() => {
													setIsMenuOpen(false);
													setIsCompanyOpen(false);
												}}
												className={`nav-link site-nav-link site-nav-sublink ${isAboutPage ? "about-bridge-nav-link" : ""} ${pathname === "/contact" ? "site-nav-link-active" : ""}`}
											>
												{copy.contact}
											</Link>
										</li>
										<li>
											<Link
												href="/about"
												onClick={() => {
													setIsMenuOpen(false);
													setIsCompanyOpen(false);
												}}
												className={`nav-link site-nav-link site-nav-sublink ${isAboutPage ? "about-bridge-nav-link" : ""} ${pathname === "/about" ? "site-nav-link-active" : ""}`}
											>
												{copy.about}
											</Link>
										</li>
									</ul>
							</li>
						</ul>
					</nav>

						<div className="site-language-switch" ref={languageMenuRef}>
							<button
								type="button"
								className={`site-language-trigger ${isAboutPage ? "about-bridge-nav-link" : ""}`}
								onClick={() => setIsLanguageOpen((open) => !open)}
								aria-label={copy.changeLanguage}
								aria-haspopup="listbox"
								aria-expanded={isLanguageOpen}
							>
								<Globe02Icon width={20} className="site-language-icon" />
								<span className="site-language-code">{language.toUpperCase()}</span>
							</button>
							{isLanguageOpen && (
								<ul className="site-language-menu" role="listbox" aria-label={copy.selectLanguage}>
									{LANGUAGE_OPTIONS.map((option) => (
										<li key={option.value}>
											<button
												type="button"
												className={`site-language-option ${language === option.value ? "site-language-option-active" : ""}`}
												onClick={() => {
													setLanguage(option.value);
													setIsLanguageOpen(false);
												}}
												role="option"
												aria-selected={language === option.value}
											>
												{option.label}
											</button>
										</li>
									))}
								</ul>
							)}
						</div>

					<Link
						href="/request-quote"
						onClick={() => setIsMenuOpen(false)}
						className={`quote-button site-nav-quote ${isAboutPage ? "about-bridge-quote-button" : ""}`}
						aria-label={copy.requestDemo}
					>
							{copy.requestDemo}
					</Link>
				</div>
			</div>
		</header>
	);
}

export default Header;
