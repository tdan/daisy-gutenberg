/**
 * Gutenberg Editor Canvas DaisyUI Theme Synchronization
 * Ensures data-theme is consistently applied to both iframed and non-iframed canvases.
 */
(function () {
	// Retrieve active theme passed from PHP via wp_localize_script
	const config = window.daisyGutenbergEditorConfig || { activeTheme: "light" };
	const theme = config.activeTheme;

	function syncTheme() {
		// 1. Classic non-iframed editor canvas wrapper
		const wrapper = document.querySelector(".editor-styles-wrapper");
		if (wrapper && wrapper.getAttribute("data-theme") !== theme) {
			wrapper.setAttribute("data-theme", theme);
		}

		// 2. Modern iframed editor canvas (WordPress 6.3+)
		const iframe = document.querySelector('iframe[name="editor-canvas"]');
		if (iframe && iframe.contentDocument) {
			const doc = iframe.contentDocument;

			// Apply to iframe <html> root
			if (doc.documentElement && doc.documentElement.getAttribute("data-theme") !== theme) {
				doc.documentElement.setAttribute("data-theme", theme);
			}

			// Apply to iframe <body> (.editor-styles-wrapper)
			if (doc.body && doc.body.getAttribute("data-theme") !== theme) {
				doc.body.setAttribute("data-theme", theme);
			}

			// Attach an internal observer if not already watching
			if (doc.documentElement && !doc.__daisy_observer_attached) {
				doc.__daisy_observer_attached = true;
				const iframeObserver = new MutationObserver(syncTheme);
				iframeObserver.observe(doc.documentElement, {
					attributes: true,
					attributeFilter: ["data-theme"],
				});
			}
		}
	}

	// Hook into iframe load events as Gutenberg mounts or switches templates
	function watchIframe() {
		const iframe = document.querySelector('iframe[name="editor-canvas"]');
		if (iframe && !iframe.__daisy_listener_attached) {
			iframe.__daisy_listener_attached = true;
			iframe.addEventListener("load", syncTheme);
		}
		syncTheme();
	}

	// Initialize as soon as DOM is ready
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", watchIframe);
	} else {
		watchIframe();
	}

	// Observe parent DOM for when Gutenberg creates or recreates the iframe
	const parentObserver = new MutationObserver(watchIframe);
	parentObserver.observe(document.body, { childList: true, subtree: true });

	// Initial 3-second polling safety net for slow editor canvas bootstrapping
	let pollCount = 0;
	const pollInterval = setInterval(function () {
		syncTheme();
		pollCount++;
		if (pollCount > 10) clearInterval(pollInterval);
	}, 300);
})();
