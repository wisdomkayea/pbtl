"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import "./page.css";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { sendQuoteRequest } from "../../lib/contactApi";
import { resolveUserLocation } from "../../lib/location";
import { pickByLanguage, useLanguage } from "../../lib/language";

const REQUEST_COPY = {
	en: {
		heading: "Request a Demo",
		description: "Share a few details about what you're looking for, and we'll help you find the right service or custom solution.",
		firstName: "First Name",
		lastName: "Last Name",
		companyName: "Company Name",
		email: "Email",
		products: "Products",
		selectProduct: "Select a product",
		customSolution: "Custom Solution",
		customDetails: "Custom Solution Details",
		requestDetails: "Request Details",
		submit: "Submit",
		productOptionsAria: "Product options",
		chooseProductError: "Please select a product or service.",
		successFallback: "Quote request sent successfully",
		errorFallback: "Unable to send quote request.",
		privacyNote:
			"All our services are carried out with the clear understanding that our customer data privacy is important, and we are committed to the protection of personal information in accordance with the General Data Protection Regulation (GDPR), the Nigeria Data Protection Act (NDPA), and other relevant global privacy regulations. For more information about our Data & Privacy Policy, please visit our",
		privacyPolicy: "Privacy Policy",
		pageAria: "Request quote page"
	},
	fr: {
		heading: "Demander une demo",
		description: "Partagez quelques details sur votre besoin, et nous vous aiderons a trouver le bon service ou une solution personnalisee.",
		firstName: "Prenom",
		lastName: "Nom",
		companyName: "Nom de l'entreprise",
		email: "Email",
		products: "Produits",
		selectProduct: "Selectionnez un produit",
		customSolution: "Solution personnalisee",
		customDetails: "Details de la solution personnalisee",
		requestDetails: "Details de la demande",
		submit: "Envoyer",
		productOptionsAria: "Options de produit",
		chooseProductError: "Veuillez selectionner un produit ou service.",
		successFallback: "Demande envoyee avec succes",
		errorFallback: "Impossible d'envoyer la demande.",
		privacyNote:
			"Tous nos services sont fournis avec l'engagement clair de proteger les donnees clients, conformement au GDPR, au NDPA du Nigeria et aux autres regles mondiales de confidentialite. Pour plus d'informations sur notre politique de donnees et confidentialite, consultez notre",
		privacyPolicy: "Politique de confidentialite",
		pageAria: "Page de demande de devis"
	},
	es: {
		heading: "Solicitar demo",
		description: "Comparta algunos detalles de lo que necesita y le ayudaremos a encontrar el servicio correcto o una solucion personalizada.",
		firstName: "Nombre",
		lastName: "Apellido",
		companyName: "Nombre de la empresa",
		email: "Correo",
		products: "Productos",
		selectProduct: "Seleccione un producto",
		customSolution: "Solucion personalizada",
		customDetails: "Detalles de solucion personalizada",
		requestDetails: "Detalles de la solicitud",
		submit: "Enviar",
		productOptionsAria: "Opciones de producto",
		chooseProductError: "Seleccione un producto o servicio.",
		successFallback: "Solicitud enviada correctamente",
		errorFallback: "No se pudo enviar la solicitud.",
		privacyNote:
			"Todos nuestros servicios se prestan con el compromiso de proteger la privacidad de los datos del cliente, en cumplimiento del GDPR, la NDPA de Nigeria y otras normas globales. Para mas informacion sobre nuestra politica de datos y privacidad, visite nuestra",
		privacyPolicy: "Politica de privacidad",
		pageAria: "Pagina de solicitud de cotizacion"
	}
} as const;

