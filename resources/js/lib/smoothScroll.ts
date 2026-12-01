/**
 * @file smoothScroll.ts
 * @description Smooth scrolling global berbasis Lenis yang disinkronkan dengan GSAP ScrollTrigger.
 *
 * - Lenis menghaluskan scroll mouse/trackpad tanpa mengubah struktur DOM, sehingga
 *   header `sticky`, modal `fixed`, dan tabel tetap bekerja seperti biasa.
 * - Lenis digerakkan oleh ticker GSAP agar animasi ScrollTrigger dan posisi scroll
 *   selalu berada di frame yang sama (tidak ada efek "telat"/jitter).
 * - Dinonaktifkan otomatis untuk pengguna `prefers-reduced-motion` dan untuk layar TV
 *   antrean (Display) yang memakai auto-scroll sendiri.
 * - Saat navigasi Inertia, inersia scroll dihentikan lalu ukuran halaman dihitung ulang.
 */
import { router } from '@inertiajs/vue3';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

/**
 * Halaman yang tidak memakai smooth scroll (layar TV antrean dan papan display publik).
 */
const EXCLUDED_PAGE_PATTERNS: RegExp[] = [/^display\//i, /^DisplayBoard$/];

let lenis: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let isCurrentPageExcluded = false;

export function prefersReducedMotion(): boolean {
    return (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
}

function isExcludedPage(component: string | null | undefined): boolean {
    if (!component) {
        return false;
    }

    return EXCLUDED_PAGE_PATTERNS.some((pattern) => pattern.test(component));
}

function startLenis(): void {
    if (lenis || prefersReducedMotion()) {
        return;
    }

    lenis = new Lenis({
        // Nilai lerp sedang: terasa halus, tetapi tetap responsif untuk layar data klinis.
        lerp: 0.12,
        wheelMultiplier: 1,
        smoothWheel: true,
        // Elemen yang bisa di-scroll sendiri (modal, dropdown, tabel) tetap scroll native.
        allowNestedScroll: true,
        // Otomatis berhenti ketika body di-lock (overflow: hidden) oleh modal/dialog.
        autoToggle: true,
        // Link anchor (#layanan, #alur, ...) di-scroll halus dengan offset tinggi header sticky.
        anchors: { offset: -90 },
        stopInertiaOnNavigate: true,
        // Elemen bertanda data-lenis-prevent atau berada dalam dialog dibiarkan scroll native.
        prevent: (node: HTMLElement) =>
            node.closest('[data-lenis-prevent], [role="dialog"]') !== null,
    });

    lenis.on('scroll', ScrollTrigger.update);

    tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);
}

function stopLenis(): void {
    if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
        tickerCallback = null;
    }

    lenis?.destroy();
    lenis = null;
}

/**
 * Instance Lenis yang aktif (null bila dinonaktifkan).
 */
export function getLenis(): Lenis | null {
    return lenis;
}

/**
 * Scroll halus ke elemen/posisi tertentu. Fallback ke scroll native bila Lenis tidak aktif.
 */
export function smoothScrollTo(
    target: HTMLElement | string | number,
    offset = 0,
): void {
    if (lenis) {
        lenis.scrollTo(target, { offset });

        return;
    }

    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

    if (typeof target === 'number') {
        window.scrollTo({ top: target + offset, behavior });

        return;
    }

    const element =
        typeof target === 'string'
            ? document.querySelector<HTMLElement>(target)
            : target;

    if (element) {
        const top =
            element.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior });
    }
}

/**
 * Inisialisasi smooth scroll satu kali untuk seluruh aplikasi Inertia.
 *
 * Event `navigate` Inertia juga terpicu saat halaman pertama kali dimuat, jadi Lenis
 * dinyalakan/dimatikan sesuai halaman di satu tempat saja.
 */
export function initializeSmoothScroll(): void {
    if (typeof window === 'undefined') {
        return;
    }

    router.on('navigate', (event) => {
        isCurrentPageExcluded = isExcludedPage(event.detail.page.component);

        if (isCurrentPageExcluded) {
            stopLenis();

            return;
        }

        startLenis();

        // Tunggu DOM halaman baru selesai dirender, lalu hitung ulang tinggi halaman
        // dan posisi trigger animasi scroll.
        requestAnimationFrame(() => {
            lenis?.resize();
            ScrollTrigger.refresh();
        });
    });

    const reducedMotionQuery = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
    );

    reducedMotionQuery.addEventListener('change', (event) => {
        if (event.matches) {
            stopLenis();
        } else if (!isCurrentPageExcluded) {
            startLenis();
        }
    });
}
