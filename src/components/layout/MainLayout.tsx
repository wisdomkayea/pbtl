import type { ReactNode } from "react";
import ScrollRevealManager from "../common/ScrollRevealManager";
import Footer from "./Footer";
import Header from "./Header";
import { LanguageProvider } from "../../lib/language";

type MainLayoutProps = {
	children: ReactNode;
};

function MainLayout({ children }: MainLayoutProps) {
	return (
		<LanguageProvider>
			<div className="site-shell">
				<ScrollRevealManager />
				<Header />
				<main className="site-main">
					{children}
				</main>
				<Footer />
			</div>
		</LanguageProvider>
	);
}

export default MainLayout;
