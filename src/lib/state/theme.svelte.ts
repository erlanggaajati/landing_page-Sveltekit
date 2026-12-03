// File berakhiran `.svelte.ts` boleh memakai rune `$state` di luar komponen `.svelte`.
// Tujuannya agar status Dark/Light Mode ini bisa dipakai bareng oleh banyak komponen.

class ThemeState {
	// $state menyimpan status tema saat ini: true = Dark Mode, false = Light Mode.
	isDark = $state(false);

	// Dijalankan sekali saat web dibuka di browser untuk membaca pilihan terakhir dari localStorage.
	init() {
		if (typeof window === 'undefined') return;
		const saved = localStorage.getItem('theme');
		this.isDark = saved ? saved !== 'light' : false;
		this.apply();
	}

	// Fungsi saat tombol Dark/Light diklik: membalikkan tema lalu menyimpannya ke localStorage.
	toggle() {
		this.isDark = !this.isDark;
		this.apply();
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
		}
	}

	// Menambah atau menghapus class "dark" pada tag <html> agar class Tailwind `dark:...` bekerja.
	private apply() {
		if (typeof document === 'undefined') return;
		document.documentElement.classList.toggle('dark', this.isDark);
	}
}

export const theme = new ThemeState();
