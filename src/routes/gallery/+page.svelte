<script lang='ts'>
  import Navbar from "$lib/components/navbar.svelte";
  import Gallery from "../../lib/components/gallery.svelte";
</script>

<div class="relative min-h-screen w-full bg-bg font-inter text-fg">
  <div class="relative z-10 mx-auto flex flex-col items-center justify-start md:max-w-[1350px]">
    <Navbar />
    <Gallery/>
  </div>
</div>
