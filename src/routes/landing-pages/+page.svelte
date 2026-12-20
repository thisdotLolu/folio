<script lang='ts'>
  import { browser } from "$app/environment";
  import Navbar from "$lib/components/navbar.svelte";
  import Project from "$lib/components/project.svelte";
  import { landingPageProjects } from "$lib/projectData";
  import { reveal } from "$lib/actions/reveal";
  import { slide } from "svelte/transition";
  import { ChevronDown, MoveLeft, ArrowUp } from "@lucide/svelte";
  import "../../app.css";

  let allImagesOpen = false;

  $: allLandingImages = landingPageProjects.flatMap((lp) =>
    lp.images.map((img) => ({ img, projectTitle: lp.title }))
  );

  function nav_back() {
    if (browser) window.history.back();
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
</script>

<div class="relative min-h-screen w-full bg-bg font-inter text-fg">
  <div class="relative z-10 mx-auto flex flex-col items-center justify-start md:max-w-[1400px]">
    <Navbar />

    <div class="mx-auto w-full max-w-[94vw] !pt-[110px] md:max-w-[1300px]">

      <!-- Back button -->
      <button
        on:click={nav_back}
        use:reveal
        data-reveal
        class="group mb-10 flex h-[36px] w-fit cursor-pointer items-center gap-2 rounded-full border border-line px-4 text-sm transition-colors duration-300 hover:bg-fg hover:text-bg"
      >
        <MoveLeft size={12} class="transition-transform duration-300 group-hover:-translate-x-1" /> Back
      </button>

      <!-- Title + description -->
      <div class="mb-10">
        <h1
          use:reveal
          data-reveal
          style="--d:.05s"
          class="text-[clamp(2.4rem,7vw,5.5rem)] font-medium leading-none tracking-[-0.05em]"
        >
          Landing <span class="text-muted">Pages</span>
        </h1>
        <p use:reveal data-reveal style="--d:.15s" class="mt-6 text-xl tracking-[-0.02em] text-fg/80">
          Designer & Developer
        </p>
        <p use:reveal data-reveal style="--d:.2s" class="mt-2 max-w-[560px] text-lg tracking-[-0.01em] text-muted">
          Landing pages for various startups and companies.
        </p>
        <p use:reveal data-reveal style="--d:.25s" class="mt-6 font-mono text-xs uppercase tracking-[0.1em] text-muted">
          Tools: Figma, Framer, Webflow
        </p>
      </div>

      <hr class="my-[40px] border-line" />

      <!-- Grid -->
      <div class="mb-12 grid w-full grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-20 lg:gap-x-8">
        {#each landingPageProjects as lp, i (lp.slug)}
          <Project
            index={i}
            href={lp.link}
            external
            img={lp.img}
            title={lp.title}
            shortDescription={lp.shortDescription}
            toolsUsed={lp.toolsUsed}
          />
        {/each}
      </div>

      <!-- Collapsible images accordion -->
      <div use:reveal data-reveal class="mb-8 overflow-hidden rounded-2xl border border-line">
        <button
          on:click={() => (allImagesOpen = !allImagesOpen)}
          aria-expanded={allImagesOpen}
          class="flex w-full cursor-pointer items-center justify-between bg-surface px-5 py-4 text-left transition-colors hover:bg-[#292929]"
        >
          <span class="text-sm font-medium">
            {allImagesOpen ? 'Hide project images' : 'Click to view project images'}
          </span>
          <span
            class="inline-block text-muted transition-transform duration-500"
            style="transform: rotate({allImagesOpen ? 180 : 0}deg)"
          >
            <ChevronDown />
          </span>
        </button>

        {#if allImagesOpen}
          <div transition:slide={{ duration: 500 }} class="flex flex-col gap-4 bg-surface p-4">
            {#each allLandingImages as { img, projectTitle }}
              <div class="overflow-hidden rounded-xl">
                <img
                  srcset={img}
                  alt="{projectTitle} screenshot"
                  loading="lazy"
                  class="w-full object-contain"
                />
              </div>
            {/each}
          </div>
        {/if}
      </div>

      <hr class="my-[40px] border-line" />

      <!-- Description -->
      <div use:reveal data-reveal class="mb-24 grid gap-6 md:grid-cols-12">
        <h2 class="font-mono text-xs uppercase tracking-[0.14em] text-muted md:col-span-3">(Description)</h2>
        <p class="text-[1.15rem] font-light leading-relaxed tracking-[-0.01em] text-fg/80 md:col-span-8">
          Designed and developed landing pages for various startups and companies, focusing on clear messaging, compelling visuals, and conversion optimization. Each landing page was tailored to the specific brand and target audience, utilizing best practices in UX/UI design to drive engagement and achieve business goals.
        </p>
      </div>
    </div>
  </div>

  <!-- Scroll to top -->
  <button
    on:click={scrollToTop}
    aria-label="Scroll to top"
    class="fixed bottom-4 right-4 z-[40] cursor-pointer rounded-full bg-fg p-2 text-bg shadow-xl transition-transform duration-300 hover:-translate-y-1"
  >
    <ArrowUp />
  </button>
</div>
