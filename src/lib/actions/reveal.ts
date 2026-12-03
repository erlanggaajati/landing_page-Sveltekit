import type { Action } from 'svelte/action';

export interface RevealOptions {
	direction?: 'up' | 'left' | 'right';
	delay?: number;
	duration?: number;
}

/**
 * Fungsi `reveal` (dipakai dengan `use:reveal` di HTML) untuk membuat elemen
 * muncul dengan animasi halus saat terlihat di layar ketika halaman di-scroll.
 */
export const reveal: Action<HTMLElement, RevealOptions | undefined> = (
	node,
	options = {}
) => {
	const { direction = 'up', delay = 0, duration = 800 } = options;

	// Pastikan kode ini hanya berjalan di browser (bukan di server).
	if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
		return;
	}

	// Kalau user mematikan animasi di pengaturan perangkatnya, langsung tampilkan tanpa animasi.
	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (prefersReducedMotion) {
		return;
	}

	// Awalnya elemen disembunyikan dulu sambil mengatur lama dan jeda animasinya.
	const directionClass = `reveal-${direction}`;
	node.classList.add('reveal-hidden', directionClass);
	node.style.transitionDuration = `${duration}ms`;
	node.style.transitionDelay = `${delay}ms`;

	// Memantau apakah elemen sudah masuk ke layar; kalau sudah, tampilkan sekali saja.
	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					node.classList.remove('reveal-hidden', directionClass);
					node.classList.add('reveal-visible');
					observer.unobserve(node);
				}
			}
		},
		{
			threshold: 0.1,
			rootMargin: '0px 0px -40px 0px'
		}
	);

	observer.observe(node);

	// Dipanggil otomatis saat elemen dihapus dari halaman agar pemantauan dihentikan.
	return {
		destroy() {
			observer.disconnect();
		}
	};
};
