<script lang="ts">
	import { reveal } from '../actions/reveal';
	import { projects } from '../data/portfolio';

	// Pilihan tombol filter kategori yang tersedia.
	const categories = ['All Projects', 'Web Portal', 'Landing Page', 'Web App'] as const;

	// $state menyimpan tombol kategori mana yang sedang dipilih user (awal: 'All Projects').
	let selectedCategory = $state<(typeof categories)[number]>('All Projects');

	// $derived adalah data hasil hitungan otomatis dari $state.
	// Setiap kali 'selectedCategory' diganti, daftar 'filteredProjects' ikut tersaring otomatis.
	let filteredProjects = $derived(
		selectedCategory === 'All Projects'
			? projects
			: projects.filter((project) => project.category === selectedCategory)
	);

	// Fungsi yang dijalankan saat tombol filter diklik untuk mengganti kategori aktif.
	function selectCategory(category: (typeof categories)[number]) {
		selectedCategory = category;
	}
</script>

<section id="projects" class="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div
			class="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
			use:reveal={{ direction: 'up' }}
		>
			<div>
				<div
					class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3"
				>
					<i class="fa-solid fa-briefcase"></i>
					Portofolio Karya
				</div>
				<h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
					Featured Projects
				</h2>
				<p class="text-slate-600 dark:text-slate-400 mt-2 text-sm sm:text-base">
					Beberapa project aplikasi web dan latihan implementasi yang pernah saya selesaikan.
				</p>
			</div>

			<div class="flex flex-wrap items-center gap-2">
				<span class="text-xs font-medium text-slate-500 dark:text-slate-400">Filter Status:</span>
				{#each categories as category (category)}
					<button
						type="button"
						onclick={() => selectCategory(category)}
						class="px-3 py-1 text-xs rounded-full border transition-all cursor-pointer {selectedCategory ===
						category
							? 'bg-indigo-600/15 dark:bg-indigo-600/30 text-indigo-700 dark:text-indigo-300 border-indigo-500/40'
							: 'bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-slate-200'}"
					>
						{category}
					</button>
				{/each}
			</div>
		</div>

		<!-- Project Cards Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{#each filteredProjects as project, idx (project.id)}
				<article
					class="group rounded-2xl bg-white/85 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 {project.cardHoverClass} backdrop-blur-md overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col justify-between shadow-sm dark:shadow-none"
					use:reveal={{ direction: 'up', delay: (idx + 1) * 100 }}
				>
					<div>
						<!-- Mockup Image Container -->
						<div
							class="relative h-52 w-full overflow-hidden bg-gradient-to-br {project.mockupGradientClass}"
						>
							<div
								class="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-colors z-10"
							></div>

							<!-- Simulated Mockup Graphic -->
							<div
								class="w-full h-full p-6 flex flex-col justify-between relative transform group-hover:scale-105 transition-transform duration-500"
							>
								<div class="flex justify-between items-center text-xs font-mono {project.mockupAccentTextClass}">
									<span class="px-2 py-0.5 rounded border {project.mockupBadgeClass}">
										{project.mockupBadge}
									</span>
									<i class="{project.mockupIconClass} text-lg"></i>
								</div>

								{#if project.id === 'school-portal'}
									<div class="space-y-2">
										<div class="h-3 w-3/4 bg-indigo-400/40 rounded"></div>
										<div class="h-2 w-1/2 bg-slate-600/50 rounded"></div>
										<div class="flex gap-2 pt-2">
											<div
												class="h-10 w-24 bg-slate-800/80 border border-indigo-500/30 rounded-lg flex items-center justify-center text-[10px] text-indigo-200"
											>
												PPDB Online
											</div>
											<div
												class="h-10 w-24 bg-slate-800/80 border border-slate-700 rounded-lg flex items-center justify-center text-[10px] text-slate-300"
											>
												Jurusan RPL
											</div>
										</div>
									</div>
								{:else if project.id === 'saas-landing'}
									<div class="space-y-2">
										<div class="h-3 w-4/5 bg-cyan-400/40 rounded"></div>
										<div class="h-2 w-2/3 bg-slate-600/50 rounded"></div>
										<div class="flex gap-2 pt-2">
											<div
												class="h-10 flex-1 bg-slate-900/90 border border-cyan-500/30 rounded-lg p-2 flex items-center justify-between"
											>
												<span class="text-[9px] text-cyan-200">Analytics UI</span>
												<div class="h-4 w-12 bg-cyan-500/30 rounded"></div>
											</div>
										</div>
									</div>
								{:else}
									<div class="space-y-2">
										<div class="h-3 w-3/5 bg-violet-400/40 rounded"></div>
										<div class="grid grid-cols-3 gap-1.5 pt-2">
											<div
												class="h-12 bg-slate-900/80 border border-violet-500/20 rounded p-1 text-[9px] text-slate-300"
											>
												Task List
											</div>
											<div
												class="h-12 bg-slate-900/80 border border-violet-500/20 rounded p-1 text-[9px] text-slate-300"
											>
												Pomodoro
											</div>
											<div
												class="h-12 bg-slate-900/80 border border-violet-500/20 rounded p-1 text-[9px] text-slate-300"
											>
												Grade Calc
											</div>
										</div>
									</div>
								{/if}

								<div class="text-[11px] font-mono text-slate-400">{project.mockupFooter}</div>
							</div>
						</div>

						<!-- Card Content -->
						<div class="p-6">
							<div class="flex flex-wrap gap-2 mb-3">
								{#each project.tags as tag (tag.label)}
									<span class="px-2.5 py-1 text-[11px] font-mono rounded-md {tag.badgeClass}">
										{tag.label}
									</span>
								{/each}
							</div>
							<h3
								class="text-lg font-bold text-slate-900 dark:text-white {project.titleHoverClass} transition-colors"
							>
								{project.title}
							</h3>
							<p class="text-slate-600 dark:text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed">
								{project.description}
							</p>
						</div>
					</div>

					<!-- Footer Links -->
					<div
						class="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-200/80 dark:border-slate-800/80"
					>
						<a
							href={project.sourceUrl}
							class="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 transition-colors"
						>
							<i class="fa-brands fa-github text-sm"></i>
							Source Code
						</a>
						<a
							href={project.previewUrl}
							class="text-xs font-semibold {project.previewLinkClass} flex items-center gap-1.5 transition-colors"
						>
							Live Preview
							<i class="fa-solid fa-arrow-up-right-from-square text-[11px]"></i>
						</a>
					</div>
				</article>
			{/each}
		</div>

		<!-- GitHub Profile Banner Link -->
		<div class="mt-12 text-center" use:reveal={{ direction: 'up' }}>
			<a
				href="https://github.com"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-sm font-semibold transition-all shadow-sm dark:shadow-none"
			>
				<i class="fa-brands fa-github text-base"></i>
				Lihat Lebih Banyak Latihan di GitHub Saya
				<i class="fa-solid fa-arrow-right text-xs"></i>
			</a>
		</div>
	</div>
</section>
