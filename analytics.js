function escapeAttribute(value) {
	return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function analyticsMarkup() {
	const { ANALYTICS_SCRIPT_URL, UMAMI_WEBSITE_ID, UMAMI_DOMAINS, GA_MEASUREMENT_ID } = process.env;
	const tags = [];

	if (ANALYTICS_SCRIPT_URL) {
		try {
			const url = new URL(ANALYTICS_SCRIPT_URL);
			if (url.protocol === "https:") {
				const settings = UMAMI_WEBSITE_ID ? ` data-website-id="${escapeAttribute(UMAMI_WEBSITE_ID)}" data-exclude-search="true" data-exclude-hash="true"` : "";
				const domains = UMAMI_WEBSITE_ID && UMAMI_DOMAINS ? ` data-domains="${escapeAttribute(UMAMI_DOMAINS)}"` : "";
				tags.push(`<script defer src="${escapeAttribute(url.href)}"${settings}${domains}></script>`);
			}
		} catch {
			// A malformed optional tracker URL leaves the application available.
		}
	}

	if (GA_MEASUREMENT_ID && /^G-[A-Z0-9]+$/.test(GA_MEASUREMENT_ID)) {
		tags.push(
			`<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}"></script>`,
			`<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${GA_MEASUREMENT_ID}",{page_location:location.origin+location.pathname});</script>`
		);
	}

	return tags.join("\n");
}
