<script lang="ts">
	// Halaman utama (+page.svelte) ini menggabungkan beberapa komponen kecil dari src/lib/components/.
	// Tujuannya agar kode tidak menumpuk di satu file dan tiap bagian punya pengaturan/state sendiri.
	import AmbientBackground from '#lib/components/AmbientBackground.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import HeroSection from '#lib/components/HeroSection.svelte';
	import AboutSection from '#lib/components/AboutSection.svelte';
	import SkillsSection from '#lib/components/SkillsSection.svelte';
	import ProjectsSection from '#lib/components/ProjectsSection.svelte';
	import ContactSection from '#lib/components/ContactSection.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import { onMount } from 'svelte';
	import AOS from 'aos';
	import 'aos/dist/aos.css';

	// onMount berjalan sekali saja di browser setelah halaman tampil.
	// Dipakai untuk menyalakan library animasi AOS agar tidak error saat diproses di server.
	onMount(() => {
		AOS.init({ duration: 800, once: true });
	});
</script>

<AmbientBackground />
<Navbar />

<main class="relative z-10 pt-28 sm:pt-32">
	<HeroSection />
	<AboutSection />
	<SkillsSection />
	<ProjectsSection />
	<ContactSection />
</main>

<Footer />


  