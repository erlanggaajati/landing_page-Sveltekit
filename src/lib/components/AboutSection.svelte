<script lang="ts">
	// 'reveal' = animasi muncul saat bagian ini terlihat di layar.
	// 'personalValues' = daftar 3 kartu keunggulan yang ditampilkan berulang pakai {#each}.
	import { reveal } from '../actions/reveal';
	import { personalValues } from '../data/portfolio';
</script>

<section id="about" class="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-16" use:reveal={{ direction: 'up' }}>
			<div
				class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-700 dark:text-violet-300 text-xs font-semibold uppercase tracking-wider mb-3"
			>
				<i class="fa-regular fa-user"></i>
				About Me
			</div>
			<h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
				Mengenal Lebih Dekat Perjalanan Saya
			</h2>
			<p class="text-slate-600 dark:text-slate-400 mt-3 text-sm sm:text-base">
				Kombinasi semangat belajar di bangku kejuruan dan eksplorasi teknologi web modern.
			</p>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
			<!-- Story Card -->
			<div
				class="lg:col-span-7 p-8 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-sm dark:shadow-none backdrop-blur-md relative overflow-hidden"
				use:reveal={{ direction: 'up', delay: 100 }}
			>
				<div
					class="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"
				></div>

				<h3 class="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
					<span class="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
					Dedikasi &amp; Passion di Dunia Web Development
				</h3>

				<div class="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
					<p>
						Halo! Saya <strong class="text-slate-900 dark:text-white font-semibold">Erlangga Irfan Jati</strong>,
						seorang pelajar bersemangat di
						<strong class="text-cyan-600 dark:text-cyan-300 font-semibold">SMKN 1 Bawang</strong>
						yang memfokuskan diri pada bidang keahlian
						<strong class="text-indigo-600 dark:text-indigo-300">Frontend Development</strong>.
					</p>
					<p>
						Perjalanan saya dimulai dari rasa penasaran bagaimana antarmuka digital dapat
						mempengaruhi pengalaman pengguna. Di sekolah, saya belajar dasar-dasar algoritma,
						logika pemrograman, dan rekayasa perangkat lunak. Di luar jam pelajaran, saya
						mendedikasikan waktu untuk terus mengasah kemampuan membuat antarmuka web modern
						menggunakan HTML5 semantik, CSS modern dengan Tailwind CSS, dan JavaScript interaktif.
					</p>
					<p>
						Saya memiliki komitmen tinggi untuk terus beradaptasi dengan ekosistem web yang
						berkembang pesat. Bagi saya, menulis kode bersih bukan sekadar tugas, melainkan seni
						menciptakan interaksi digital yang mudah, estetis, dan bermanfaat bagi orang banyak.
					</p>
				</div>

				<!-- Highlights -->
				<div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-200 dark:border-slate-800">
					<div class="flex items-center gap-3">
						<div
							class="w-9 h-9 rounded-lg bg-indigo-500/15 flex items-center justify-center text-indigo-600 dark:text-indigo-400"
						>
							<i class="fa-solid fa-graduation-cap"></i>
						</div>
						<div>
							<h4 class="text-xs font-semibold text-slate-900 dark:text-white">SMKN 1 Bawang</h4>
							<p class="text-[11px] text-slate-500 dark:text-slate-400">Siswa Aktif Rekayasa Perangkat Lunak</p>
						</div>
					</div>
					<div class="flex items-center gap-3">
						<div
							class="w-9 h-9 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-600 dark:text-cyan-400"
						>
							<i class="fa-solid fa-bullseye"></i>
						</div>
						<div>
							<h4 class="text-xs font-semibold text-slate-900 dark:text-white">Target Karir</h4>
							<p class="text-[11px] text-slate-500 dark:text-slate-400">Professional Frontend Engineer</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Feature Cards / Personal Values -->
			<div
				class="lg:col-span-5 flex flex-col justify-between gap-4"
				use:reveal={{ direction: 'up', delay: 200 }}
			>
				{#each personalValues as card (card.title)}
					<div
						class="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 {card.cardHoverBorderClass} shadow-sm dark:shadow-none backdrop-blur-md transition-all duration-300 group"
					>
						<div
							class="w-12 h-12 rounded-xl {card.iconWrapClass} flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform"
						>
							<i class={card.iconClass}></i>
						</div>
						<h4 class="text-base font-bold text-slate-900 dark:text-white mb-1 {card.titleHoverClass} transition-colors">
							{card.title}
						</h4>
						<p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
							{card.description}
						</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
