"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "en" | "fr" | "es";

type LanguageOption = {
	value: Language;
	label: string;
};

const STORAGE_KEY = "pbtl-language";

export const LANGUAGE_OPTIONS: LanguageOption[] = [
	{ value: "en", label: "English" },
	{ value: "fr", label: "Francais" },
	{ value: "es", label: "Espanol" }
];

type LanguageContextValue = {
	language: Language;
	setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLanguage(value: string | null): value is Language {
	return value === "en" || value === "fr" || value === "es";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
	const [language, setLanguageState] = useState<Language>("en");

	useEffect(() => {
		const saved = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
		if (isLanguage(saved)) {
			setLanguageState(saved);
		}
	}, []);

	const setLanguage = (nextLanguage: Language) => {
		setLanguageState(nextLanguage);
		if (typeof window !== "undefined") {
			window.localStorage.setItem(STORAGE_KEY, nextLanguage);
		}
	};

	useEffect(() => {
		document.documentElement.lang = language;
	}, [language]);

	const value = useMemo(() => ({ language, setLanguage }), [language]);

	return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
	const context = useContext(LanguageContext);
	if (!context) {
		throw new Error("useLanguage must be used inside LanguageProvider");
	}

	return context;
}

export function pickByLanguage<TDictionary extends Record<Language, unknown>>(
	dictionary: TDictionary,
	language: Language
): TDictionary[Language] {
	return dictionary[language] ?? dictionary.en;
}
