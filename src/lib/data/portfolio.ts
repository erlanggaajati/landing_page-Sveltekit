export interface NavItem {
	label: string;
	href: string;
}

export interface StatItem {
	value: string;
	label: string;
	valueClass: string;
}

export interface ValueCard {
	title: string;
	description: string;
	iconClass: string;
	iconWrapClass: string;
	cardHoverBorderClass: string;
	titleHoverClass: string;
}

export interface SkillItem {
	name: string;
	subtitle: string;
	level: number;
	iconClass: string;
	iconWrapClass: string;
	barClass: string;
	cardHoverClass: string;
}

export interface ProjectTag {
	label: string;
	badgeClass: string;
}

export interface ProjectItem {
	id: string;
	category: string;
	title: string;
	description: string;
	mockupBadge: string;
	mockupIconClass: string;
	mockupFooter: string;
	mockupGradientClass: string;
	mockupAccentTextClass: string;
	mockupBadgeClass: string;
	cardHoverClass: string;
	titleHoverClass: string;
	previewLinkClass: string;
	tags: ProjectTag[];
	sourceUrl: string;
	previewUrl: string;
}

export interface SocialLink {
	label: string;
	href: string;
	iconClass: string;
	hoverBorderClass: string;
	external?: boolean;
}

export const navItems: NavItem[] = [
	{ label: 'About', href: '#about' },
	{ label: 'Skills', href: '#skills' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Contact', href: '#contact' }
];

export const heroStats: StatItem[] = [
	{ value: '15+', label: 'Web Project Practice', valueClass: 'text-slate-900 dark:text-white' },
	{ value: '100%', label: 'Responsive First', valueClass: 'text-cyan-600 dark:text-cyan-400' },
	{ value: 'SMK', label: 'RPL Student', valueClass: 'text-indigo-600 dark:text-indigo-400' }
];

export const personalValues: ValueCard[] = [
	{
		title: 'Clean & Semantic Code',
		description:
			'Menulis kode yang terstruktur, mudah dibaca, serta mengikuti kaidah aksesibilitas (a11y) dan SEO web standar industri.',
		iconClass: 'fa-solid fa-laptop-code',
		iconWrapClass: 'bg-indigo-500/15 dark:bg-indigo-600/20 text-indigo-600 dark:text-indigo-400',
		cardHoverBorderClass: 'hover:border-indigo-500/40',
		titleHoverClass: 'group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
	},
	{
		title: 'Responsive & Adaptive Design',
		description:
			'Memastikan website tampil konsisten dan responsif mulai dari layar ponsel pintar terkecil hingga layar monitor desktop lebar.',
		iconClass: 'fa-solid fa-mobile-screen-button',
		iconWrapClass: 'bg-cyan-500/15 dark:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400',
		cardHoverBorderClass: 'hover:border-cyan-500/40',
		titleHoverClass: 'group-hover:text-cyan-600 dark:group-hover:text-cyan-400'
	},
	{
		title: 'Fast Learner & Adaptability',
		description:
			'Senantiasa termotivasi untuk mencoba tools, framework, dan metodologi terbaru demi efisiensi development.',
		iconClass: 'fa-solid fa-fire-flame-curved',
		iconWrapClass: 'bg-violet-500/15 dark:bg-violet-600/20 text-violet-600 dark:text-violet-400',
		cardHoverBorderClass: 'hover:border-violet-500/40',
		titleHoverClass: 'group-hover:text-violet-600 dark:group-hover:text-violet-400'
	}
];

export const skills: SkillItem[] = [
	{
		name: 'HTML5',
		subtitle: 'Semantic & SEO',
		level: 95,
		iconClass: 'fa-brands fa-html5',
		iconWrapClass: 'bg-orange-500/10 text-orange-500',
		barClass: 'bg-orange-500',
		cardHoverClass: 'hover:border-orange-500/50 hover:shadow-orange-500/10'
	},
	{
		name: 'CSS3',
		subtitle: 'Flexbox, Grid & FX',
		level: 90,
		iconClass: 'fa-brands fa-css3-alt',
		iconWrapClass: 'bg-blue-500/10 text-blue-500',
		barClass: 'bg-blue-500',
		cardHoverClass: 'hover:border-blue-500/50 hover:shadow-blue-500/10'
	},
	{
		name: 'JavaScript',
		subtitle: 'ES6+, DOM & Fetch',
		level: 85,
		iconClass: 'fa-brands fa-js',
		iconWrapClass: 'bg-yellow-400/10 text-yellow-400',
		barClass: 'bg-yellow-400',
		cardHoverClass: 'hover:border-yellow-400/50 hover:shadow-yellow-400/10'
	},
	{
		name: 'Tailwind CSS',
		subtitle: 'Utility-First & Dark',
		level: 92,
		iconClass: 'fa-solid fa-wind',
		iconWrapClass: 'bg-cyan-400/10 text-cyan-400',
		barClass: 'bg-cyan-400',
		cardHoverClass: 'hover:border-cyan-400/50 hover:shadow-cyan-400/10'
	},
	{
		name: 'Responsive',
		subtitle: 'Mobile-First Layouts',
		level: 94,
		iconClass: 'fa-solid fa-display',
		iconWrapClass: 'bg-emerald-400/10 text-emerald-400',
		barClass: 'bg-emerald-400',
		cardHoverClass: 'hover:border-emerald-400/50 hover:shadow-emerald-400/10'
	},
	{
		name: 'Git / GitHub',
		subtitle: 'Version Control',
		level: 80,
		iconClass: 'fa-brands fa-git-alt',
		iconWrapClass: 'bg-violet-400/10 text-violet-400',
		barClass: 'bg-violet-400',
		cardHoverClass: 'hover:border-violet-400/50 hover:shadow-violet-400/10'
	}
];

export const projects: ProjectItem[] = [
	{
		id: 'school-portal',
		category: 'Web Portal',
		title: 'Web Informasi & Portal Siswa SMKN 1 Bawang',
		description:
			'Konsep redesign modern website portal sekolah dengan informasi jurusan, berita kegiatan siswa, profil guru, dan pengumuman PPDB interaktif.',
		mockupBadge: 'School Portal',
		mockupIconClass: 'fa-solid fa-graduation-cap',
		mockupFooter: 'SMKN 1 Bawang Digital Hub',
		mockupGradientClass: 'from-indigo-950 to-slate-900',
		mockupAccentTextClass: 'text-indigo-300',
		mockupBadgeClass: 'bg-indigo-900/80 border-indigo-700/50',
		cardHoverClass: 'hover:border-indigo-500/50 hover:shadow-indigo-500/15',
		titleHoverClass: 'group-hover:text-indigo-600 dark:group-hover:text-indigo-400',
		previewLinkClass: 'text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 dark:hover:text-indigo-300',
		tags: [
			{
				label: 'Tailwind CSS',
				badgeClass: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20'
			},
			{
				label: 'JavaScript',
				badgeClass: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20'
			},
			{
				label: 'Responsive',
				badgeClass: 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
			}
		],
		sourceUrl: '#projects',
		previewUrl: '#projects'
	},
	{
		id: 'saas-landing',
		category: 'Landing Page',
		title: 'NextGen DevTools Landing Page',
		description:
			'Landing page produk SaaS dengan tema dark mode berkelas, fitur visualisasi grafik interaktif, FAQ accordion, dan pricing calculator.',
		mockupBadge: 'Modern Landing Page',
		mockupIconClass: 'fa-solid fa-rocket',
		mockupFooter: 'Glassmorphism Dark UI Kit',
		mockupGradientClass: 'from-cyan-950 to-slate-900',
		mockupAccentTextClass: 'text-cyan-300',
		mockupBadgeClass: 'bg-cyan-950 border-cyan-700/50',
		cardHoverClass: 'hover:border-cyan-500/50 hover:shadow-cyan-500/15',
		titleHoverClass: 'group-hover:text-cyan-600 dark:group-hover:text-cyan-400',
		previewLinkClass: 'text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300',
		tags: [
			{
				label: 'HTML5 / CSS3',
				badgeClass: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20'
			},
			{
				label: 'Tailwind CSS',
				badgeClass: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20'
			},
			{
				label: 'AOS Animation',
				badgeClass: 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
			}
		],
		sourceUrl: '#projects',
		previewUrl: '#projects'
	},
	{
		id: 'student-task-app',
		category: 'Web App',
		title: 'Student Productivity Task Manager',
		description:
			'Aplikasi web ringkas untuk mencatat jadwal pelajaran, deadline tugas kejuruan RPL, serta pencatat waktu belajar fokus berbasis web.',
		mockupBadge: 'Mini Web App',
		mockupIconClass: 'fa-solid fa-chart-pie',
		mockupFooter: 'LocalStorage Integrated',
		mockupGradientClass: 'from-violet-950 to-slate-900',
		mockupAccentTextClass: 'text-violet-300',
		mockupBadgeClass: 'bg-violet-950 border-violet-700/50',
		cardHoverClass: 'hover:border-violet-500/50 hover:shadow-violet-500/15',
		titleHoverClass: 'group-hover:text-violet-600 dark:group-hover:text-violet-400',
		previewLinkClass: 'text-violet-600 dark:text-violet-400 hover:text-violet-500 dark:hover:text-violet-300',
		tags: [
			{
				label: 'Vanilla JS',
				badgeClass: 'bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/20'
			},
			{
				label: 'LocalStorage',
				badgeClass: 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
			},
			{
				label: 'Tailwind',
				badgeClass: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/20'
			}
		],
		sourceUrl: '#projects',
		previewUrl: '#projects'
	}
];

export const socialLinks: SocialLink[] = [
	{
		label: 'GitHub',
		href: 'https://github.com',
		iconClass: 'fa-brands fa-github',
		hoverBorderClass: 'hover:border-indigo-500',
		external: true
	},
	{
		label: 'LinkedIn',
		href: 'https://linkedin.com',
		iconClass: 'fa-brands fa-linkedin-in',
		hoverBorderClass: 'hover:border-cyan-500',
		external: true
	},
	{
		label: 'Instagram',
		href: 'https://instagram.com',
		iconClass: 'fa-brands fa-instagram',
		hoverBorderClass: 'hover:border-pink-500',
		external: true
	},
	{
		label: 'Email',
		href: 'mailto:erlangga.irfan.dev@example.com',
		iconClass: 'fa-regular fa-envelope',
		hoverBorderClass: 'hover:border-violet-500',
		external: false
	}
];
