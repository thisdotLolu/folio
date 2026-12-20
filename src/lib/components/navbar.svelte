<script lang='ts'>
  import { tweened } from 'svelte/motion';
  import { onMount } from 'svelte';
  import clsx from 'clsx';
  import { Menu, ArrowUpRight } from '@lucide/svelte';
  import { browser } from '$app/environment';
  import { navigate } from '$lib/nav';
  import MobileNav from './mobile-nav.svelte';
  import me from '../assets/me/me.jpg';

  // Kept so existing <Navbar isOverlayVisible={...} /> usages keep working (the new navbar is always dark).
  // svelte-ignore export_let_unused
  export let isOverlayVisible = false;

  const menuItems: { path: string; label: string }[] = [
    { path: '#work', label: 'Work' },
    { path: '#about', label: 'About me' },
    { path: '/gallery', label: 'Gallery' }
  ];

  let greetings: string[] = [];
  let currentGreeting = '';
  let greetingIndex = 0;
  const fadeOpacity = tweened(1, { duration: 100 });
  let isActive = false;

  // hide on scroll down, show on scroll up
  let lastY = 0;
  let hidden = false;
  function onScroll() {
    const y = window.scrollY;
    if (y < 80 || y < lastY) hidden = false;
    else if (y > lastY + 6 && !isActive) hidden = true;
    lastY = y;
  }

  function nav_back() {
    if (browser) window.history.back();
  }

  function getTimePeriod(): 'morning' | 'afternoon' | 'evening' {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    else if (hour < 18) return 'afternoon';
    else return 'evening';
  }

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  onMount(() => {
    const period = getTimePeriod();

    const greetingsMap = {
      morning: [
        'Good morning', 'Bonjour', 'Guten Morgen', 'Buongiorno', 'おはよう', 'صباح الخير',
        'Dobro jutro', 'Bom dia', 'Buenos días', 'Dzień dobry', 'Bună dimineața', 'God morgon', 'Godmorgen'
      ],
      afternoon: [
        'Good afternoon', 'Bon après-midi', 'Guten Tag', 'Buon pomeriggio', 'こんにちは', 'مساء الخير',
        'Dobar dan', 'Buenas tardes', 'Boa tarde', 'Dzień dobry', 'Bună ziua', 'God eftermiddag'
      ],
      evening: [
        'Good evening', 'Bonsoir', 'Guten Abend', 'Buona sera', 'こんばんは', 'مساء الخير',
        'Dobra večer', 'Boa noite', 'Buenas noches', 'Dobry wieczór', 'Bună seara', 'God kväll', 'Godaften'
      ]
    };

    greetings = greetingsMap[period];
    currentGreeting = greetings[greetingIndex];

    let alive = true;
    const loop = async () => {
      while (alive) {
        await fadeOpacity.set(0);
        await sleep(300);
        if (!alive) return;
        greetingIndex = (greetingIndex + 1) % greetings.length;
        currentGreeting = greetings[greetingIndex];
        await fadeOpacity.set(1);
        await sleep(3000);
      }
    };
    loop();

    return () => {
      alive = false;
    };
  });
</script>

<svelte:window on:scroll|passive={onScroll} />

<header
  class={clsx(
    'fade-down font-inter fixed inset-x-0 top-0 z-50 h-[64px] border-b border-line bg-bg/70 backdrop-blur-xl',
    'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
    hidden ? '-translate-y-full' : 'translate-y-0'
  )}
>
  <div class="mx-auto flex h-full w-full max-w-[1400px] items-center justify-between px-5 md:px-10">
    <div class="flex items-center gap-2">
      <button on:click={nav_back} aria-label="Go back" class="cursor-pointer">
        <!-- <img
          class="h-[34px] w-[34px] rounded-full object-cover transition-transform duration-500 hover:rotate-[-8deg] hover:scale-105"
          src={me}
          alt="Lolu David"
        /> -->
         lolu/<span class="text-muted">david</span>/lu .
      </button>

      <div class="ml-1 text-[1.1rem] tracking-[-0.04em] text-fg md:text-[1.25rem]">
       
      </div>
      <span class="text-muted">&nbsp;•&nbsp;</span>
      <span
        style="opacity: {$fadeOpacity}"
        class="mt-[2px] block text-[.8rem] text-muted md:text-[.95rem]"
      >
        {currentGreeting}
      </span>
    </div>

    <nav class="hidden items-center gap-8 md:flex" aria-label="Main">
      {#each menuItems as item (item.path)}
        <a
          href={item.path}
          on:click|preventDefault={() => navigate(item.path)}
          class="u-link text-[0.95rem] tracking-[-0.01em] text-fg/70 hover:text-fg"
        >
          {item.label}
        </a>
      {/each}
      <a
        href="mailto:davidebe63@gmail.com"
        class="group inline-flex h-9 items-center gap-1 rounded-full bg-fg px-4 text-[0.9rem] font-medium text-bg transition-transform duration-300 hover:scale-[1.04]"
      >
        Contact
        <ArrowUpRight size={14} class="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </nav>

    <button
      on:click={() => (isActive = !isActive)}
      class="block md:hidden"
      aria-label="Open menu"
      aria-expanded={isActive}
    >
      <Menu size={28} color="#f6f6f6" />
    </button>
  </div>
</header>

<!-- Outside <header> on purpose: the header's backdrop-filter would otherwise trap a fixed overlay inside it -->
<MobileNav bind:isActive />
