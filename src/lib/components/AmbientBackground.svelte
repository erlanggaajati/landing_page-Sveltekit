<!--
  Komponen tampilan biasa:
  Hanya menampilkan efek cahaya di latar belakang, tidak punya data yang berubah-ubah (state).
-->
<!-- Ambient Glow Blobs Background -->
<div class="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
	<div
		class="absolute -top-40 -left-40 w-96 h-96 bg-indigo-400/20 dark:bg-indigo-600/20 rounded-full blur-[128px] animate-blob"
	></div>
	<div
		class="absolute top-1/3 -right-40 w-96 h-96 bg-cyan-400/20 dark:bg-cyan-500/15 rounded-full blur-[140px] animate-blob animation-delay-2000"
	></div>
	<div
		class="absolute -bottom-40 left-1/3 w-[30rem] h-[30rem] bg-violet-400/20 dark:bg-violet-600/15 rounded-full blur-[150px] animate-blob animation-delay-4000"
	></div>
</div>
