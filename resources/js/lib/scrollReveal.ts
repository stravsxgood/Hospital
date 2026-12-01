/**
 * @file scrollReveal.ts
 * @description Directive `v-reveal` untuk animasi muncul saat di-scroll (GSAP ScrollTrigger).
 *
 * Pemakaian:
 *   <section v-reveal>...</section>
 *   <div v-reveal="{ delay: 0.05, y: 12 }">...</div>
 *
 * Prinsip (sesuai standar motion proyek, durasi 0.15–0.3 detik):
 * - Hanya animasi opacity + translateY kecil, sekali jalan (tidak diulang saat scroll balik).
 * - Hanya dipakai untuk halaman publik/marketing; layar data klinis (tabel, antrean,
 *   billing) sengaja tidak diberi efek agar tetap cepat dibaca.
 * - Pengguna `prefers-reduced-motion` langsung melihat konten tanpa animasi.
 * - Tween & trigger dibersihkan saat elemen di-unmount (navigasi Inertia) agar tidak bocor memori.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Directive } from 'vue';
import { prefersReducedMotion } from '@/lib/smoothScroll';

gsap.registerPlugin(ScrollTrigger);

export interface RevealOptions {
    /** Jarak geser awal dalam piksel (default 16). */
    y?: number;
    /** Durasi animasi dalam detik (default 0.3). */
    duration?: number;
    /** Jeda sebelum animasi dimulai dalam detik (default 0). */
    delay?: number;
    /** Posisi mulai ScrollTrigger (default 'top 88%'). */
    start?: string;
}

const revealTweens = new WeakMap<HTMLElement, gsap.core.Tween>();

function createReveal(element: HTMLElement, options: RevealOptions = {}): void {
    if (prefersReducedMotion()) {
        return;
    }

    const tween = gsap.from(element, {
        autoAlpha: 0,
        y: options.y ?? 16,
        duration: options.duration ?? 0.3,
        delay: options.delay ?? 0,
        ease: 'power2.out',
        // Bersihkan inline transform setelah selesai agar tidak mengganggu
        // elemen `position: fixed`/`sticky` di dalamnya.
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
            trigger: element,
            start: options.start ?? 'top 88%',
            once: true,
        },
    });

    revealTweens.set(element, tween);
}

function destroyReveal(element: HTMLElement): void {
    const tween = revealTweens.get(element);

    if (tween) {
        tween.scrollTrigger?.kill();
        tween.kill();
        revealTweens.delete(element);
    }
}

export const vReveal: Directive<HTMLElement, RevealOptions | undefined> = {
    mounted(element, binding) {
        createReveal(element, binding.value);
    },
    beforeUnmount(element) {
        destroyReveal(element);
    },
};
