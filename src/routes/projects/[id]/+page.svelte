<script lang="ts">
  import "../../../app.css";
  import { page } from "$app/stores";
  import Navbar from "$lib/components/navbar.svelte";
  import {
    designProjects,
    devProjects,
    landingPageProjects,
    linkify,
    type DesignProject,
    type DevProject,
  } from "$lib/projectData";
  import {
    ArrowUp,
    ChevronDown,
    ExternalLink,
    MoveLeft,
  } from "@lucide/svelte";
  import { browser } from "$app/environment";

  let projectId: string;
  projectId = $page.params.id as string;
  $: isLandingPages = projectId === "landing-pages";

  type Project = DevProject & DesignProject;

  let project = [...devProjects, ...designProjects].find(
    (p) => p.name === projectId
  ) as Project;

  $: title = project?.title || project?.name || "Project Not Found";
  $: role = project?.role || "";
  $: longDescription = project?.longDescription || "";
  $: images = project?.images || [];
  $: toolsUsed = project?.toolsUsed || "";
  $: link = project?.link || project?.caseStudyLink || "";
  $: shortDescription = project?.shortDescription || "";

  let allImagesOpen = false;

  $: allLandingImages = landingPageProjects.flatMap((lp) =>
    lp.images.map((img) => ({ img, projectTitle: lp.title }))
  );

  function smoothScrollTo(elementId: string) {
    const element = document.getElementById(elementId.replace("#", ""));
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
    }
  }

  function nav_back() {
    if (browser) window.history.back();
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
</script>

<div class="relative font-inter bg-bg text-fg w-full min-h-screen">
  <div
    class="relative z-10 md:max-w-[1350px] mx-auto flex flex-col items-center justify-start"
  >
    <Navbar on:navigate={(event) => smoothScrollTo(event.detail.hash)} />

    {#if project}
      <div
        class="w-full md:p-8 !pt-[100px] md:max-w-[860px] max-w-[92vw] mx-auto"
      >
        <button
          on:click={nav_back}
          class="mb-[26px] flex h-[32px] w-fit cursor-pointer items-center gap-1 rounded-full border border-line bg-surface px-3 text-[.8rem] text-fg transition-colors hover:bg-white/10"
        >
          <MoveLeft size={12} /> Back
        </button>

        <div class="mb-7">
          <h1
            class="mb-3 text-[1.6rem] md:text-[2rem] font-medium leading-tight tracking-[-0.04em] text-fg"
          >
            {title}
          </h1>
          <p class="mb-1.5 text-base md:text-[1.05rem] text-muted tracking-[-0.02em]">
            {role}
          </p>
          <p class="mb-3 text-[.9rem] md:text-[.95rem] text-muted tracking-[-0.01em]">
            {shortDescription}
          </p>
          <p class="mb-4 text-[.85rem] text-muted tracking-[-0.01em]">
            <strong class="font-medium text-fg">Tools:</strong>
            {toolsUsed}
          </p>
          {#if link}
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              class="group inline-flex h-10 items-center gap-2 rounded-full bg-fg px-5 text-[.85rem] font-medium text-bg transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98]"
            >
              Visit Project
              <ExternalLink
                size={14}
                class="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          {/if}
        </div>

        {#if isLandingPages}
          <div class="mb-7 overflow-hidden rounded-[16px] border border-line">
            <button
              on:click={() => (allImagesOpen = !allImagesOpen)}
              class="flex w-full cursor-pointer items-center justify-between bg-surface px-5 py-3.5 text-left transition-colors hover:bg-white/10"
            >
              <span class="text-[.85rem] font-medium text-fg">
                {allImagesOpen
                  ? "Hide project images"
                  : "Click to View project images"}
              </span>
              <span
                class="inline-block text-muted transition-transform duration-300"
                style="transform: rotate({allImagesOpen ? 180 : 0}deg)"
              >
                <ChevronDown size={18} />
              </span>
            </button>

            {#if allImagesOpen}
              <div class="flex flex-col gap-4 bg-surface p-4">
                {#each allLandingImages as { img, projectTitle }}
                  <div
                    class="overflow-hidden rounded-[10px] border border-line bg-bg"
                  >
                    <img
                      srcset={img}
                      alt="{projectTitle} screenshot"
                      class="w-full object-contain"
                    />
                  </div>
                {/each}
              </div>
            {/if}
          </div>
        {/if}

        <hr class="my-[32px] border-line" />

        <div class="mb-7">
          <h2 class="mb-2 text-[1.2rem] font-semibold tracking-[-0.03em] text-fg">
            Description
          </h2>
          <p
            class="text-[.9rem] md:text-[.95rem] font-light leading-relaxed tracking-[-0.01em] text-muted"
          >
            {@html linkify(longDescription)}
          </p>
        </div>

        {#if images.length > 0 && title !== "Pet Health" && title !== "Vently"}
          <div class="mb-7">
            {#if !isLandingPages}
              <h2 class="mb-4 text-[1.2rem] font-semibold tracking-[-0.03em] text-fg">
                Project Images
              </h2>
            {/if}
            <div class="flex flex-col items-center justify-start gap-4">
              {#each images as image, index}
                <div
                  class="h-fit overflow-hidden rounded-lg border border-line bg-surface"
                >
                  {#if image}
                    <img
                      srcset={image}
                      alt="{title} screenshot {index + 1}"
                      class="object-contain transition-transform duration-300"
                    />
                  {/if}
                </div>
              {/each}
            </div>

            {#if isLandingPages}
              <hr class="my-[32px] border-line" />
              <div class="mb-7">
                <h2 class="mb-5 text-[1.2rem] font-semibold tracking-[-0.03em] text-fg">
                  Landing Pages
                </h2>

                <div
                  class="grid w-full grid-cols-1 place-items-center gap-5 md:grid-cols-2 lg:grid-cols-3"
                >
                  {#each landingPageProjects as lp (lp.slug)}
                    <a
                      href={lp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      class="relative h-[300px] w-full overflow-hidden rounded-[20px] border border-line bg-surface p-[8px] md:h-[230px]"
                    >
                      <img
                        srcset={lp.img}
                        alt={lp.title}
                        class="w-full rounded-[10px] object-contain"
                      />
                      <div
                        class="absolute bottom-0 left-0 w-full bg-surface px-3 py-2 text-fg"
                      >
                        <p class="text-[.8rem] font-semibold">{lp.title}</p>
                        <p class="text-[.7rem] text-muted">
                          {lp.shortDescription}
                        </p>
                        <div class="mt-1 flex flex-wrap gap-1">
                          {#each lp.toolsUsed.split(",") as tool (tool)}
                            <span
                              class="rounded-full bg-white/10 px-2 py-[2px] text-[10px] text-fg"
                            >
                              {tool.trim()}
                            </span>
                          {/each}
                        </div>
                      </div>
                    </a>
                  {/each}
                </div>
              </div>
            {/if}
          </div>
        {:else}
          <div class="mb-7">
            <h2 class="mb-4 text-[1.2rem] font-semibold tracking-[-0.03em] text-fg">
              Project Images
            </h2>
            <div
              class="grid grid-cols-1 place-items-start gap-4 md:grid-cols-4"
            >
              {#each images as image, index}
                <img
                  srcset={image}
                  alt="{title} screenshot {index + 1}"
                  class="rounded-3xl border border-line transition-transform duration-300"
                />
              {/each}
            </div>
          </div>
        {/if}
      </div>
    {:else}
      <div class="w-full p-8 pt-[120px] text-center">
        <h1 class="mb-3 text-[1.8rem] font-semibold text-fg">Project Not Found</h1>
        <p class="text-base font-light text-muted">
          The project "{projectId}" could not be found.
        </p>
      </div>
    {/if}
  </div>

  <button
    on:click={scrollToTop}
    aria-label="Scroll to top"
    class="fixed bottom-4 right-4 z-[1000] cursor-pointer rounded-full border border-line bg-surface p-1.5 text-fg shadow-xl transition-colors hover:bg-white/10"
  >
    <ArrowUp size={18} />
  </button>
</div>