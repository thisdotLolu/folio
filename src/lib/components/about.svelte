<script lang='ts'>
  import { ArrowUpRight, ExternalLink, Mail } from "@lucide/svelte";
  import Docker from "./hero-cons/Integration icons/docker.svelte";
  import Figma from "./hero-cons/Integration icons/figma.svelte";
  import Firebase from "./hero-cons/Integration icons/firebase.svelte";
  import Framer from "./hero-cons/Integration icons/framer.svelte";
  import Mongodb from "./hero-cons/Integration icons/mongodb.svelte";
  import VsCode from "./hero-cons/Integration icons/vs_code.svelte";
  import Webflow from "./hero-cons/Integration icons/webflow.svelte";
  import Wordpress from "./hero-cons/Integration icons/wordpress.svelte";
  import Next from "./hero-cons/next.svelte";
  import Node from "./hero-cons/node.svelte";
  import Svlte from "./hero-cons/svlte.svelte";
  import Typescript from "./hero-cons/typescript.svelte";
  import { register } from 'swiper/element/bundle';
  import Github2 from "./hero-cons/Integration icons/github2.svelte";
  import Supabase from "./hero-cons/Integration icons/supabase.svelte";
  import { reveal } from "$lib/actions/reveal";
  import me from '../assets/me/me.jpg';

  register();
  const spaceBetween = 10;

  export let skill;
  $: isDesign = skill?.toLowerCase() === 'design';

  const stats = [
    { label: 'Years of experience', value: '5+' },
    { label: 'Industries', value: 'Fintech, Blockchain, Education, Ecommerce' },
    { label: 'Clients across', value: 'Africa, Europe, U.S.' },
    { label: 'Availability', value: 'Contract or full-time' }
  ];
</script>

