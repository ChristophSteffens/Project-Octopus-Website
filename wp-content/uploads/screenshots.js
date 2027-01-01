/* Kippt jeden Screenshot (Bild-Widget im Seiteninhalt) automatisch, auch künftig ergänzte. Aussehen: post-849.css */
document.querySelectorAll('[data-elementor-type="wp-page"] .elementor-widget-image img').forEach(function (img) {
	var box = img.parentElement;
	function tilt() {
		if (img.naturalWidth < 360) return; // kleine Ausschnitte bleiben gerade
		box.classList.add('screenshot');
		// Lage des Bildes, damit Glasebene und Lichtreflex genau dazu passen
		box.style.setProperty('--x', img.offsetLeft + 'px');
		box.style.setProperty('--y', img.offsetTop + 'px');
		box.style.setProperty('--w', img.offsetWidth + 'px');
		box.style.setProperty('--h', img.offsetHeight + 'px');
		// offsetLeft statt getBoundingClientRect: unabhängig von laufenden Einblend-Animationen
		var center = img.offsetWidth / 2;
		for (var el = img; el; el = el.offsetParent) center += el.offsetLeft;
		box.classList.toggle('screenshot-right', center > document.documentElement.clientWidth * 0.55);
	}
	img.addEventListener('load', tilt);
	// meldet sich, sobald das Bild im Layout steht, und bei jeder Größenänderung
	var observer = new ResizeObserver(tilt);
	observer.observe(img);
	observer.observe(box);
});

/* Kopfbereich wird beim Scrollen zur schmalen Leiste. Aussehen: post-849.css */
(function () {
	var header = document.querySelector('.elementor-location-header');
	function update() {
		header.classList.toggle('header-compact', window.scrollY > 34);
	}
	window.addEventListener('scroll', update, { passive: true });
	update();
})();
