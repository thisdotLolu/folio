<script lang='ts'>
  import { ArrowUpRight, Mail } from "@lucide/svelte";
  import DesignerSpan from "./hero-cons/designer-span.svelte";
  import Behance from "./hero-cons/Integration icons/behance.svelte";
  import Linkedin from "./hero-cons/Integration icons/linkedin.svelte";
  import Span from "./hero-cons/span.svelte";
  import Discord from "./hero-cons/Integration icons/discord.svelte";
  import Telegram from "./hero-cons/Integration icons/telegram.svelte";
  import Fiverr from './hero-cons/Integration icons/fiverr-1.svg'
  import Contra from "./hero-cons/Integration icons/contra.svelte";
  import Github from "./hero-cons/Integration icons/github.svelte";
  import Odysee from "./hero-cons/odysee.svelte";
  import Upworkk from "./hero-cons/Integration icons/upworkk.svelte";
  import Dribbble from "./hero-cons/Integration icons/dribbble.svelte";
  import HeroCarousel from "./hero-carousel.svelte";
  import AsciiBg from "./ascii-bg.svelte";
  import { reveal } from "$lib/actions/reveal";
  import me from '../assets/me/me.jpg';

  export let skill;
  $: isDesign = skill?.toLowerCase() === 'design';

  const links = [
    {name:'Github',logo:Github,link:'https://github.com/thisdotlolu'},
    {name:'Dribbble',logo:Dribbble,link:'https://dribbble.com/dexterrx'},
    {name:'Behance',logo:Behance,link:'https://behance.com/loludavid'},
    {name:'LinkedIn',logo:Linkedin,link:'https://www.linkedin.com/in/ebe-david-17b6921b0/'},
    {name:'Telegram',logo:Telegram,link:'https://t.me/lolu_xz'},
    {name:'Discord',logo:Discord,link:'https://discordapp.com/users/lolu0000/'},
    {name:'Contra',logo:Contra,link:'https://contra.com/davidebe63_si06kjvk'},
    {name:'Fiverr',logo:Fiverr,link:'https://www.fiverr.com/lolu18'},
    {name:'Upwork',logo:Upworkk,link:'https://www.upwork.com/freelancers/~01ba046b599883e3d0'},
  ]
</script>

