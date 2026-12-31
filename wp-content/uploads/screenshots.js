/* Kippt jeden Screenshot (Bild-Widget im Seiteninhalt) automatisch, auch künftig ergänzte. Aussehen: post-849.css */
document.querySelectorAll('[data-elementor-type="wp-page"] .elementor-widget-image img').forEach(function (img) {
	function tilt() {
		if (img.naturalWidth < 360) return; // kleine Ausschnitte bleiben gerade
		// offsetLeft statt getBoundingClientRect: unabhängig von laufenden Einblend-Animationen
		var center = img.offsetWidth / 2;
		for (var el = img; el; el = el.offsetParent) center += el.offsetLeft;
		var right = center > document.documentElement.clientWidth * 0.55;
		img.classList.toggle('screenshot-right', right);
		img.classList.toggle('screenshot-left', !right);
	}
	img.addEventListener('load', tilt);
	// meldet sich, sobald das Bild im Layout steht, und bei jeder Größenänderung
	new ResizeObserver(tilt).observe(img);
});
