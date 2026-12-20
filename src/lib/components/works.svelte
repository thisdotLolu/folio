<script lang='ts'>
  import { designProjects, devProjects } from "$lib/projectData";
  import Project from "./project.svelte";
  import { reveal } from "$lib/actions/reveal";

  export let activeTab;
  export let skill;

  $: isDesign = skill?.toLowerCase() === 'design';
  $: showDev = activeTab === 'Development' && !isDesign;
  $: showDesign = !showDev && (activeTab === 'Design' || isDesign);
  $: list = showDev ? devProjects.slice(0, 11) : showDesign ? designProjects : [];

  const linkFor = (p: any) =>
    showDesign && p.name === 'landing-pages' ? '../landing-pages' : p.name;
</script>

<div class="font-inter mt-[20px] w-full pb-[20px]">
  <div use:reveal data-reveal class="mb-10 flex items-end justify-between border-b border-line pb-6 md:mb-16">
    <h2 class="text-[clamp(2rem,5vw,4rem)] font-medium leading-none tracking-[-0.045em]">
      Selected <span class="text-muted">Works</span>
    </h2>
    <span class="font-mono text-xs text-muted">({String(list.length).padStart(2, '0')})</span>
  </div>

  <!-- {#key} replays the reveal whenever the tab changes -->
  {#key activeTab}
    <div class="grid w-full grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 md:gap-y-20 lg:gap-x-8">
      {#each list as project, i}
        <Project
          {activeTab}
          index={i}
          img={project.img}
          link={linkFor(project)}
          title={project.title}
          shortDescription={project.shortDescription}
          toolsUsed={project.toolsUsed}
        />
      {/each}
    </div>
  {/key}
</div>
