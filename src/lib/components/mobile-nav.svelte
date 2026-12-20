<script lang="ts">
  import { fade } from 'svelte/transition';
  import { onDestroy } from 'svelte';
  import { page } from '$app/stores';
  import { browser } from '$app/environment';
  import { X, ArrowUpRight } from '@lucide/svelte';
  import NavLink from './nav-link.svelte';
  import { navigate } from '$lib/nav';
  import me from '../assets/me/me.jpg';

  export let isActive: boolean;

  const navItems = [
    { title: 'Work', href: '#work' },
    { title: 'About', href: '#about' },
    { title: 'Gallery', href: '/gallery' }
  ];

  // lock page scroll while the menu is open
  $: if (browser) document.body.style.overflow = isActive ? 'hidden' : '';
  onDestroy(() => {
    if (browser) document.body.style.overflow = '';
  });

  function handleNavClick(path: string) {
    isActive = false;
    // let the overlay start closing before we scroll / navigate
    setTimeout(() => navigate(path), 250);
  }
</script>

<svelte:window on:keydown={(e) => e.key === 'Escape' && (isActive = false)} />

{#if isActive}
  <div
    transition:fade={{ duration: 250 }}
    class="font-inter fixed inset-0 z-[60] flex flex-col bg-bg px-5 pb-8 pt-3 text-fg"
    role="dialog"
    aria-modal="true"
    aria-label="Navigation"
  >
    <div class="flex h-[48px] items-center justify-between">
      <a href="/" on:click={() => (isActive = false)} aria-label="Home">
        <img class="h-[34px] w-[34px] rounded-full object-cover" src={me} alt="Lolu David" />
      </a>
      <button on:click={() => (isActive = false)} aria-label="Close menu">
        <X size={26} />
      </button>
    </div>

    <nav class="mt-14 flex flex-col" aria-label="Mobile">
      {#each navItems as data, index (data.title)}
        <a
          href={data.href}
          on:click|preventDefault={() => handleNavClick(data.href)}
          class="block border-b border-line py-3"
        >
          <NavLink {data} {index} isActive={$page.url.pathname === data.href} />
        </a>
      {/each}
    </nav>

    <div class="mt-auto">
      <a
        href="mailto:davidebe63@gmail.com"
        class="inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 font-medium text-bg"
      >
        Send an email <ArrowUpRight size={16} />
      </a>
    </div>
  </div>
{/if}
