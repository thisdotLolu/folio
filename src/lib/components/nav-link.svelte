<script lang="ts">
  import { fly } from 'svelte/transition';
  import { ArrowUpRight } from '@lucide/svelte';

  export let data: { title: string; href: string };
  export let index: number;
  export let isActive: boolean;
</script>

<!-- No <a>/<button> in here: the parent already renders the link -->
<div
  in:fly|global={{ y: 40, delay: 150 + index * 80, duration: 800, easing: (t) => 1 - Math.pow(1 - t, 4) }}
  class="group flex items-center gap-4"
>
  <span class="w-6 font-mono text-xs text-muted">0{index + 1}</span>
  <span
    class="text-[clamp(2.6rem,13vw,5rem)] leading-none tracking-[-0.05em] transition-colors duration-300 group-hover:text-fg {isActive ? 'text-fg' : 'text-muted'}"
  >
    {data.title}
  </span>
  <ArrowUpRight
    size={22}
    class="ml-auto text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
  />
</div>