const PRODUCT_OPTION_LABELS = {
	en: {
		"care-administrator": "E3OS Care Administrator",
		recruitment: "E3OS Recruitment",
		"pro-dms": "PRO DMS",
		"human-resources": "E3OS Human Resources",
		workhub: "E3OS WorkHub",
		"audit-compliance": "E3OS Audit & Compliance",
		"assets-management": "E3OS Assets Management",
		finance: "E3OS Finance",
		procurement: "E3OS Procurement",
		cmvp: "CMVP",
		"pro-learn": "PRO Learn",
		custom: "Custom Solution"
	},
	fr: {
		"care-administrator": "E3OS Care Administrator",
		recruitment: "E3OS Recruitment",
		"pro-dms": "PRO DMS",
		"human-resources": "E3OS Human Resources",
		workhub: "E3OS WorkHub",
		"audit-compliance": "E3OS Audit et Conformite",
		"assets-management": "E3OS Gestion des Actifs",
		finance: "E3OS Finance",
		procurement: "E3OS Achats",
		cmvp: "CMVP",
		"pro-learn": "PRO Learn",
		custom: "Solution personnalisee"
	},
	es: {
		"care-administrator": "E3OS Care Administrator",
		recruitment: "E3OS Recruitment",
		"pro-dms": "PRO DMS",
		"human-resources": "E3OS Human Resources",
		workhub: "E3OS WorkHub",
		"audit-compliance": "E3OS Auditoria y Cumplimiento",
		"assets-management": "E3OS Gestion de Activos",
		finance: "E3OS Finance",
		procurement: "E3OS Compras",
		cmvp: "CMVP",
		"pro-learn": "PRO Learn",
		custom: "Solucion personalizada"
	}
} as const;

const PRODUCT_OPTION_VALUES = new Set([
	"care-administrator",
	"recruitment",
	"pro-dms",
	"human-resources",
	"workhub",
	"audit-compliance",
	"assets-management",
	"finance",
	"procurement",
	"cmvp",
	"pro-learn",
	"custom"
]);

