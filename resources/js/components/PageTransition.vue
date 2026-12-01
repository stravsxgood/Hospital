<script setup lang="ts">
/**
 * Transisi halus antarhalaman Inertia (Motion for Vue).
 *
 * Hanya menganimasikan opacity (tanpa transform) agar tidak membuat containing block
 * baru yang bisa merusak modal `position: fixed` dan header `sticky` di dalam halaman.
 * Di-key dengan nama komponen halaman, sehingga filter/pagination pada halaman yang sama
 * (preserveState) tidak memicu animasi ulang.
 */
import { usePage } from '@inertiajs/vue3';
import { motion, useReducedMotion } from 'motion-v';
import { computed } from 'vue';

const page = usePage();
const shouldReduceMotion = useReducedMotion();

const transition = computed(() => ({
    duration: shouldReduceMotion.value ? 0 : 0.2,
    ease: 'easeOut' as const,
}));
</script>

<template>
    <motion.div
        :key="page.component"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :transition="transition"
    >
        <slot />
    </motion.div>
</template>
