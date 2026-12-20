<script lang="ts">
  import { ArrowUpRight } from "@lucide/svelte";
  import { devProjects } from "$lib/projectData";
  import { reveal } from "$lib/actions/reveal";

  export let activeTab;
  export let skill;

  $: isDesign = skill?.toLowerCase() === 'design';
</script>

{#if activeTab === 'Development' && !isDesign}
  <div class="font-inter mt-16 w-full pb-[20px]">
    <p use:reveal data-reveal class="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-muted">(More works)</p>

    <div class="border-t border-line">
      {#each devProjects.slice(11) as { img, title, name, toolsUsed }, index}
        <div use:reveal data-reveal style="--d:{index * 0.05}s">
          <a
            href="/projects/{name}?tab={activeTab}"
            class="group flex w-full items-center gap-4 border-b border-line py-4 transition-[padding,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white/[0.03] hover:pl-3 hover:pr-3"
          >
            <span class="w-7 shrink-0 font-mono text-xs text-muted">{String(index + 12).padStart(2, '0')}</span>
            <img
              class="h-[48px] w-[48px] shrink-0 rounded-md object-cover object-top"
              srcset={img}
              alt={title}
              loading="lazy"
            />
            <span class="flex-1 text-[1.05rem] tracking-[-0.02em] md:text-[1.25rem]">{title}</span>
            <span class="hidden max-w-[40%] truncate font-mono text-[11px] uppercase tracking-[0.1em] text-muted md:block">{toolsUsed}</span>
            <ArrowUpRight
              size={18}
              class="shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fg"
            />
          </a>
        </div>
      {/each}
    </div>
  </div>
{/if}
