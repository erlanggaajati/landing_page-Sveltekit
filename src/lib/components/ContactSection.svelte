<script lang="ts">
	import { onDestroy } from 'svelte';
	import { reveal } from '../actions/reveal';
	import { socialLinks } from '../data/portfolio';

	// $state di sini menyimpan isi ketikan user di setiap kotak input.
	// Karena di HTML memakai bind:value, kalau user mengetik maka variabel ini ikut terisi otomatis.
	let name = $state('');
	let email = $state('');
	let subject = $state('');
	let message = $state('');

	// Menandai apakah tombol kirim sudah ditekan (true = tampilkan pesan sukses).
	let isSubmitted = $state(false);
	let hideTimer: ReturnType<typeof setTimeout> | undefined;

	// Fungsi saat form dikirim:
	// 1. Mencegah halaman refresh otomatis.
	// 2. Menampilkan pesan sukses dan mengosongkan kembali kotak input.
	// 3. Menghilangkan pesan sukses setelah 5 detik.
	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		isSubmitted = true;
		name = '';
		email = '';
		subject = '';
		message = '';

		if (hideTimer) clearTimeout(hideTimer);
		hideTimer = setTimeout(() => {
			isSubmitted = false;
		}, 5000);
	}

	// Dijalankan otomatis saat user pindah halaman / komponen ditutup
	// supaya timer 5 detik tadi dibersihkan dan tidak berjalan terus di belakang layar.
	onDestroy(() => {
		if (hideTimer) clearTimeout(hideTimer);
	});
</script>

<section id="contact" class="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
			<!-- Contact Left Information -->
			<div class="lg:col-span-5 space-y-6" use:reveal={{ direction: 'right' }}>
				<div
					class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider"
				>
					<i class="fa-regular fa-paper-plane"></i>
					Get In Touch
				</div>

				<h2
					class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight"
				>
					Tertarik Berkolaborasi atau Ingin Menyapa?
				</h2>

				<p class="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
					Saya selalu terbuka untuk diskusi mengenai project web, tawaran magang (PKL), kolaborasi
					belajar, maupun saran untuk meningkatkan kualitas kode saya.
				</p>

				<div class="space-y-4 pt-4">
					<!-- Location -->
					<div
						class="flex items-center gap-4 p-4 rounded-xl bg-white/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none"
					>
						<div
							class="w-10 h-10 rounded-lg bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-lg"
						>
							<i class="fa-solid fa-location-dot"></i>
						</div>
						<div>
							<p class="text-xs text-slate-500 dark:text-slate-400">Lokasi / Sekolah</p>
							<p class="text-sm font-semibold text-slate-900 dark:text-white">
								SMKN 1 Bawang, Banjarnegara, Jawa Tengah
							</p>
						</div>
					</div>

					<!-- Email -->
					<div
						class="flex items-center gap-4 p-4 rounded-xl bg-white/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none"
					>
						<div
							class="w-10 h-10 rounded-lg bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 flex items-center justify-center text-lg"
						>
							<i class="fa-regular fa-envelope"></i>
						</div>
						<div>
							<p class="text-xs text-slate-500 dark:text-slate-400">Email Pribadi</p>
							<p class="text-sm font-semibold text-slate-900 dark:text-white font-mono">
								erlanggaajati@gmail.com
							</p>
						</div>
					</div>

					<!-- Availability -->
					<div
						class="flex items-center gap-4 p-4 rounded-xl bg-white/80 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none"
					>
						<div
							class="w-10 h-10 rounded-lg bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-lg"
						>
							<i class="fa-solid fa-circle-check"></i>
						</div>
						<div>
							<p class="text-xs text-slate-500 dark:text-slate-400">Status Ketersediaan</p>
							<p class="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
								Terbuka untuk Magang &amp; Freelance Frontend
							</p>
						</div>
					</div>
				</div>

				<!-- Social Links -->
				<div class="pt-2">
					<p class="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold mb-3">
						Ikuti &amp; Terhubung:
					</p>
					<div class="flex items-center gap-3">
						{#each socialLinks as social (social.label)}
							<a
								href={social.href}
								target={social.external ? '_blank' : undefined}
								rel={social.external ? 'noopener noreferrer' : undefined}
								aria-label={social.label}
								class="w-11 h-11 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 {social.hoverBorderClass} text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-all duration-300 group shadow-sm dark:shadow-none"
							>
								<i class="{social.iconClass} text-lg group-hover:scale-110 transition-transform"></i>
							</a>
						{/each}
					</div>
				</div>
			</div>

			<!-- Contact Form (Glassmorphism Container) -->
			<div class="lg:col-span-7" use:reveal={{ direction: 'left', delay: 200 }}>
				<div
					class="p-8 sm:p-10 rounded-2xl bg-white/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 backdrop-blur-xl shadow-xl dark:shadow-2xl relative"
				>
					<div
						class="absolute -top-10 -right-10 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"
					></div>

					<h3 class="text-xl font-bold text-slate-900 dark:text-white mb-2">Kirim Pesan Langsung</h3>
					<p class="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mb-6">
						Silakan isi formulir di bawah ini, saya akan membalas secepat mungkin.
					</p>

					<form onsubmit={handleSubmit} class="space-y-4">
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
							<div>
								<label for="name" class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
									Nama Lengkap
								</label>
								<input
									type="text"
									id="name"
									bind:value={name}
									required
									placeholder="Contoh: Budi Santoso"
									class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-200 text-sm placeholder-slate-400 dark:placeholder-slate-600 outline-none transition-all"
								/>
							</div>
							<div>
								<label for="email" class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
									Alamat Email
								</label>
								<input
									type="email"
									id="email"
									bind:value={email}
									required
									placeholder="budi@example.com"
									class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-200 text-sm placeholder-slate-400 dark:placeholder-slate-600 outline-none transition-all"
								/>
							</div>
						</div>

						<div>
							<label for="subject" class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
								Subjek
							</label>
							<input
								type="text"
								id="subject"
								bind:value={subject}
								required
								placeholder="Diskusi Project / Peluang Magang"
								class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-200 text-sm placeholder-slate-400 dark:placeholder-slate-600 outline-none transition-all"
							/>
						</div>

						<div>
							<label for="message" class="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
								Pesan Anda
							</label>
							<textarea
								id="message"
								rows="4"
								bind:value={message}
								required
								placeholder="Tuliskan pesan, tawaran, atau pertanyaan Anda di sini..."
								class="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-200 text-sm placeholder-slate-400 dark:placeholder-slate-600 outline-none transition-all resize-none"
							></textarea>
						</div>

						<button
							type="submit"
							class="w-full py-3.5 px-6 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-lg shadow-indigo-500/25 transition-all duration-300 transform active:scale-[0.99] flex items-center justify-center gap-2 group cursor-pointer"
						>
							<span>Kirimkan Pesan Sekarang</span>
							<i
								class="fa-solid fa-paper-plane text-xs transition-transform group-hover:translate-x-1"
							></i>
						</button>

						{#if isSubmitted}
							<div
								role="status"
								class="p-3 rounded-lg bg-emerald-500/15 dark:bg-emerald-500/20 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs text-center"
							>
								✨ Terima kasih! Pesan Anda telah terkirim (simulasi form).
							</div>
						{/if}
					</form>
				</div>
			</div>
		</div>
	</div>
</section>