<section class="font-inter mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-40">
  <p use:reveal data-reveal class="font-mono text-xs uppercase tracking-[0.14em] text-muted">(About me)</p>

  <!-- big statement -->
  <h2
    use:reveal
    data-reveal
    style="--d:.1s"
    class="mt-8 max-w-[1150px] text-[clamp(1.9rem,4.2vw,2.8rem)] leading-[1.08] tracking-[-0.04em]"
  >
    {#if isDesign}
      I extend design principles beyond aesthetics and clean layouts,
      <span class="text-muted">all the way to human psychology.</span>
    {:else}
      I blend clean code with elegant UI,
      <span class="text-muted">solving real business problems across Fintech, Blockchain, Education and Ecommerce.</span>
    {/if}
  </h2>

  <div class="mt-16 grid gap-14 md:mt-24 md:grid-cols-12">

    <!-- left: portrait + stats -->
    <div class="md:col-span-4">
      <div use:reveal data-reveal class="aspect-[4/5] w-full overflow-hidden rounded-xl bg-surface">
        <div class="zoom-img h-full w-full object-cover bg-white/10" src={me} alt="Lolu David" />
      </div>

      <dl class="mt-8">
        {#each stats as s, i}
          <div
            use:reveal
            data-reveal
            style="--d:{i * 0.07}s"
            class="flex items-baseline justify-between gap-6 border-t border-line py-4 last:border-b"
          >
            <dt class="font-mono text-xs uppercase tracking-[0.1em] text-muted">{s.label}</dt>
            <dd class="max-w-[60%] text-right text-[.95rem] tracking-[-0.01em]">{s.value}</dd>
          </div>
        {/each}
      </dl>
    </div>

    <!-- right: copy -->
    <div class="md:col-span-7 md:col-start-6">
      <p use:reveal data-reveal class="text-[1.1rem] tracking-[-0.02em] text-muted">
        {isDesign ? 'Product Designer & Nocode Developer' : 'Full-Stack Developer & UI/UX Designer'}
      </p>

      <div class="mt-6 flex flex-col gap-5 text-[1.1rem] font-light leading-relaxed text-fg/80">
        {#if !isDesign}
          <p use:reveal data-reveal>I'm a multidisciplinary software engineer and designer with 5+ years of experience building user-focused products and scalable systems. My work blends clean code with elegant UI—solving real business problems with tools like Figma, React, SvelteKit, Nodejs etc.</p>
          <p use:reveal data-reveal>I've worked across Fintech, Blockchain, Education, and Ecommerce, partnering with companies across Africa, Europe and the U.S. From MVPs to dashboards, I bring clarity and purpose to every screen I touch.</p>
          <p use:reveal data-reveal>Currently open to new opportunities—contract or full-time—where I can help design and build thoughtful digital experiences.</p>
          <p use:reveal data-reveal>When I’m not designing or shipping code, you’ll find me exploring animation or deep-diving into the psychology of good UX.</p>
        {:else}
          <p use:reveal data-reveal>I'm a Senior Product Designer who extends design principles beyond aesthetics and clean layouts, all the way to human psychology. I'm not just proficient in Figma; I deeply understand how users interact with digital products and make design decisions that enable seamless experiences.</p>
          <p use:reveal data-reveal>I've built complex design systems to ensure scalability and consistency within components on large scale design projects.</p>
          <p use:reveal data-reveal>I've also experienced the ins and outs of no-code tools so you don't have to. I've navigated and mastered the features of no-code tools like Webflow and Framer. I'm not your average no-code developer I don't just drag and drop elements. I leverage custom code to push the boundaries of what no-code tools can achieve, creating unique and innovative web experiences.</p>
        {/if}
      </div>

      <!-- tool icons -->
      <div use:reveal data-reveal class="mt-10 flex flex-wrap items-center gap-[10px]">
        {#if isDesign}
          <Figma/> <Framer/> <Webflow/> <Wordpress/>
        {:else}
          <Supabase/> <Svlte/> <Next/> <Typescript/> <Figma/> <Framer/> <Node/> <Github2/> <Webflow/> <Wordpress/> <Mongodb/> <Firebase/> <Docker/> <VsCode/>
        {/if}
      </div>

      <!-- actions -->
      <div use:reveal data-reveal class="mt-10 flex flex-wrap items-center gap-3">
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
        {#if !isDesign}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://docs.google.com/document/d/1mmzcDGl5LxWBnvOTtY5RSCFmaanbn6sv"
            class="u-link ml-2 inline-flex items-center gap-2 text-fg/80 hover:text-fg"
          >
            Resume <ExternalLink size={12} />
          </a>
        {/if}
      </div>

      <hr use:reveal data-reveal="fade" class="my-14 border-line" />

      <!-- feedback -->
      <p use:reveal data-reveal class="mb-6 font-mono text-xs uppercase tracking-[0.14em] text-muted">(Selected feedback)</p>
      <div use:reveal data-reveal="fade">
        <swiper-container
          slides-per-view={1}
          space-between={spaceBetween}
          centered-slides={true}
          autoplay={true}
        >
          <swiper-slide class="min-h-[220px] w-full">
            <p class="text-[1.25rem] leading-snug tracking-[-0.02em]">"nice work and communication was good. Looking forward to working more and seeing how we can create more material.The design of the mobile app demonstrates a solid understanding of basic UX principles and visual hierarchy. The layout is structured, and the color choices align with standard design practices."</p>
            <p class="mt-4 flex items-center gap-1 text-[.85rem] text-fg/80"> - Mark Ligonqvist, <span class="text-muted">client</span></p>
          </swiper-slide>
          <swiper-slide class="min-h-[220px] w-full">
            <p class="text-[1.25rem] leading-snug tracking-[-0.02em]">"I checked your code and well fucking done mate. This is what i wanted. Code well structured."</p>
            <p class="mt-4 flex items-center gap-1 text-[.85rem] text-fg/80"> - Furkan Boran, <span class="text-muted">Colleague</span></p>
          </swiper-slide>
          <swiper-slide class="min-h-[220px] w-full">
            <p class="text-[1.25rem] leading-snug tracking-[-0.02em]">"The website looks great, I'm honestly very happy with the website, this guy deserves a 10/5 rating"</p>
            <p class="mt-4 flex items-center gap-1 text-[.85rem] text-fg/80"> - Contractor Lead Flow, <span class="text-muted">Client</span></p>
          </swiper-slide>
          <swiper-slide class="min-h-[220px] w-full">
            <p class="text-[1.25rem] leading-snug tracking-[-0.02em]">"Thanks for your work here, I would say I am happy with the output."</p>
            <p class="mt-4 flex items-center gap-1 text-[.85rem] text-fg/80"> - Mike, <span class="text-muted">Client</span></p>
          </swiper-slide>
        </swiper-container>
      </div>
    </div>
  </div>
</section>
