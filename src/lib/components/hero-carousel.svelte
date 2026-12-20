<script lang="ts">
  import { designProjects, landingPageProjects } from '$lib/projectData';
  import { reveal } from '$lib/actions/reveal';
  import { carouselData } from '$lib/dumpData';

  // Accepts plain image strings or project objects ({ images } or { img })
  const toImages = (p: any): string[] => {
    if (typeof p === 'string') return [p];
    if (Array.isArray(p?.images)) return p.images;
    if (p?.img) return [p.img];
    return [];
  };

  const allImages: string[] = [...carouselData,...designProjects,...landingPageProjects]
    .flatMap(toImages)
    .filter((src, i, arr) => src && arr.indexOf(src) === i);

  /**
   * Pass the same image list your gallery uses:  <HeroCarousel images={galleryImages} />
   * With no prop it falls back to carouselData + landing-page + design images.
   */
  export let images: string[] = [];

  $: pool = (images.length ? images : allImages);
</script>

{#if pool.length}
  <div use:reveal={{ threshold: 0.05 }} data-reveal="fade" class="carousel" aria-label="Selected visuals">
    <div class="track" style="--dur: {pool.length * 6}s">
      {#each [0, 1] as copy (copy)}
        <ul class="group-set" aria-hidden={copy === 1 ? 'true' : undefined}>
          {#each pool as img}
            <li class="tile">
              <!-- eager: widths come from each image's own aspect ratio, so lazy-loading would make the track jump -->
              <img srcset={img} alt="" loading="eager" decoding="async" draggable="false" />
            </li>
          {/each}
        </ul>
      {/each}
    </div>
  </div>
{/if}

<style>
  .carousel {
    /* full-bleed even when the parent is narrower than the viewport */
    width: 100vw;
    margin-inline: calc(50% - 50vw);
    overflow: hidden;
    -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
    mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
  }

  .track {
    display: flex;
    width: max-content;
    animation: marquee var(--dur, 80s) linear infinite;
  }
  .carousel:hover .track {
    animation-play-state: paused;
  }

  .group-set {
    display: flex;
    align-items: stretch; /* every tile on the same line */
    flex-shrink: 0;
    gap: 16px;
    padding-right: 16px;
    margin: 0;
    list-style: none;
  }

  /* Same height for every tile; width follows each image's aspect ratio, nothing is cropped */
  .tile {
    flex-shrink: 0;
    height: 260px;
    overflow: hidden;
    border-radius: 12px;
  }
  .tile img {
    display: block;
    height: 100%;
    width: auto;
    transition: transform 1s var(--ease);
  }
  .tile:hover img {
    transform: scale(1.06);
  }

  @media (min-width: 768px) {
    .tile {
      height: 380px;
    }
  }

  @keyframes marquee {
    to {
      transform: translateX(-50%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .track {
      animation: none;
    }
    .carousel {
      overflow-x: auto;
      -webkit-mask-image: none;
      mask-image: none;
    }
  }
</style>