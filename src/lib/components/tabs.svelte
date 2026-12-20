<script lang='ts'>
  import { goto } from "$app/navigation";
  import clsx from "clsx";

  export let activeTab: string;
  export let skill: string;

  function select(tab: 'Development' | 'Design') {
    activeTab = tab;
    goto(`?tab=${tab}`, { noScroll: true });
  }
</script>

{#if skill?.toLowerCase() !== 'design'}
  <!-- segmented control with a sliding thumb -->
  <div
    role="tablist"
    class="font-inter relative inline-grid h-[44px] w-[260px] grid-cols-2 items-center rounded-full border border-line bg-surface p-[4px]"
  >
    <span
      aria-hidden="true"
      class={clsx(
        'pointer-events-none absolute left-[4px] top-[4px] h-[34px] w-[calc(50%-4px)] rounded-full bg-fg',
        'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
        activeTab === 'Design' ? 'translate-x-full' : 'translate-x-0'
      )}
    ></span>

    <button
      role="tab"
      aria-selected={activeTab === 'Development'}
      on:click={() => select('Development')}
      class={clsx(
        'relative z-10 h-[34px] cursor-pointer rounded-full text-[.9rem] tracking-[-0.01em] transition-colors duration-300',
        activeTab === 'Development' ? 'text-bg' : 'text-fg/70 hover:text-fg'
      )}
    >
      Development
    </button>
    <button
      role="tab"
      aria-selected={activeTab === 'Design'}
      on:click={() => select('Design')}
      class={clsx(
        'relative z-10 h-[34px] cursor-pointer rounded-full text-[.9rem] tracking-[-0.01em] transition-colors duration-300',
        activeTab === 'Design' ? 'text-bg' : 'text-fg/70 hover:text-fg'
      )}
    >
      Design
    </button>
  </div>
{/if}
