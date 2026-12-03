<script lang="ts">
	// 'reveal' dipakai untuk animasi muncul saat halaman digulir (scroll).
	// 'heroStats' berisi data angka statistik agar tidak perlu ditulis berulang di HTML.
	import { reveal } from '../actions/reveal';
	import { heroStats } from '../data/portfolio';
</script>

<section id="top" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
	<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
		<!-- Hero Text Content -->
		<div class="lg:col-span-7 space-y-6" use:reveal={{ direction: 'right', duration: 900 }}>
			<!-- Badge -->
			<div
				class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-50 dark:bg-indigo-950/40 text-xs sm:text-sm text-indigo-700 dark:text-indigo-300 backdrop-blur-md shadow-sm"
			>
				<span>🚀</span>
				<span class="font-medium tracking-wide">
					Frontend Developer &amp; SMK Student at SMKN 1 Bawang
				</span>
			</div>

			<!-- Headline -->
			<h1
				class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
			>
				Hi, I'm
				<span
					class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 dark:from-indigo-400 dark:via-violet-300 dark:to-cyan-400"
				>
					Erlangga Irfan Jati
				</span>
				<span
					class="block mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-600 dark:text-slate-300"
				>
					— Building Clean &amp; Interactive Web Experiences.
				</span>
			</h1>

			<!-- Sub-headline -->
			<p class="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
				Siswa SMK yang passionate dalam mengubah desain kreatif menjadi antarmuka web yang responsif,
				cepat, dan interaktif menggunakan teknologi modern.
			</p>

			<!-- CTA Buttons -->
			<div class="flex flex-wrap items-center gap-4 pt-3">
				<a
					href="#projects"
					class="px-7 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white shadow-lg shadow-indigo-500/30 hover:shadow-cyan-500/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-2"
				>
					<i class="fa-solid fa-layer-group text-sm"></i>
					Explore My Work
				</a>

				<a
					href="#contact"
					class="px-7 py-3.5 rounded-xl font-semibold text-sm border border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500 bg-white/80 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-800 dark:text-slate-200 transition-all duration-300 backdrop-blur-md flex items-center gap-2"
				>
					<i class="fa-regular fa-paper-plane text-sm"></i>
					Get in Touch
				</a>
			</div>

			<!-- Quick Stats / Credentials -->
			<div class="grid grid-cols-3 gap-4 pt-8 border-t border-slate-200 dark:border-slate-800/70 max-w-lg">
				{#each heroStats as stat (stat.label)}
					<div>
						<p class="text-2xl font-bold font-mono {stat.valueClass}">{stat.value}</p>
						<p class="text-xs text-slate-600 dark:text-slate-400">{stat.label}</p>
					</div>
				{/each}
			</div>
		</div>

		<!-- Hero Visual (Interactive Glassmorphism Code Studio) -->
		<div
			class="lg:col-span-5 relative"
			use:reveal={{ direction: 'left', duration: 1000, delay: 200 }}
		>
			<div class="relative mx-auto max-w-md lg:max-w-none">
				<!-- Glow backlight behind mockup -->
				<div
					class="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-3xl blur-2xl opacity-30 animate-pulse-slow"
				></div>

				<!-- Glassmorphism Card Frame -->
				<div
					class="relative rounded-2xl bg-slate-900/80 border border-slate-700/70 backdrop-blur-xl shadow-2xl overflow-hidden p-1"
				>
					<!-- Window Top Bar -->
					<div
						class="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800/90 rounded-t-xl"
					>
						<div class="flex items-center gap-2">
							<div class="w-3 h-3 rounded-full bg-rose-500/80"></div>
							<div class="w-3 h-3 rounded-full bg-amber-500/80"></div>
							<div class="w-3 h-3 rounded-full bg-emerald-500/80"></div>
						</div>
						<div class="text-[11px] font-mono text-slate-400 flex items-center gap-1">
							<i class="fa-solid fa-code text-cyan-400 text-xs"></i>
							Portfolio.svelte
						</div>
						<div class="text-slate-500 text-xs">
							<i class="fa-solid fa-shield-halved"></i>
						</div>
					</div>

					<!-- Code Editor Body -->
					<div
						class="p-5 font-mono text-xs sm:text-[13px] leading-relaxed bg-slate-950/90 space-y-2 text-slate-300"
					>
						<div class="text-slate-500">// Student Developer Profile</div>
						<div>
							<span class="text-violet-400">const</span>
							<span class="text-cyan-400"> developer</span> = &#123;
						</div>
						<div class="pl-4">
							<span class="text-slate-400">name:</span>
							<span class="text-amber-300"> "Erlangga Irfan Jati"</span>,
						</div>
						<div class="pl-4">
							<span class="text-slate-400">school:</span>
							<span class="text-amber-300"> "SMKN 1 Bawang"</span>,
						</div>
						<div class="pl-4">
							<span class="text-slate-400">role:</span>
							<span class="text-emerald-400"> "Frontend Developer"</span>,
						</div>
						<div class="pl-4">
							<span class="text-slate-400">skills:</span> [
							<span class="text-cyan-300">"HTML5"</span>,
							<span class="text-cyan-300"> "Tailwind"</span>,
							<span class="text-cyan-300"> "JavaScript"</span>
							],
						</div>
						<div class="pl-4">
							<span class="text-slate-400">passion:</span>
							<span class="text-amber-300"> "Pixel-perfect UI &amp; High Performance"</span>,
						</div>
						<div class="pl-4">
							<span class="text-slate-400">readyToCollab:</span>
							<span class="text-violet-400"> true</span>
						</div>
						<div>&#125;;</div>
						<div class="pt-2 text-indigo-400 flex items-center gap-2">
							<span class="text-emerald-400">➜</span>
							<span>
								<span class="text-slate-400">developer.</span><span class="text-yellow-300"
									>buildExperiences</span
								>();
							</span>
							<span class="w-2 h-4 bg-cyan-400 inline-block animate-pulse"></span>
						</div>
					</div>

					<!-- Interactive Floating Card attached to editor -->
					<div
						class="p-4 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between"
					>
						<div class="flex items-center gap-3">
							<div
								class="w-10 h-10 rounded-lg bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400"
							>
								<i class="fa-solid fa-graduation-cap text-lg"></i>
							</div>
							<div>
								<h2 class="text-xs font-semibold text-white">SMKN 1 Bawang Vocational</h2>
								<p class="text-[11px] text-slate-400">Pucang / Bawang, Banjarnegara</p>
							</div>
						</div>
						<span
							class="text-[11px] px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium"
						>
							Active Student
						</span>
					</div>
				</div>

				<!-- Floating Badge Widget Left -->
				<div
					class="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 p-3.5 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 backdrop-blur-xl shadow-xl animate-float"
				>
					<div class="w-8 h-8 rounded-lg bg-cyan-500/15 dark:bg-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
						<i class="fa-solid fa-bolt"></i>
					</div>
					<div class="text-left">
						<p class="text-[11px] text-slate-500 dark:text-slate-400">Fast Performance</p>
						<p class="text-xs font-bold text-slate-900 dark:text-white">Lighthouse 98+</p>
					</div>
				</div>

				<!-- Floating Badge Widget Right -->
				<div
					class="absolute -top-6 -right-6 hidden sm:flex items-center gap-2.5 p-3 rounded-xl bg-white/95 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 backdrop-blur-xl shadow-xl"
				>
					<i class="fa-brands fa-react text-cyan-600 dark:text-cyan-400 text-lg animate-spin-slow"></i>
					<span class="text-xs font-semibold text-slate-800 dark:text-slate-200">Modern Frontend</span>
				</div>
			</div>
		</div>
	</div>
</section>
