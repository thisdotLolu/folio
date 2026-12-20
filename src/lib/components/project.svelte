<script lang='ts'>
  import { ArrowUpRight } from "@lucide/svelte";
  import { reveal } from "$lib/actions/reveal";

  export let img;
  export let title;
  export let link = '';
  export let shortDescription;
  export let toolsUsed;
  export let activeTab = '';
  export let index = 0;
  /** Override the default /projects/<link> URL (used by the landing-pages grid) */
  export let href: string | null = null;
  export let external = false;

  $: url = href ?? `/projects/${link}?tab=${activeTab}`;
</script>

<a
  href={url}
  target={external ? '_blank' : undefined}
  rel={external ? 'noopener noreferrer' : undefined}
  use:reveal
  data-reveal
  style="--d:{(index % 2) * 0.12}s"
  class="group block w-full"
>
  <!-- large image, no border -->
  <div class="aspect-[18/10] w-full overflow-hidden rounded-xl bg-surface">
    <img
      class="h-full w-full object-cover object-top"
      srcset={img}
      alt={title}
      loading="lazy"
    />
  </div>

  <!-- text underneath -->
  <div class="mt-5">
    <div class="flex items-start justify-between gap-4">
      <h3 class="text-[1.2rem] font-medium leading-tight tracking-[-0.03em] md:text-[1.4rem]">{title}</h3>
      <span class="flex shrink-0 items-center gap-2 pt-1">
        <span class="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
        <ArrowUpRight
          size={18}
          class="-translate-x-1 translate-y-1 text-fg opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
        />
      </span>
    </div>
    <p class="mt-1 max-w-[560px] text-[.95rem] leading-relaxed text-muted">{shortDescription}</p>
    <p class="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-muted/70">
      {toolsUsed.split(',').map((t) => t.trim()).join('  /  ')}
    </p>
  </div>
</a>
