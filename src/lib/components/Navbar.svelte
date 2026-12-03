<script lang="ts">
	import { navItems } from '../data/portfolio';
	import { theme } from '../state/theme.svelte';

	// $state dipakai untuk menyimpan data yang bisa berubah.
	// Di sini kita simpan status menu HP: false = tertutup, true = terbuka.
	// Kalau nilainya berubah, tampilan menu di layar otomatis ikut berubah.
	let mobileMenuOpen = $state(false);

	// Fungsi saat tombol menu diklik: kalau tertutup jadi terbuka, kalau terbuka jadi tertutup.
	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	// Fungsi untuk langsung menutup menu setelah salah satu link menu diklik.
	function closeMobileMenu() {
		mobileMenuOpen = false;
	}
</script>

<header
	class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md bg-white/80 dark:bg-slate-950/70 border-b border-slate-200/80 dark:border-slate-800/80"
>
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="flex items-center justify-between h-20">
			<!-- Logo -->
			<a href="#top" class="flex items-center gap-3 group">
				<div
					class="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/20 transition-transform group-hover:scale-105 duration-300"
				>
					<div
						class="w-full h-full bg-white dark:bg-slate-950 rounded-[10px] flex items-center justify-center transition-colors"
					>
						<span
							class="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-indigo-500 dark:from-cyan-400 dark:to-indigo-400 text-lg tracking-wider font-mono"
						>
							EI
						</span>
					</div>
				</div>
				<div class="flex flex-col">
					<span
						class="font-bold text-base tracking-tight text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors"
					>
						Erlangga
					</span>
					<span class="text-[11px] font-mono text-slate-500 dark:text-slate-400 -mt-1">
						SMKN 1 Bawang
					</span>
				</div>
			</a>

			<!-- Desktop Navigation Links -->
			<nav
				aria-label="Navigasi utama"
				class="hidden md:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/60 p-1.5 rounded-full border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-md"
			>
				{#each navItems as item (item.href)}
					<a
						href={item.href}
						class="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800/70 rounded-full transition-all duration-200"
					>
						{item.label}
					</a>
				{/each}
			</nav>

			<!-- Theme Toggle & CTA Action Button (Desktop) -->
			<div class="hidden md:flex items-center gap-3">
				<!-- Tombol Dark/Light Mode: memanggil theme.toggle() dan membaca theme.isDark -->
				<button
					type="button"
					onclick={() => theme.toggle()}
					aria-label={theme.isDark ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'}
					title={theme.isDark ? 'Ganti ke Light Mode' : 'Ganti ke Dark Mode'}
					class="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 hover:border-indigo-400 dark:hover:border-indigo-500 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all cursor-pointer"
				>
					<i class="fa-solid {theme.isDark ? 'fa-sun text-amber-400' : 'fa-moon text-indigo-600'} text-base"></i>
				</button>

				<a
					href="#contact"
					class="relative group px-5 py-2.5 rounded-xl font-semibold text-sm overflow-hidden inline-flex items-center justify-center"
				>
					<span
						class="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 group-hover:opacity-90 transition-opacity"
					></span>
					<span
						class="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-300"
					></span>
					<span class="relative z-10 text-white flex items-center gap-2">
						<span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
						Hire Me
						<i
							class="fa-solid fa-arrow-right text-xs transition-transform group-hover:translate-x-1"
						></i>
					</span>
				</a>
			</div>

			<!-- Mobile Controls: Theme Toggle + Hamburger -->
			<div class="flex md:hidden items-center gap-2">
				<button
					type="button"
					onclick={() => theme.toggle()}
					aria-label={theme.isDark ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'}
					class="text-slate-700 dark:text-slate-200 p-2 w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
				>
					<i class="fa-solid {theme.isDark ? 'fa-sun text-amber-400' : 'fa-moon text-indigo-600'} text-base"></i>
				</button>

				<button
					type="button"
					onclick={toggleMobileMenu}
					aria-label="Toggle Menu"
					aria-expanded={mobileMenuOpen}
					aria-controls="mobile-menu"
					class="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
				>
					<i class="fa-solid {mobileMenuOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-xl"></i>
				</button>
			</div>
		</div>

		<!-- Mobile Dropdown Nav -->
		{#if mobileMenuOpen}
			<div
				id="mobile-menu"
				class="md:hidden py-4 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl px-2 space-y-2"
			>
				{#each navItems as item (item.href)}
					<a
						href={item.href}
						onclick={closeMobileMenu}
						class="block px-4 py-2.5 rounded-lg text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white transition-colors"
					>
						{item.label}
					</a>
				{/each}
				<div class="pt-2">
					<a
						href="#contact"
						onclick={closeMobileMenu}
						class="w-full text-center block py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 font-semibold text-sm text-white shadow-lg shadow-indigo-500/25"
					>
						Hire Me
					</a>
				</div>
			</div>
		{/if}
	</div>
</header>
