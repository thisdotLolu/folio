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
  export let skill;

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


  <div class="font-inter w-full mt-[60px] md:px-10 px-4 md:flex-row flex-col flex items-start justify-between pt-[50px]">
      <div class='md:w-[70%] w-full'>
        <div class="w-fit p-[3px] border border-dashed border-[#b1b6bf] text-[#838486] text-[.7rem] rounded-full flex items-center gap-1">
          <span class='bg-green-500 h-[5px] w-[5px] rounded-[100%]'></span>
          Always online ;)
        </div>
        <span
        style="--d: 0.2s"
        class='reveal inline-block font-regular md:tracking-[-3px] leading-[55px] tracking-tighter text-[2.4rem] md:text-[2.7rem] font-fraunces font-light'>Hi there,  <span class='text-[#838486]'>I'm Lolu.</span></span>
        {#if skill?.toLowerCase() === 'design'}
         <div
        style="--d: 0.4s"
        class="reveal mb-[5px] md:mb-[20px] md:leading-[55px] leading-[45px] tracking-tighter md:tracking-[-3px] text-[2.5rem] md:text-[2.7rem] font-fraunces font-light">
        <span class='text-[#838486] inline-flex items-center font-fraunces font-light'>Product Designer <span class="icon-stack"><DesignerSpan/></span> </span> focused on crafting and delivering <span class="text-[#ccd0d8] bg-[#000] shadow">intuitive</span> user experiences
        </div>
        {:else}
         <div
        style="--d: 0.4s"
        class="reveal mb-[5px] md:mb-[20px] md:leading-[55px] leading-[45px] tracking-tighter md:tracking-[-3px] text-[2.5rem] md:text-[3rem] font-fraunces font-light">
          a <span class='text-[#838486] inline-flex items-center'>Developer <span class="icon-stack"><Span/></span> </span> and <span class='text-[#838486] inline-flex items-center font-fraunces font-light'>Designer <span class="icon-stack"><DesignerSpan/></span> </span> focused on delivering <span class="text-[#ccd0d8] bg-[#000] shadow-md px-2">exceptional</span> and  <span class='text-[#ccd0d8] bg-[#000] shadow-md px-2'>complex software</span>
        </div>
        {/if}

         {#if skill === 'dev'}
        <p
        style="--d: 0.6s"
        class='reveal text-[#565656] mt-[20px] md:mt-[10px] font-light'>i've gathered over 5 years of experience in software development and UI/UX design across a broad range of industries, I solve product and business problems using tools such as Figma, no-code web and e-commerce store builders, TypeScript, React/Next.js, React Native, SvelteKit, Node.js, and various databases.
         <span class='inline-flex flex-wrap gap-1 mt-3 text-[.9rem] items-center'> I most recently worked as a Design Engineer at &nbsp; <span> <Odysee/> </span> <a class=' font-bold hover:underline' target="_blank" href='https://odysee.com/'>Odysee</a>, one of the largest decentralized video-sharing platform.</span>
      </p>
       {:else if skill?.toLowerCase() === 'design'}
        <p
        style="--d: 0.6s"
        class='reveal text-[#565656] mt-[20px] md:mt-[10px] font-light'>i've gathered over 5 years of experience in product design across a broad range of industries, I've designed and built complex design systems, designed complex software user interfaces to solve sophisticated product and business problems using tools such as Figma, no-code web and e-commerce store builders.
         <span class='inline-flex flex-wrap gap-1 mt-3 text-[.9rem] items-center'> I most recently worked as a Design Engineer at &nbsp; <span> <Odysee/> </span> <a class=' font-bold hover:underline' target="_blank" href='https://odysee.com/'>Odysee</a>, one of the largest decentralized video-sharing platform.</span>
      </p>
      {/if}
        <div
        style="--d: 0.8s"
        class="reveal mt-[30px] w-full flex flex-row items-center">
        <a
        target="_blank"
        href='mailto:davidebe63@gmail.com'
        class='gap-1 text-[#fff] bg-[#000] w-fit p-[10px] h-[45px] rounded-[15px] flex items-center justify-center px-[20px]'>
          Send an email
          <Mail
          size={14}
          />
        </a>
        <a
        target="_blank"
        href='https://calendar.app.google/4PWEEC1grsbukDpe9'
        class='text-[#000] w-fit p-[10px] ml-[30px]  h-[45px] rounded-[15px] flex items-center justify-center border border-gray-400'>
          Book a Call <ArrowUpRight size={15}/>
        </a>
        </div>
      </div>

      <div class="flex gap-4 my-[20px] md:mt-0 mt-[50px] font-fraunces font-light!">
        <div class="flex flex-col items-start justify-center gap-2">
          {#each links.slice(0,5) as item, index (item.name)}
          <a
            class="icon-link group text-[1.4rem] flex items-center gap-1 text-[#181b21] hover:text-primary transition-colors duration-300 relative overflow-hidden"
            href={item.link}
            target="_blank"
            style="--d: {1 + index * 0.09}s; --sx: 70px; --sy: {(2 - index) * 55}px; --rot: {index % 2 ? 12 : -12}deg;"
          >
          {#if typeof item.logo === 'string'}
          <img
          class='icon-wrap h-[32px] w-[32px]'
          src={item.logo}
          alt='logo'
          />
          {:else}
          <span class="icon-wrap w-fit h-fit">
            <svelte:component this={item.logo} />
          </span>
          {/if}

            <span class="relative">
              <span class="relative z-1 tracking-[-1px]">{item.name}</span>
              <span
                class="absolute left-0 bottom-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"
              ></span>
            </span>
            <ArrowUpRight
              size={14}
              class="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-[#7a8293]"
            />
          </a>
        {/each}
        </div>
        <div class="flex flex-col items-start justify-start gap-2">
          {#each links.slice(5,10) as item, index (item.name)}
          <a
            class="icon-link group text-[1.4rem] flex items-center gap-1 text-[#181b21] hover:text-primary transition-colors duration-300 relative overflow-hidden"
            href={item.link}
            target="_blank"
            style="--d: {1 + (index + 5) * 0.09}s; --sx: -70px; --sy: {(2 - index) * 55}px; --rot: {index % 2 ? -12 : 12}deg;"
          >
          {#if typeof item.logo === 'string'}
          <img
          class='icon-wrap h-[32px] w-[32px]'
          src={item.logo}
          alt='logo'
          />
          {:else}
          <span class="icon-wrap w-fit h-fit">
            <svelte:component this={item.logo} />
          </span>
          {/if}

            <span class="relative">
              <span class="relative z-1 tracking-[-1px]">{item.name}</span>
              <span
                class="absolute left-0 bottom-0 w-0 h-[2px] bg-primary transition-all duration-300 group-hover:w-full"
              ></span>
            </span>
            <ArrowUpRight
            size={14}
              class="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-[#7a8293]"
            />
          </a>
        {/each}
        </div>
      </div>

  </div>

<style>
  /* ---------- Text: wipes in left to right from a mask ---------- */
  .reveal {
    clip-path: inset(-0.2em 100% -0.2em 0);
    transform: translateX(-10px);
    opacity: 0;
    animation: reveal 0.9s cubic-bezier(0.65, 0, 0.35, 1) forwards;
    animation-delay: var(--d, 0s);
  }
  @keyframes reveal {
    to {
      clip-path: inset(-0.2em -0.2em -0.2em 0);
      transform: translateX(0);
      opacity: 1;
    }
  }

  /* ---------- Right-hand social links: spread in with overshoot ---------- */
  .icon-link {
    opacity: 0;
    transform: translate(var(--sx), var(--sy)) scale(0.5) rotate(var(--rot));
    animation: spread 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    animation-delay: var(--d, 0s);
  }
  @keyframes spread {
    to {
      opacity: 1;
      transform: translate(0, 0) scale(1) rotate(0deg);
    }
  }

  .icon-wrap {
    display: inline-block;
  }
  .icon-link:hover .icon-wrap {
    animation: hop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  @keyframes hop {
    0%   { transform: translateY(0) scale(1); }
    35%  { transform: translateY(-6px) scale(1.12) rotate(-6deg); }
    70%  { transform: translateY(1px) scale(0.97) rotate(3deg); }
    100% { transform: translateY(0) scale(1); }
  }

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
    .reveal, .icon-link {
      animation: none;
      opacity: 1;
      clip-path: none;
      transform: none;
    }
    :global(.icon-stack > * > *) {
      animation: none;
      opacity: 1;
      translate: 0 0;
    }
  }
</style>