function RequestQuotePageContent() {
	const { language } = useLanguage();
	const copy = pickByLanguage(REQUEST_COPY, language);
	const labels = pickByLanguage(PRODUCT_OPTION_LABELS, language);
	const productOptions = [
		{ value: "care-administrator", label: labels["care-administrator"] },
		{ value: "recruitment", label: labels.recruitment },
		{ value: "pro-dms", label: labels["pro-dms"] },
		{ value: "human-resources", label: labels["human-resources"] },
		{ value: "workhub", label: labels.workhub },
		{ value: "audit-compliance", label: labels["audit-compliance"] },
		{ value: "assets-management", label: labels["assets-management"] },
		{ value: "finance", label: labels.finance },
		{ value: "procurement", label: labels.procurement },
		{ value: "cmvp", label: labels.cmvp },
		{ value: "pro-learn", label: labels["pro-learn"] },
		{ value: "custom", label: labels.custom }
	];
	const searchParams = useSearchParams();
	const [selectedProduct, setSelectedProduct] = useState("");
	const [isProductMenuOpen, setIsProductMenuOpen] = useState(false);
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);
	const productMenuRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const handleOutsideClick = (event: MouseEvent) => {
			if (!productMenuRef.current) {
				return;
			}

			if (!productMenuRef.current.contains(event.target as Node)) {
				setIsProductMenuOpen(false);
			}
		};

		const handleEscape = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsProductMenuOpen(false);
			}
		};

		document.addEventListener("mousedown", handleOutsideClick);
		window.addEventListener("keydown", handleEscape);

		return () => {
			document.removeEventListener("mousedown", handleOutsideClick);
			window.removeEventListener("keydown", handleEscape);
		};
	}, []);

	const selectedProductLabel =
		productOptions.find((option) => option.value === selectedProduct)?.label ?? copy.selectProduct;

	useEffect(() => {
		const productParam = (searchParams?.get("product") ?? "").trim().toLowerCase();

		if (!productParam) {
			setSelectedProduct("");
			return;
		}

		if (PRODUCT_OPTION_VALUES.has(productParam)) {
			setSelectedProduct(productParam);
		}
	}, [searchParams]);

	useEffect(() => {
		if (!toast) {
			return;
		}

		const timeoutId = window.setTimeout(() => {
			setToast(null);
		}, 3500);

		return () => {
			window.clearTimeout(timeoutId);
		};
	}, [toast]);

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const form = event.currentTarget;
		const formData = new FormData(form);
		const customSolution = (formData.get("customSolution")?.toString() ?? "").trim();
		const requestDetails = (formData.get("requestDetails")?.toString() ?? "").trim();

		const service = selectedProduct === "custom" ? customSolution : selectedProductLabel;

		if (!service || service === copy.selectProduct) {
			setToast({ type: "error", message: copy.chooseProductError });
			return;
		}

		setIsSubmitting(true);

		try {
			const location = await resolveUserLocation();

			const response = await sendQuoteRequest({
				firstName: (formData.get("firstName")?.toString() ?? "").trim(),
				lastName: (formData.get("lastName")?.toString() ?? "").trim(),
				companyName: (formData.get("companyName")?.toString() ?? "").trim(),
				email: (formData.get("email")?.toString() ?? "").trim(),
				location,
				site: "pbtl",
				service,
				requestDetails: selectedProduct === "custom" ? `${requestDetails}\n\nCustom Solution Details: ${customSolution}` : requestDetails
			});

			setToast({ type: "success", message: response.message || copy.successFallback });
			form.reset();
			setSelectedProduct("");
			setIsProductMenuOpen(false);
		} catch (error) {
			const errorMessage = error instanceof Error ? error.message : copy.errorFallback;
			setToast({ type: "error", message: errorMessage });
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section className="request-quote-page" aria-label={copy.pageAria}>
			<div className="container request-quote-container">
				<header className="request-quote-header">
					<h1>{copy.heading}</h1>
					<p>
						{copy.description}
					</p>
				</header>

				<form className="request-quote-form" noValidate onSubmit={handleSubmit}>
					<div className="request-quote-row-two">
						<div className="request-quote-field request-quote-field-line">
							<label htmlFor="requestFirstName">
								{copy.firstName} <span>*</span>
							</label>
							<input id="requestFirstName" name="firstName" type="text" required />
						</div>

						<div className="request-quote-field request-quote-field-line">
							<label htmlFor="requestLastName">
								{copy.lastName} <span>*</span>
							</label>
							<input id="requestLastName" name="lastName" type="text" required />
						</div>
					</div>

					<div className="request-quote-field request-quote-field-line">
						<label htmlFor="requestCompanyName">
							{copy.companyName} <span>*</span>
						</label>
						<input id="requestCompanyName" name="companyName" type="text" required />
					</div>

					<div className="request-quote-field request-quote-field-line">
						<label htmlFor="requestEmail">
							{copy.email} <span>*</span>
						</label>
						<input id="requestEmail" name="email" type="email" required />
					</div>

					<div className="request-quote-field-select">
						<label htmlFor="requestProduct">
							{copy.products} <span>*</span>
						</label>
						<input type="hidden" name="product" value={selectedProduct} />
						<div className="request-quote-custom-select" ref={productMenuRef}>
							<button
								type="button"
								id="requestProduct"
								className={`request-quote-select-trigger ${selectedProduct ? "has-value" : ""}`}
								onClick={() => setIsProductMenuOpen((previous) => !previous)}
								aria-haspopup="listbox"
								aria-expanded={isProductMenuOpen}
							>
								<span>{selectedProductLabel}</span>
								<span className={`request-quote-select-arrow ${isProductMenuOpen ? "open" : ""}`} aria-hidden="true">
									<svg viewBox="0 0 16 16" fill="none">
										<path d="M3.5 6.5 8 11l4.5-4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</span>
							</button>

							{isProductMenuOpen && (
								<ul className="request-quote-select-menu" role="listbox" aria-label={copy.productOptionsAria}>
									{productOptions.map((option) => (
										<li key={option.value}>
											<button
												type="button"
												className={`request-quote-select-option ${selectedProduct === option.value ? "active" : ""}`}
												onClick={() => {
													setSelectedProduct(option.value);
													setIsProductMenuOpen(false);
												}}
												role="option"
												aria-selected={selectedProduct === option.value}
											>
												{option.label}
											</button>
										</li>
									))}
								</ul>
							)}
						</div>
					</div>

					{selectedProduct === "custom" && (
						<div className="request-quote-field request-quote-field-line">
							<label htmlFor="requestCustomSolution">{copy.customDetails} <span>*</span></label>
							<textarea id="requestCustomSolution" name="customSolution" rows={1} required />
						</div>
					)}

					<div className="request-quote-field request-quote-field-line">
						<label htmlFor="requestDetails">
							{copy.requestDetails} <span>*</span>
						</label>
						<textarea id="requestDetails" name="requestDetails" rows={1} required />
					</div>

					<button type="submit" className="request-quote-submit" disabled={isSubmitting}>
						{copy.submit}
					</button>
				</form>
				{toast && (
					<div className={`site-toast site-toast-${toast.type}`} role="status" aria-live="polite">
						{toast.message}
					</div>
				)}
				<div className="container privacy-site-privacy-note">
					{copy.privacyNote} <span className="privacy-note"><Link href="/privacy-policy">{copy.privacyPolicy}</Link></span>.
				</div>
			</div>
		</section>
	);
}

export default function RequestQuotePage() {
	return (
		<Suspense fallback={null}>
			<RequestQuotePageContent />
		</Suspense>
	);
}
