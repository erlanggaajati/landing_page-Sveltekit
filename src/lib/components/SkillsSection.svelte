<script lang="ts">
	// 'reveal' = animasi muncul saat di-scroll.
	// 'skills' = daftar keahlian (HTML5, CSS3, dll) yang ditampilkan otomatis pakai {#each}.
	import { reveal } from '../actions/reveal';
	import { skills } from '../data/portfolio';
</script>

<section id="skills" class="py-20 border-t border-slate-200/80 dark:border-slate-800/80 relative">
	<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
		<div class="text-center max-w-3xl mx-auto mb-16" use:reveal={{ direction: 'up' }}>
			<div
				class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-3"
			>
				<i class="fa-solid fa-layer-group"></i>
				Tech Stack &amp; Skills
			</div>
			<h2 class="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
				Keahlian &amp; Instrumen Pengembangan
			</h2>
			<p class="text-slate-600 dark:text-slate-400 mt-3 text-sm sm:text-base">
				Alat dan teknologi yang saya gunakan sehari-hari untuk mewujudkan ide menjadi kode nyata.
			</p>
		</div>

		<!-- Skills Grid -->
		<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
			{#each skills as skill, idx (skill.name)}
				<div
					class="group p-6 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 {skill.cardHoverClass} hover:bg-white dark:hover:bg-slate-900/90 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col items-center text-center"
					use:reveal={{ direction: 'up', delay: (idx + 1) * 50 }}
				>
					<div
						class="w-14 h-14 rounded-2xl {skill.iconWrapClass} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform"
					>
						<i class={skill.iconClass}></i>
					</div>
					<h3 class="text-base font-bold text-slate-900 dark:text-white mb-1">{skill.name}</h3>
					<p class="text-xs text-slate-500 dark:text-slate-400">{skill.subtitle}</p>
					<div class="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full mt-4 overflow-hidden">
						<div
							class="{skill.barClass} h-full rounded-full transition-all duration-500"
							style="width: {skill.level}%"
						></div>
					</div>
				</div>
			{/each}
		</div>

		<!-- Additional Complementary Tools Banner -->
		<div
			class="mt-10 p-6 rounded-2xl bg-gradient-to-r from-white/90 via-slate-50/80 to-white/90 dark:from-slate-900/80 dark:via-slate-900/40 dark:to-slate-900/80 border border-slate-200 dark:border-slate-800/90 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-none"
			use:reveal={{ direction: 'up' }}
		>
			<div class="flex items-center gap-3">
				<div
					class="w-10 h-10 rounded-xl bg-indigo-500/15 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center"
				>
					<i class="fa-solid fa-toolbox"></i>
				</div>
				<div>
					<h4 class="text-sm font-semibold text-slate-900 dark:text-white">
						Other Familiar Tools &amp; Workflows
					</h4>
					<p class="text-xs text-slate-600 dark:text-slate-400">
						VS Code, Figma Design Inspection, NPM, Chrome DevTools, REST API Integration
					</p>
				</div>
			</div>
			<div class="flex items-center gap-2">
				<span
					class="px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-mono text-cyan-700 dark:text-cyan-300"
				>
					#StudentDeveloper
				</span>
				<span
					class="px-3 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-mono text-indigo-700 dark:text-indigo-300"
				>
					#SMKBisaHebat
				</span>
			</div>
		</div>
	</div>
</section>