<section class="font-inter relative isolate w-full pt-[110px] md:pt-[160px]">
  <AsciiBg />

  <div class="relative z-10 mx-auto w-full max-w-[1400px] px-5 md:px-10">

    <!-- status row -->
    <div use:reveal data-reveal class="flex items-center gap-3">
      <img
        class="h-11 w-11 rounded-full object-cover ring-1 ring-line"
        src={me}
        alt="Lolu David"
      />
      <div class="flex items-center gap-2 rounded-full border border-dashed border-[#4a4f59] px-3 py-1 text-[.75rem] text-muted">
        <span class="relative flex h-[6px] w-[6px]">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
          <span class="relative inline-flex h-[6px] w-[6px] rounded-full bg-green-500"></span>
        </span>
        Always online ;)
      </div>
    </div>

    <!-- headline -->
    <h1 class="mt-8 max-w-[1250px] text-[1.8rem] md:text-[clamp(1.4rem,6.2vw,2.8rem)] leading-[1] tracking-[-0.045em] md:mt-10">
      <span use:reveal data-reveal style="--d:.1s" class="block">
        Hi there, <span class="text-muted">I'm Lolu.</span>
      </span>

      {#if isDesign}
        <span use:reveal data-reveal style="--d:.2s" class="block">
          <span class="inline-flex items-center gap-[0.25em] text-muted">
            Product Designer <span class="icon-stack"><DesignerSpan/></span>
          </span>
        </span>
        <span use:reveal data-reveal style="--d:.3s" class="block">
          focused on crafting and delivering
          <span class="rounded-[0.18em] bg-white/10 px-[0.18em]">intuitive</span>
          user experiences
        </span>
      {:else}
        <span use:reveal data-reveal style="--d:.2s" class="block">
          a
          <span class="inline-flex items-center gap-[0.25em] text-muted">Developer <span class="icon-stack"><Span/></span></span>
          and
          <span class="inline-flex items-center gap-[0.25em] text-muted">Designer <span class="icon-stack"><DesignerSpan/></span></span>
        </span>
        <span use:reveal data-reveal style="--d:.3s" class="block">
          focused on delivering
          <span class="rounded-[0.18em] bg-white/10 px-[0.18em]">exceptional</span>
          and
          <span class="rounded-[0.18em] bg-white/10 px-[0.18em]">complex software</span>
        </span>
      {/if}
    </h1>

    <!-- intro + links -->
    <div class="mt-12 grid gap-12 md:mt-20 md:grid-cols-12">
      <div class="md:col-span-6">
        <p use:reveal data-reveal style="--d:.45s" class="max-w-[560px] text-[.9rem] md:text-[1.05rem] font-light leading-relaxed text-muted">
          {#if isDesign}
            i've gathered over 5 years of experience in product design across a broad range of industries, I've designed and built complex design systems, designed complex software user interfaces to solve sophisticated product and business problems using tools such as Figma, no-code web and e-commerce store builders.
          {:else}
            i've gathered over 5 years of experience in software development and UI/UX design across a broad range of industries, I solve product and business problems using tools such as Figma, no-code web and e-commerce store builders, TypeScript, React/Next.js, React Native, SvelteKit, Node.js, and various databases.
          {/if}
          <span class="mt-4 flex flex-wrap items-center gap-1 text-[.9rem] text-fg/80">
            I most recently worked as a Design Engineer at &nbsp; <span><Odysee/></span>
            <a class="u-link font-bold text-fg" target="_blank" rel="noopener noreferrer" href="https://odysee.com/">Odysee</a>, one of the largest decentralized video-sharing platform.
          </span>
        </p>

        <div use:reveal data-reveal style="--d:.55s" class="mt-9 flex flex-wrap items-center gap-3">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="mailto:davidebe63@gmail.com"
            class="group inline-flex h-12 items-center gap-2 rounded-full bg-fg px-6 text-[.95rem] font-medium text-bg transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98]"
          >
            Send an email
            <Mail size={15} class="transition-transform duration-300 group-hover:-rotate-12" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://calendar.app.google/4PWEEC1grsbukDpe9"
            class="group inline-flex h-12 items-center gap-1 rounded-full border border-line px-6 text-[.95rem] transition-colors duration-300 hover:bg-fg hover:text-bg"
          >
            Book a Call
            <ArrowUpRight size={16} class="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <ul class="grid grid-cols-1 content-start gap-x-8 sm:grid-cols-2 md:col-span-5 md:col-start-8">
        {#each links as item, i (item.name)}
          <li use:reveal data-reveal style="--d:{0.5 + i * 0.06}s">
            <a
              class="group flex items-center gap-3 border-b border-line py-3 transition-colors duration-300 hover:border-fg/40"
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <!-- light tile so dark brand icons stay visible on the dark page -->
              <span
                class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-fg transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-0.5 group-hover:rotate-[8deg] [&_img]:h-[25px] [&_img]:w-[25px] [&_svg]:h-[25px] [&_svg]:w-[25px]"
              >
                {#if typeof item.logo === 'string'}
                  <img src={item.logo} alt="" />
                {:else}
                  <svelte:component this={item.logo} />
                {/if}
              </span>
              <span class="text-[1.05rem] tracking-[-0.02em]">{item.name}</span>
              <ArrowUpRight
                size={14}
                class="ml-auto text-muted transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-fg"
              />
            </a>
          </li>
        {/each}
      </ul>
    </div>
  </div>

  <!-- carousel directly under the hero -->
  <div class="relative z-10 mt-20 md:mt-28">
    <HeroCarousel />
  </div>
</section>

<style>
  /* ---------- Hero text span icons ----------
     Structure assumed: .icon-stack > (component root) > (each icon).
     1. Icons start stacked behind the first one.
     2. They slide out to the right with a springy overshoot.
     3. Then each one jumps, staggered, every 5 seconds.
     Spread uses `translate`, jump uses `transform`, so they don't conflict. */
  :global(.icon-stack) {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
  }
  :global(.icon-stack > * > *) {
    position: relative;
    z-index: calc(10 - var(--i, 0));
    translate: 0 0;
    /* light chip + dark ring keeps dark icons visible on the dark page and separates the stack */
    background: #f6f6f6;
    border-radius: 12px;
    box-shadow: 0 0 0 3px var(--bg);
    animation:
      stack-spread 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) calc(1.4s + var(--i, 0) * 0.12s) both,
      stack-jump 5s ease-in-out calc(3.2s + var(--i, 0) * 0.1s) infinite;
  }
  :global(.icon-stack > * > *:nth-child(1)) { --i: 0; --o0: 1; }
  :global(.icon-stack > * > *:nth-child(2)) { --i: 1; }
  :global(.icon-stack > * > *:nth-child(3)) { --i: 2; }
  :global(.icon-stack > * > *:nth-child(4)) { --i: 3; }
  :global(.icon-stack > * > *:nth-child(5)) { --i: 4; }
  :global(.icon-stack > * > *:nth-child(6)) { --i: 5; }

  /* 4px approximates the gap between icons; adjust if yours differs */
  @keyframes -global-stack-spread {
    from {
      translate: calc(var(--i, 0) * -1 * (100% + 4px)) 0;
      opacity: var(--o0, 0);
    }
    30% {
      opacity: 1;
    }
    to {
      translate: 0 0;
      opacity: 1;
    }
  }
  @keyframes -global-stack-jump {
    0%, 78%, 100% { transform: translateY(0); }
    84%           { transform: translateY(-7px); }
    90%           { transform: translateY(0); }
    94%           { transform: translateY(-3px); }
  }

  @media (prefers-reduced-motion: reduce) {
    :global(.icon-stack > * > *) {
      animation: none;
      opacity: 1;
      translate: 0 0;
    }
  }
</style>