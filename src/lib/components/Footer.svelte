<script lang="ts">
	import { theme } from '../state/theme.svelte';
</script>

<!--
  Komponen Footer ikut membaca shared state `theme` dari `theme.svelte.ts`
  untuk menampilkan mode yang sedang aktif di bagian bawah halaman.
-->
<footer class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
	<div
		class="pt-8 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-500"
	>
		<p>© 2026 Erlangga Irfan Jati. All rights reserved.</p>
		<div class="flex items-center gap-6">
			<span>
				Mode: <strong class="text-slate-700 dark:text-slate-300">{theme.isDark ? 'Dark' : 'Light'}</strong>
			</span>
			<span>Dibuat dengan Svelte &amp; Tailwind CSS</span>
			<a href="#top" class="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-1">
				Back to Top
				<i class="fa-solid fa-arrow-up text-[10px]"></i>
			</a>
		</div>
	</div>
</footer>
