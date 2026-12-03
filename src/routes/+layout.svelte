<script lang="ts">
	import { onMount } from 'svelte';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import { theme } from '../lib/state/theme.svelte';
	import type { LayoutProps } from './$types';

	// $props() dipakai untuk menerima kiriman dari luar komponen.
	// 'children' di sini adalah isi halaman (+page.svelte) yang dibungkus oleh layout ini.
	let { children }: LayoutProps = $props();

	// Saat web pertama kali dibuka di browser, sinkronkan state tema dengan pilihan di localStorage.
	onMount(() => {
		theme.init();
	});
</script>

<!-- Bagian <head> (judul tab, ikon, font, dan CSS ikon) yang berlaku untuk semua halaman -->
<svelte:head>
	<title>Erlangga Irfan Jati | Frontend Developer &amp; SMK Student</title>
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
		rel="stylesheet"
	/>
	<link
		rel="stylesheet"
		href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
	/>
</svelte:head>

<!-- Menampilkan isi halaman (+page.svelte) tepat di sini -->
{@render children()}
