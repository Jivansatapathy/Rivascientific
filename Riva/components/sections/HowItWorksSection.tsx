"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useIsMobile } from "@/hooks/useIsMobile";
import HeadingIcon from "@/components/ui/HeadingIcon";

// Shared button className base to avoid duplication
const getButtonClassName = (isActive: boolean) => 
  `nav-link count_number_ cursor-pointer transition-all duration-300 rounded-xl flex flex-col items-center justify-center overflow-hidden ${
    isActive
      ? 'bg-[#2B4DFF] text-white shadow-lg active'
      : 'bg-white border-2 border-[#2B4DFF]/20 text-[#2B4DFF]'
  }`;

interface Step {
  number: number;
  title: string;
  icon?: React.ReactNode;
  points?: Array<{
    title: string;
    description: string;
  }>;
}

interface HowItWorksSectionProps {
  data?: {
    title?: string;
    subtitle?: string;
    steps?: Step[];
  };
}

const defaultSteps = [
  {
    number: 1,
    title: "Pre-Production & Conceptual Blueprint",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="currentColor" width="100%" height="100%" style={{ maxWidth: '100%', maxHeight: '100%' }}>
        <g><g><g><path d="m52.77 44.91c-.04 0-.07 0-.11-.01-.27-.06-.43-.32-.38-.59.3-1.37.45-2.8.45-4.27 0-11.5-9.36-20.86-20.86-20.86s-20.87 9.35-20.87 20.85c0 1.47.15 2.91.45 4.27.06.27-.11.53-.38.59s-.53-.11-.59-.38c-.31-1.44-.47-2.95-.47-4.49 0-12.04 9.81-21.84 21.86-21.84 12.04 0 21.84 9.8 21.84 21.84 0 1.54-.16 3.05-.47 4.49-.04.24-.25.4-.47.4z"></path></g><g><path d="m63.51 44.91h-10.74c-.27 0-.49-.22-.49-.49s.22-.49.49-.49h10.25v-7.6l-5.15-2.01c-.12-.05-.22-.15-.28-.27l-3.3-7.95c-.05-.13-.05-.27.01-.39l2.21-4.91-5.56-5.52-4.79 2.41c-.13.06-.28.07-.41.01l-7.92-3.37c-.14-.06-.24-.17-.28-.31l-1.48-5.08h-8.03l-1.59 5.11c-.04.14-.15.25-.28.31l-8.34 3.43c-.14.06-.3.05-.43-.03l-4.54-2.59-5.72 5.54 2.58 5c.07.13.07.28.02.42l-3.37 7.88c-.05.13-.16.22-.29.27l-5.09 1.84v7.79h9.98c.27 0 .49.22.49.49s-.22.49-.49.49h-10.48c-.27.02-.49-.2-.49-.48v-8.63c0-.21.13-.39.32-.46l5.21-1.89 3.19-7.47-2.65-5.12c-.1-.19-.06-.43.1-.58l6.25-6.05c.16-.15.4-.18.59-.07l4.66 2.65 7.91-3.25 1.62-5.24c.06-.21.25-.35.47-.35h8.76c.22 0 .41.14.47.35l1.52 5.21 7.5 3.19 4.9-2.47c.19-.1.42-.06.57.09l6.05 6.01c.15.14.19.36.1.55l-2.27 5.02 3.14 7.56 5.26 2.06c.21.08.33.26.33.46v8.43c0 .28-.22.5-.49.5z"></path></g></g><g><g><g><path d="m46.57 51.98h-29.24c-1.17 0-2.13-.95-2.13-2.13v-7.18c0-.8.15-1.56.44-2.26.66-1.62 1.65-3.13 3.18-4.9.09-.11.23-.17.37-.17h25.59c.14 0 .28.06.37.17 1.51 1.77 2.57 3.49 3.16 5.13.25.7.38 1.48.38 2.31v6.89c.01 1.19-.94 2.14-2.12 2.14zm-27.15-15.65c-1.38 1.61-2.27 2.99-2.87 4.45-.24.58-.36 1.22-.36 1.89v7.18c0 .63.51 1.14 1.14 1.14h29.24c.63 0 1.14-.51 1.14-1.14v-6.89c0-.72-.11-1.39-.32-1.98-.53-1.47-1.48-3.03-2.84-4.65z"></path></g><g><path d="m47.21 36.33h-2.4c-.22 0-.42-.15-.48-.36l-1.07-3.97c-.01-.02-.01-.04-.02-.06l-1.17-4.35c-.18-.65-.77-1.11-1.45-1.11h-17.27c-.68 0-1.27.46-1.45 1.11l-1.14 4.28c0 .07-.02.13-.05.19l-1.04 3.9c-.06.22-.25.37-.48.37h-2.4c-1.37 0-2.49-1.12-2.49-2.49s1.12-2.49 2.49-2.49h3.09l1.07-4.01c.29-1.08 1.28-1.84 2.4-1.84h17.27c1.12 0 2.1.75 2.4 1.84l1.08 4.02h3.1c1.37 0 2.49 1.12 2.49 2.49s-1.11 2.48-2.48 2.48zm-2.03-.98h2.02c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5h-2.84zm-28.39-3.01c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h2.02l.8-3.01h-2.82z"></path></g><g><path d="m42.92 29.19h-21.81c-.27 0-.49-.22-.49-.49s.22-.49.49-.49h21.82c.27 0 .49.22.49.49s-.23.49-.5.49z"></path></g><g><path d="m22.26 43.49c-.09 0-.18-.01-.27-.03l-6.29-1.34c-.27-.06-.44-.32-.38-.58.06-.27.32-.44.58-.38l6.29 1.34c.13.03.22-.03.27-.07.04-.04.11-.12.1-.26l-.16-1.77c-.04-.4-.34-.74-.74-.82l-4.4-.86c-.27-.05-.44-.31-.39-.58s.31-.44.58-.39l4.4.86c.83.16 1.46.86 1.53 1.7l.16 1.78c.04.41-.12.81-.43 1.08-.24.21-.54.32-.85.32z"></path></g><g><path d="m41.65 43.55c-.31 0-.61-.11-.85-.33-.31-.28-.46-.67-.42-1.08l.16-1.77c.07-.84.7-1.54 1.53-1.7l4.45-.86c.27-.06.53.12.58.39s-.12.52-.39.58l-4.45.86c-.4.08-.71.41-.74.82l-.16 1.78c-.01.14.06.22.1.26s.13.1.27.07l6.27-1.33c.26-.06.53.11.58.38.06.27-.11.53-.38.58l-6.27 1.33c-.09.01-.19.02-.28.02z"></path></g><g><path d="m22.4 56.04h-4.15c-.99 0-1.79-.8-1.79-1.79v-2.81c0-.27.22-.49.49-.49s.49.22.49.49v2.81c0 .45.36.81.81.81h4.15c.45 0 .81-.36.81-.81v-2.76c0-.27.22-.49.49-.49s.49.22.49.49v2.76c0 .99-.8 1.79-1.79 1.79z"></path></g><g><path d="m45.71 56.04h-4.15c-.99 0-1.79-.81-1.79-1.8v-2.76c0-.27.22-.49.49-.49s.49.22.49.49v2.76c0 .45.36.81.8.81h4.15c.45 0 .81-.36.81-.81v-2.82c0-.27.22-.49.49-.49s.49.22.49.49v2.82c.01 1-.79 1.8-1.78 1.8z"></path></g><g><path d="m42.14 51.98c-.17 0-.34-.09-.43-.25l-1.57-2.76c-.36-.63-1.03-1.02-1.76-1.02h-12.63c-.67 0-1.29.32-1.67.86l-2.06 2.95c-.16.22-.46.28-.69.12-.22-.16-.28-.46-.12-.69l2.06-2.95c.56-.8 1.49-1.29 2.48-1.29h12.62c1.08 0 2.09.58 2.62 1.51l1.57 2.76c.13.24.05.54-.18.67-.08.07-.16.09-.24.09z"></path></g><g><path d="m19.42 49.79c-1.1 0-1.99-.89-1.99-1.99s.89-1.99 1.99-1.99 1.99.89 1.99 1.99c.01 1.1-.89 1.99-1.99 1.99zm0-3c-.56 0-1.01.45-1.01 1.01s.45 1.01 1.01 1.01 1.01-.45 1.01-1.01-.45-1.01-1.01-1.01z"></path></g><g><path d="m44.48 49.79c-1.1 0-1.99-.89-1.99-1.99s.89-1.99 1.99-1.99 1.99.89 1.99 1.99-.89 1.99-1.99 1.99zm0-3c-.56 0-1.01.45-1.01 1.01s.45 1.01 1.01 1.01 1.01-.45 1.01-1.01-.45-1.01-1.01-1.01z"></path></g></g><g><g><path d="m37.51 42.98h-11.02c-.27 0-.49-.22-.49-.49s.22-.49.49-.49h11.02c.27 0 .49.22.49.49s-.22.49-.49.49z"></path></g></g><g><g><path d="m37.51 45.8h-11.02c-.27 0-.49-.22-.49-.49s.22-.49.49-.49h11.02c.27 0 .49.22.49.49s-.22.49-.49.49z"></path></g></g></g></g></svg>
    ),
    points: [
      { title: "Define The Game Vision", description: "This stage aligns the creative intent, core gameplay philosophy, target audience, platform, and competitive positioning. It ensures the experience is purposeful rather than experimental chaos." },
      { title: "Build Game Mechanics & Systems Outline", description: "We translate ideas into systems—combat logic, progression loops, monetization styling, character abilities, worlds, and engagement hooks." },
      { title: "Create Technical Architecture", description: "Choosing the right tech stack, engine (Unity, Unreal, Godot), backend, multiplayer framework, analytics, and deployment infrastructure ensures scalability from prototype to live ops." },
      { title: "Develop A Project Budget", description: "This step ensure a comprehensive approach to delivering IT solutions, addressing both the technical and user aspects of the project." },
    ]
  },
  {
    number: 2,
    title: "Production & Game Build Execution",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 68 68" fill="currentColor" width="100%" height="100%" style={{ maxWidth: '100%', maxHeight: '100%' }}>
        <g><path d="m3.5395591 33.316124c.2439575.5980225.7979739.9700317 1.44397.9700317h7.0219727v30h-7.3429566c-.276001 0-.5.223999-.5.5 0 .2769775.223999.4999695.5.4999695h7.8429565 43.0130005 7.8410034c.2770386 0 .5-.2229919.5-.4999695 0-.276001-.2229614-.5-.5-.5h-7.3410034v-30h6.9980469c.6459961 0 1.1999512-.3720093 1.4439697-.9700317.2449951-.598999.1099854-1.2519531-.3519897-1.7059937l-16.4199839-16.1019897c-.1950073-.1939697-.5109863-.1879883-.7070313.007019-.1929932.1970215-.1889648.5139771.0079956.7069702l16.4190063 16.1020508c.25.2449951.1600342.5319824.1270142.6139526-.0339966.0809937-.1699829.3480225-.5189819.3480225h-7.4980469c-.2769775 0-.5.223999-.5.5v30.5h-42.0129995v-30.5c0-.276001-.223999-.5-.5-.5h-7.5219726c-.3480225 0-.4849854-.2670288-.5180054-.3480225-.0339966-.0819702-.1240234-.3689575.1259766-.6129761l29.0160513-28.4539794c.2160034-.2120361.5689697-.2130127.7859497 0l9.2020264 9.0229492c.1970215.1950073.5130005.1890259.7070313-.006958.1929932-.1970215.1889648-.5140381-.0080566-.7070313l-9.1999512-9.0230103c-.6040039-.5910034-1.5840454-.5910034-2.1860352 0l-15.9869996 15.6760255v-12.4370117c0-.8609619-.7000122-1.5609741-1.5620108-1.5609741h-6.8099975c-.8619995 0-1.5619507.7000122-1.5619507 1.5609741v3.757019c0 .276001.223999.5.5.5.2769775 0 .5-.223999.5-.5v-3.757019c0-.30896.2519531-.5609741.5619507-.5609741h6.8099976c.3099976 0 .5620117.2520142.5620117.5609741v13.4130249l-7.93396 7.7789917v-12.4440308c0-.2769775-.2230225-.5-.5-.5-.276001 0-.5.2230225-.5.5v13.1350098c0 .085022.0269775.1619873.0649414.2319946l-3.1619875 3.1000366c-.4609986.4530029-.5960083 1.105957-.3509522 1.7049561"></path><path d="m39.7339554 33.4194565c0 .276001.223999.5.5.5.2759399 0 .5-.223999.5-.5 0-3.5440063-2.7540283-6.4509888-6.2330322-6.7080078v-3.2189941c0-.276001-.223999-.5-.5-.5-.2769775 0-.5.223999-.5.5v3.2189941c-3.4799805.257019-6.2349854 3.1640015-6.2349854 6.7080078 0 3.5339966 2.7550049 6.4299927 6.2349854 6.6870117v11.4469604c-2.9290161-.2529907-5.2349854-2.7059937-5.2349854-5.6870117 0-.2759399-.2230225-.5-.5-.5-.276001 0-.5.2240601-.5.5 0 3.53302 2.7550049 6.4300537 6.2349854 6.6870117v3.217041c0 .2769775.2230225.5.5.5.276001 0 .5-.2230225.5-.5v-3.217041c3.4790039-.256958 6.2330322-3.1539917 6.2330322-6.6870117 0-3.5439453-2.7540283-6.4509888-6.2330322-6.7089844v-11.4459838c2.9270019.2550049 5.2330322 2.7160034 5.2330322 5.7080078m-6.2330322 5.6870117c-2.9290161-.2540283-5.2349854-2.7050171-5.2349854-5.6870117 0-2.9920044 2.3059692-5.4539795 5.2349854-5.7080078zm6.2330322 6.7599487c0 2.9810181-2.3060303 5.4330444-5.2330322 5.6870117v-11.395996c2.9270019.2550048 5.2330322 2.7160034 5.2330322 5.7089843"></path></g></svg>
    ),
    points: [
      { title: "Develop Prototypes & Wireframes", description: "Low-fidelity demos, gameplay mockups, and visual directions validate feasibility before deep production begins—ensuring clarity before full-scale development effort is invested." },
      { title: "Develop Core Gameplay Systems", description: "Gameplay mechanics, physics, level logic, progression loops, UI/UX, and character controls come alive—transforming the approved blueprint into a playable reality." },
      { title: "Create Assets & Visual Content", description: "3D models, environments, shaders, animations, VFX, sound design, voiceovers, UI art, and cinematics are crafted to give shape, texture, and emotion to the game world." },
      { title: "Integrate AI & Backend Systems", description: "NPC intelligence, procedural logic, matchmaking, multiplayer infrastructure, analytics, and cloud systems are stitched into the experience to ensure responsiveness and scalability." },
    ]
  },
  {
    number: 3,
    title: "Testing, Polish & Quality Assurance",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" width="100%" height="100%" style={{ maxWidth: '100%', maxHeight: '100%' }}>
        <g><path d="m323.622 115.35c-1.047 0-2.069-.411-2.828-1.172l-55.069-55.069c-1.011-1.01-1.406-2.483-1.035-3.863.369-1.381 1.447-2.459 2.828-2.828l75.226-20.158c1.378-.368 2.854.023 3.863 1.035 1.011 1.01 1.405 2.483 1.035 3.863l-20.156 75.228c-.37 1.381-1.447 2.459-2.828 2.828-.344.091-.69.136-1.036.136zm-47.342-56.999 45.271 45.271 16.569-61.843z"></path><path d="m150.749 417.366c-46.672 0-81.267-6.84-105.76-20.909-29.852-17.147-44.989-45.621-44.989-84.631 0-83.125 67.627-150.752 150.749-150.752 36.426 0 71.59 13.166 99.015 37.073 27.158 23.674 44.967 56.242 50.147 91.706.319 2.186-1.194 4.217-3.38 4.536-2.193.317-4.217-1.194-4.536-3.38-10.154-69.515-70.876-121.936-141.246-121.936-78.712.001-142.749 64.039-142.749 142.753 0 36.443 13.402 61.857 40.974 77.694 23.249 13.354 56.54 19.846 101.775 19.846 23.572 0 43.445-1.714 60.753-5.239 2.154-.443 4.276.957 4.719 3.122.44 2.164-.957 4.276-3.123 4.718-17.839 3.633-38.234 5.399-62.349 5.399z"></path><path d="m150.749 122.053c-34.952 0-63.512-22.041-64.583-49.457-.025-.181-.038-.366-.038-.554l-.001-1.669c-.023-12.578-.053-28.232 10.324-34.43 5.299-3.162 11.297.168 17.097 3.389 4.13 2.294 8.825 4.896 12.142 4.413 2.159-.312 5.69-4.206 8.527-7.336 4.898-5.403 9.965-10.99 16.528-10.99s11.629 5.587 16.526 10.99c2.838 3.13 6.369 7.024 8.529 7.336 3.321.472 8.012-2.12 12.142-4.413 5.799-3.221 11.794-6.555 17.096-3.389 10.38 6.198 10.351 21.855 10.328 34.436l-.002 1.663c0 .162-.01.322-.028.479-1.024 27.449-29.604 49.532-64.587 49.532zm-56.622-51.318c.005.087.008.174.008.262 0 23.741 25.396 43.056 56.614 43.056s56.615-19.314 56.615-43.056c0-.035 0-.071.001-.106l.001-.526c.018-9.996.043-23.688-6.429-27.552-1.346-.803-6.02 1.796-9.11 3.514-5.234 2.906-11.166 6.208-17.167 5.337-5.012-.722-9.045-5.171-13.315-9.881-3.554-3.92-7.582-8.363-10.6-8.363-3.019 0-7.047 4.443-10.601 8.363-4.271 4.711-8.304 9.159-13.314 9.881-6.002.866-11.933-2.432-17.167-5.337-3.093-1.719-7.772-4.312-9.111-3.514-6.469 3.863-6.444 17.552-6.425 27.546z"></path><path d="m150.749 297.047c-22.364 0-40.559-14.568-40.559-32.475s18.194-32.475 40.559-32.475c22.366 0 40.564 14.568 40.564 32.475 0 2.209-1.791 4-4 4s-4-1.791-4-4c0-13.495-14.608-24.475-32.564-24.475-17.953 0-32.559 10.979-32.559 24.475s14.605 24.475 32.559 24.475c2.209 0 4 1.791 4 4s-1.791 4-4 4z"></path><path d="m150.749 354c-22.364 0-40.559-14.568-40.559-32.475 0-2.209 1.791-4 4-4 2.208 0 4 1.791 4 4 0 13.495 14.605 24.475 32.559 24.475 17.956 0 32.564-10.979 32.564-24.475 0-13.497-14.608-24.479-32.564-24.479-2.209 0-4-1.791-4-4s1.791-4 4-4c22.366 0 40.564 14.569 40.564 32.479 0 17.907-18.198 32.475-40.564 32.475z"></path><path d="m159.175 240.865c-2.21 0-4-1.791-4-4v-22.915c0-2.209 1.79-4 4-4 2.209 0 4 1.791 4 4v22.915c0 2.209-1.791 4-4 4z"></path><path d="m142.325 240.865c-2.21 0-4-1.791-4-4v-22.915c0-2.209 1.79-4 4-4 2.209 0 4 1.791 4 4v22.915c0 2.209-1.791 4-4 4z"></path><path d="m159.175 376.147c-2.21 0-4-1.791-4-4v-22.912c0-2.209 1.79-4 4-4 2.209 0 4 1.791 4 4v22.912c0 2.209-1.791 4-4 4z"></path><path d="m142.325 376.147c-2.21 0-4-1.791-4-4v-22.912c0-2.209 1.79-4 4-4 2.209 0 4 1.791 4 4v22.912c0 2.209-1.791 4-4 4z"></path><path d="m174.635 169.074h-47.769c-18.108 0-32.84-12.341-32.84-27.511s14.731-27.511 32.84-27.511h47.769c18.109 0 32.842 12.341 32.842 27.511s-14.733 27.511-32.842 27.511zm-47.769-47.021c-13.696 0-24.84 8.753-24.84 19.511s11.144 19.511 24.84 19.511h47.769c13.698 0 24.842-8.753 24.842-19.511s-11.144-19.511-24.842-19.511z"></path><path d="m420.878 227.452c-51.097 0-91.122-18.935-91.122-43.106v-29.14c0-2.209 1.791-4 4-4s4 1.791 4 4v29.14c0 19.029 38.065 35.106 83.122 35.106 45.056 0 83.122-16.077 83.122-35.106v-27.134c0-2.209 1.791-4 4-4s4 1.791 4 4v27.134c0 24.172-40.025 43.106-91.122 43.106z"></path><path d="m420.878 254.585c-51.097 0-91.122-18.936-91.122-43.109v-29.137c0-2.209 1.791-4 4-4s4 1.791 4 4v29.137c0 19.031 38.065 35.109 83.122 35.109 45.056 0 83.122-16.078 83.122-35.109v-27.13c0-2.209 1.791-4 4-4s4 1.791 4 4v27.13c0 24.173-40.025 43.109-91.122 43.109z"></path><path d="m420.878 281.715c-51.097 0-91.122-18.937-91.122-43.11v-29.136c0-2.209 1.791-4 4-4s4 1.791 4 4v29.136c0 19.032 38.065 35.11 83.122 35.11 45.056 0 83.122-16.078 83.122-35.11v-27.129c0-2.209 1.791-4 4-4s4 1.791 4 4v27.129c0 24.173-40.025 43.11-91.122 43.11z"></path><path d="m420.878 308.845c-51.097 0-91.122-18.937-91.122-43.11v-29.137c0-2.209 1.791-4 4-4s4 1.791 4 4v29.137c0 19.032 38.065 35.11 83.122 35.11 45.056 0 83.122-16.078 83.122-35.11v-27.13c0-2.209 1.791-4 4-4s4 1.791 4 4v27.13c0 24.173-40.025 43.11-91.122 43.11z"></path><path d="m333.756 297.906c-2.209 0-4-1.791-4-4v-30.179c0-2.209 1.791-4 4-4s4 1.791 4 4v30.179c0 2.209-1.791 4-4 4z"></path><path d="m420.878 335.975c-13.56 0-26.595-1.336-38.738-3.971-2.159-.469-3.529-2.599-3.062-4.757.469-2.159 2.609-3.524 4.758-3.062 11.588 2.515 24.051 3.789 37.042 3.789 45.056 0 83.122-16.077 83.122-35.107v-27.133c0-2.209 1.791-4 4-4s4 1.791 4 4v27.133c0 24.173-40.025 43.108-91.122 43.108z"></path><path d="m420.878 363.107c-7.834 0-15.615-.458-23.129-1.362-2.193-.265-3.758-2.256-3.494-4.449.265-2.193 2.255-3.764 4.449-3.494 7.198.866 14.658 1.306 22.174 1.306 45.056 0 83.122-16.078 83.122-35.11v-27.13c0-2.209 1.791-4 4-4s4 1.791 4 4v27.13c0 24.173-40.025 43.109-91.122 43.109z"></path><path d="m420.878 390.237c-6.321 0-12.631-.299-18.754-.889-2.198-.212-3.81-2.166-3.598-4.365s2.159-3.817 4.365-3.598c5.869.565 11.921.852 17.986.852 45.056 0 83.122-16.078 83.122-35.11v-27.13c0-2.209 1.791-4 4-4s4 1.791 4 4v27.13c.001 24.174-40.024 43.11-91.121 43.11z"></path><path d="m420.878 417.366c-7.561 0-15.082-.427-22.356-1.269-2.194-.254-3.768-2.239-3.514-4.434s2.241-3.759 4.434-3.514c6.97.807 14.183 1.216 21.437 1.216 45.056 0 83.122-16.078 83.122-35.109v-27.13c0-2.209 1.791-4 4-4s4 1.791 4 4v27.13c-.001 24.175-40.026 43.11-91.123 43.11z"></path><path d="m420.878 198.315c-51.097 0-91.122-18.936-91.122-43.109s40.025-43.107 91.122-43.107 91.122 18.934 91.122 43.107c0 24.174-40.025 43.109-91.122 43.109zm0-78.216c-45.057 0-83.122 16.077-83.122 35.107 0 19.031 38.065 35.109 83.122 35.109 45.056 0 83.122-16.078 83.122-35.109 0-19.03-38.066-35.107-83.122-35.107z"></path><path d="m402.84 171.196c-12.36 0-22.043-7.425-22.043-16.902s9.683-16.899 22.043-16.899c2.209 0 4 1.791 4 4s-1.791 4-4 4c-7.612 0-14.043 4.075-14.043 8.899 0 4.825 6.431 8.902 14.043 8.902 7.609 0 14.038-4.077 14.038-8.902 0-2.209 1.79-4 4-4 2.208 0 4 1.791 4 4 0 9.477-9.681 16.902-22.038 16.902z"></path><path d="m438.918 171.196c-2.209 0-4-1.791-4-4s1.791-4 4-4c7.612 0 14.044-4.077 14.044-8.902 0-4.824-6.432-8.899-14.044-8.899-7.61 0-14.04 4.075-14.04 8.899 0 2.209-1.792 4-4 4-2.21 0-4-1.791-4-4 0-9.477 9.681-16.899 22.04-16.899 12.361 0 22.044 7.423 22.044 16.899 0 9.477-9.683 16.902-22.044 16.902z"></path><path d="m384.797 158.294h-15.398c-2.209 0-4-1.791-4-4s1.791-4 4-4h15.398c2.209 0 4 1.791 4 4s-1.791 4-4 4z"></path><path d="m472.357 158.294h-15.396c-2.21 0-4-1.791-4-4s1.79-4 4-4h15.396c2.209 0 4 1.791 4 4s-1.791 4-4 4z"></path><path d="m306.165 486.581c-55.329 0-100.345-45.014-100.345-100.344s45.016-100.345 100.345-100.345c55.33 0 100.344 45.015 100.344 100.345s-45.014 100.344-100.344 100.344zm0-192.688c-50.919 0-92.345 41.426-92.345 92.345s41.426 92.344 92.345 92.344 92.344-41.425 92.344-92.344-41.425-92.345-92.344-92.345z"></path><path d="m306.165 457.195c-39.126 0-70.958-31.832-70.958-70.958 0-39.125 31.832-70.955 70.958-70.955 39.125 0 70.956 31.83 70.956 70.955 0 39.126-31.831 70.958-70.956 70.958zm0-133.913c-34.715 0-62.958 28.241-62.958 62.955 0 34.715 28.243 62.958 62.958 62.958 34.714 0 62.956-28.243 62.956-62.958 0-34.714-28.242-62.955-62.956-62.955z"></path><path d="m306.163 390.237c-12.604 0-22.856-8.382-22.856-18.685 0-10.305 10.253-18.688 22.856-18.688 12.604 0 22.859 8.383 22.859 18.688 0 2.209-1.792 4-4 4-2.209 0-4-1.791-4-4 0-5.793-6.806-10.688-14.859-10.688s-14.856 4.895-14.856 10.688c0 5.792 6.804 10.685 14.856 10.685 2.209 0 4 1.791 4 4s-1.791 4-4 4z"></path><path d="m306.163 419.613c-12.604 0-22.856-8.384-22.856-18.688 0-2.209 1.791-4 4-4s4 1.791 4 4c0 5.794 6.804 10.688 14.856 10.688 8.054 0 14.859-4.895 14.859-10.688s-6.806-10.688-14.859-10.688c-2.209 0-4-1.791-4-4s1.791-4 4-4c12.604 0 22.859 8.383 22.859 18.688s-10.254 18.688-22.859 18.688z"></path><path d="m306.163 360.865c-2.209 0-4-1.791-4-4v-12.537c0-2.209 1.791-4 4-4s4 1.791 4 4v12.537c0 2.209-1.791 4-4 4z"></path><path d="m306.163 432.149c-2.209 0-4-1.791-4-4v-12.536c0-2.209 1.791-4 4-4s4 1.791 4 4v12.536c0 2.209-1.791 4-4 4z"></path><path d="m244.026 139.61c-1.024 0-2.047-.391-2.828-1.172-1.563-1.562-1.563-4.095 0-5.656l51.927-51.929c1.561-1.563 4.094-1.563 5.656 0 1.563 1.562 1.563 4.095 0 5.656l-51.927 51.929c-.78.782-1.805 1.172-2.828 1.172z"></path></g></svg>
    ),
    points: [
      { title: "Functional & Performance Testing", description: "Every feature, mechanic, and interaction is tested to ensure smooth gameplay, cross-platform stability, and optimized performance across devices and environments." },
      { title: "Bug Identification & Fixing", description: "Critical, visual, and gameplay-affecting issues are logged, prioritized, and resolved — ensuring the experience remains frustration-free and production-grade." },
      { title: "Gameplay Balancing & User Refinement", description: "Difficulty levels, combat flow, skill trees, in-game economy, onboarding, and accessibility are fine-tuned to create a fair, intuitive, and rewarding player journey." },
      { title: "Security, Compliance & Platform Certification", description: "Anti-cheat systems, data protection layers, store compliance, and technical submission standards are validated to ensure a successful release across platforms." },
    ]
  },
  {
    number: 4,
    title: "Launch, LiveOps & Continuous Evolution",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 450 450" fill="currentColor" width="100%" height="100%" style={{ maxWidth: '100%', maxHeight: '100%' }}>
        <g><path d="m397.48 173.801c25.587 67.867 9.551 145.187-42.089 197.102-71.667 72.129-189.222 72.129-260.889 0-68.516-68.978-71.947-179.209-9.364-252.36-8.528-16.226-13.813-31.613-12.053-47.191 6.213-55.347 91.876-63.044 110.698-12.702 50.436-11.591 103.28-1.391 145.649 28 33.653-11.591 74.449 5.004 78.711 42.831 1.671 14.56-2.965 29.209-10.663 44.32zm-46.168-66.195c17.8 0 32.356 14.556 32.356 32.356 0 17.893-14.556 32.449-32.356 32.449-17.893 0-32.449-14.556-32.449-32.449 0-17.801 14.555-32.356 32.449-32.356zm0 7.88c-13.627 0-24.569 10.938-24.569 24.476 0 13.627 10.938 24.569 24.569 24.569 13.538 0 24.476-10.938 24.476-24.569-.001-13.539-10.943-24.476-24.476-24.476zm-30.316-25.125c-10.938-7.044-22.622-12.978-35.044-17.613 5.747 19.098 9.733 45.987-16.502 50.804-24.289 4.356-13.72 18.822-20.676 33.098-12.147 24.849-39.404 1.947-43.48 31.893-3.338 24.938-18.911 21.231-30.222 36.716-2.316 3.151-4.173 6.769-5.653 10.476h98.644c2.227 0 3.987 1.76 3.987 3.893v119.507c0 2.133-1.76 3.893-3.987 3.893h-141.2c-2.133 0-3.893-1.76-3.893-3.893v-19.289c-12.889 4.173-27.533 4.822-40.978 4.267 5.471 7.604 11.498 14.742 18.08 21.324 68.604 68.978 181.249 68.978 249.764 0 47.653-47.933 63.787-118.858 42.649-182.364-11.96 20.951-26.147 40.422-37.733 61.653-1.578 2.782-5.471 2.689-6.862 0-17.893-32.542-57.48-79.547-53.493-115.24 1.937-17.245 11.395-31.062 26.599-39.125zm30.316 144.534c16.316-28.556 52.569-73.427 49.044-104.578-5.933-52.751-92.249-52.569-98.182 0-3.525 31.151 32.729 76.026 49.138 104.578zm-125.716 77.786c5.191 0 5.191 7.787 0 7.787-23.64 0-34.209 0-56.182 0-5.191 0-5.191-7.787 0-7.787zm0-17.058c5.191 0 5.191 7.88 0 7.88h-56.187c-5.191 0-5.191-7.88 0-7.88zm-2.413-52.013v22.342c0 2.227-1.76 3.987-3.987 3.987h-43.48c-2.133 0-3.893-1.76-3.893-3.987v-22.342h-40.978v111.627h133.32c0-24.844 0-53.96 0-111.627zm-43.48 0v18.449h35.6v-18.449zm-18.542-7.88c1.76-5.471 4.267-10.569 7.604-15.111 10.382-14.276 26.236-14.276 28.831-33.098 4.916-36.249 34.858-15.204 44.222-34.302 7.418-15.204-5.564-31.613 26.236-37.364 21.88-3.987 13.444-31.987 8.716-46.262-14.836-4.542-30.596-7.231-46.818-7.693-9.458 5.564-15.204 10.849-15.947 15.947-.836 4.916 3.244 10.382 13.444 16.782 24.476 15.391-4.636 38.751-25.311 35.693-10.756-1.667-21.88-7.418-32.542-2.596-11.68 19.933-25.124 38.662-36.249 58.964-1.484 2.689-5.378 2.689-6.862 0-4.449-8.16-9.271-16.133-14.187-23.827-15.947-2.969-32.636-10.756-47.098.929-25.867 55.164-21.6 120.898 11.218 172.164 14.924 1.018 32.356.836 46.542-4.356v-91.978c0-2.133 1.76-3.893 3.893-3.893h34.308zm193.208 26.609c.742-5.191-7.044-6.213-7.787-1.204-.742 5.004-1.947 9.733-3.618 14.556s5.747 7.511 7.418 2.502c1.858-5.192 3.156-10.383 3.987-15.854zm-218.795-52.751c-.369-5.098-8.253-4.542-7.787.649.369 5.284.929 10.569 1.667 15.853.836 5.191 8.529 3.893 7.787-1.111-.743-5.102-1.298-10.293-1.667-15.391zm154.827 115.982c-4.822 1.667-2.316 9.084 2.689 7.324 5.004-1.76 10.107-4.08 14.836-6.582 4.636-2.502.649-9.271-3.707-6.951-4.454 2.405-9.09 4.445-13.818 6.209zm32.168-19.102c-3.707 3.524 1.484 9.271 5.378 5.747 4.08-3.707 7.693-7.787 10.938-12.24 3.058-4.173-3.244-8.716-6.302-4.636-2.965 4.084-6.302 7.702-10.014 11.129zm-192.653-256.902c17.893 0 32.449 14.462 32.449 32.356s-14.556 32.356-32.449 32.356c-17.8 0-32.356-14.462-32.356-32.356s14.556-32.356 32.356-32.356zm0 7.88c-13.538 0-24.476 10.938-24.476 24.476 0 13.627 10.938 24.569 24.476 24.569s24.569-11.031 24.569-24.569-11.031-24.476-24.569-24.476zm-40.698 68.422c-6.582 7.973-12.516 16.502-17.613 25.498 11.498-3.8 23.458-.556 34.769 2.133-5.849-9.089-11.782-18.173-17.156-27.631zm96.787-59.707c3.8 18.449-2.596 35.88-11.124 52.009 10.2-1.298 18.729 2.876 28.369 4.356 10.756 1.578 36.716-10.849 20.027-21.324-13.164-8.253-18.356-16.316-17.058-24.569.836-5.098 4.173-9.92 9.733-14.556-10.014.564-20.116 1.862-29.947 4.084zm-56.089 110.698c16.409-28.556 52.569-73.427 49.138-104.578-5.933-52.476-92.342-52.569-98.182 0-3.525 31.151 32.729 76.022 49.044 104.578z"></path></g></svg>
    ),
    points: [
      { title: "Game Release & Deployment Strategy", description: "Publishing, store listing optimization, trailers, launch campaigns, and platform approvals align to ensure the game enters the market with maximum visibility and confidence." },
      { title: "Real-Time Monitoring & Support", description: "Crash reports, analytics, user sentiment, and live feedback loops help maintain stability while responding quickly to issues and player concerns." },
      { title: "Feature Enhancements & Seasonal Content", description: "New levels, events, characters, skins, expansions, and missions keep the experience fresh — sustaining engagement and fostering long-term retention." },
      { title: "Community Growth & Player Ecosystem", description: "Player reviews, forums, social platforms, and in-game behavior guide ongoing decisions — allowing the game to evolve organically through its community." },
    ]
  }
];

export default function HowItWorksSection({ data }: HowItWorksSectionProps = {}) {
  const isMobile = useIsMobile();
  const [activeStep, setActiveStep] = useState(0);
  
  const _title = data?.title || "How it Works";
  const _subtitle = data?.subtitle || "Our Process";
  // Fix: Check if steps is empty or undefined, use defaultSteps
  const steps = (data?.steps && data.steps.length > 0) ? data.steps : defaultSteps;
  
  // Ensure activeStep is within bounds
  useEffect(() => {
    if (activeStep >= steps.length && steps.length > 0) {
      setActiveStep(0);
    }
  }, [activeStep, steps.length]);

  // Auto-rotate steps every 5 seconds - ONLY on desktop
  useEffect(() => {
    if (isMobile || steps.length === 0) return; // Disable if no steps
    
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isMobile, steps.length]);

  return (
    <>
    <style>{`
      @media (min-width: 1024px) and (max-width: 1279px) {
        .how-it-works-nav-container {
          gap: 24px !important;
        }
        .how-it-works-step-card {
          width: 140px !important;
          height: 120px !important;
        }
        .how-it-works-arrow-container {
          width: 36px !important;
          height: 120px !important;
        }
        .how-it-works-arrow-container img {
          width: 36px !important;
          height: 36px !important;
        }
        .how-it-works-content-box {
          width: 100% !important;
          max-width: 100% !important;
          padding-left: 20px !important;
          padding-right: 20px !important;
          overflow: hidden !important;
          box-sizing: border-box !important;
        }
        .how-it-works-content-box .grid,
        .how-it-works-grid {
          gap: 16px !important;
        }
        .how-it-works-grid > div {
          min-width: 0;
          overflow-wrap: break-word;
        }
        .how-it-works-inner-container {
          max-width: 100% !important;
          padding-left: 20px !important;
          padding-right: 20px !important;
        }
        .how-it-works-section {
          max-width: 100% !important;
          padding-left: 20px !important;
          padding-right: 20px !important;
        }
      }
    `}</style>
    <section className="w-full bg-white md:pb-[50px] how-it-works-section overflow-hidden">
      {/* Container with max-width constraint */}
      <div className="w-full max-w-[2400px] mx-auto px-4 sm:px-5 md:px-6 lg:px-[5%] xl:px-[6%] 2xl:px-[7%] 3xl:px-[8%] overflow-hidden">
        {/* Inner container for content */}
        <div className="how-it-works-inner-container pb-10" style={{ 
          paddingTop: isMobile ? '0' : '0px',
          boxSizing: 'border-box' 
        }}>
        {/* Header */}
        <div className="text-center mb-6 md:mb-10 lg:mb-12 w-full">
          {/* Header Banner */}
          <div className="flex items-center justify-center gap-2 mb-4 md:mb-6">
            <HeadingIcon width={47} height={13} color="#2B4DFF" />
            <h4 className="text-[#2B4DFF] font-medium uppercase tracking-wide text-sm md:text-[16px] lg:text-lg px-3 py-1 bg-[#2B4DFF] text-white rounded">
              How It Works
            </h4>
            <HeadingIcon
              width={47}
              height={13}
              color="#2B4DFF"
              className="rotate-180"
            />
          </div>
          <h2 className="md:text-[32px] md:leading-[40px] lg:text-4xl xl:text-5xl font-bold text-[#0A165E] px-2 md:px-0" style={{ fontSize: isMobile ? '30px' : undefined }}>
            4 Simple Steps to Success
          </h2>
        </div>

        {/* Desktop: Steps Navigation - Container: 1290x181, 4 containers: 171x141 each, arrows centered between steps */}
        {!isMobile && (
          <div className="nav nav-tabs none mb-10 lg:mb-12 md:gap-5 lg:gap-[57px] how-it-works-nav-container flex flex-nowrap items-center justify-center pb-5" role="tablist">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                {/* Step Card - 171x141 */}
                <div className="md:w-[140px] md:h-[120px] lg:w-[175px] lg:h-[139px] how-it-works-step-card" style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  flexShrink: 0,
                  position: 'relative'
                }}>
                  <button
                    onClick={() => setActiveStep(index)}
                    className={`${getButtonClassName(activeStep === index)} md:px-4 md:py-2 lg:px-[30px] lg:py-[10px] lg:pb-[30px]`}
                    type="button"
                    role="tab"
                    id={`nav-home-${step.number}-1307028`}
                    aria-controls={`nav-home-${step.number}-1307028`}
                    aria-selected={activeStep === index}
                    style={{ 
                      width: '100%',
                      height: '100%',
                      boxSizing: 'border-box'
                    }}
                  >
                    <span className="nav-btn-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' }}>
                      <div className={`flex items-center justify-center ${
                        activeStep === index ? 'text-white' : 'text-[#2B4DFF]'
                      } md:w-[40px] md:h-[40px] lg:w-[48px] lg:h-[48px]`} style={{ maxWidth: '100%', maxHeight: '100%', overflow: 'hidden', flexShrink: 0 }}>
                        {step.icon}
                      </div>
                    </span>
                    <span className={`${
                      activeStep === index ? 'text-white' : 'text-gray-700'
                    } md:text-[16px] lg:text-[18px]`} style={{ fontWeight: 600 }}>
                      Step {step.number}
                    </span>
                  </button>
                  {/* Downward triangle pointer for active step - positioned outside button */}
                  {activeStep === index && (
                    <div style={{ 
                      position: 'absolute', 
                      bottom: '-8px', 
                      left: '50%', 
                      transform: 'translateX(-50%)',
                      zIndex: 10
                    }}>
                      <div className="w-0 h-0 border-l-[8px] border-r-[8px] border-t-[12px] border-l-transparent border-r-transparent border-t-[#2B4DFF]"></div>
                    </div>
                  )}
                </div>
                {/* Arrow between steps - centered in the middle */}
                {index < steps.length - 1 && (
                  <div className="flex items-center justify-center md:w-[36px] md:h-[120px] lg:w-[48px] lg:h-[139px] how-it-works-arrow-container" style={{ 
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Image 
                      src="/assets/servicepage/arrow.png" 
                      alt="arrow" 
                      width={48}
                      height={48}
                      unoptimized={true}
                      className="md:w-[36px] md:h-[36px] lg:w-[48px] lg:h-[48px]"
                      style={{ 
                        objectFit: 'contain', 
                        display: 'block',
                        flexShrink: 0
                      }}
                      onError={(e) => {
                        console.error('Arrow image failed to load:', e);
                      }}
                    />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Mobile: Vertical Stack Layout - Cards above selected, content below selected, remaining cards below content */}
        {isMobile && (
          <div className="flex flex-col gap-8 mb-6 w-full">
            {/* Cards above and including the selected card */}
            {steps.slice(0, activeStep + 1).map((step, index) => (
              <div key={index} className="w-full" style={{ 
                height: '141px',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                position: 'relative',
                flexShrink: 0
              }}>
                <button
                  onClick={() => setActiveStep(index)}
                  className={`nav-link count_number_ cursor-pointer transition-all duration-300 rounded-xl flex flex-col items-center justify-center overflow-hidden ${
                    activeStep === index
                      ? 'bg-[#2B4DFF] text-white shadow-lg active'
                      : 'bg-white border-2 border-[#2B4DFF]/20 text-[#2B4DFF]'
                  }`}
                  type="button"
                  role="tab"
                  id={`nav-mobile-${step.number}-1307028`}
                  aria-controls={`nav-mobile-${step.number}-1307028`}
                  aria-selected={activeStep === index}
                  style={{ 
                    width: '100%',
                    height: '100%',
                    paddingTop: '10px',
                    paddingLeft: '20px',
                    paddingRight: '20px',
                    paddingBottom: '20px',
                    boxSizing: 'border-box'
                  }}
                >
                  <span className="nav-btn-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' }}>
                    <div className={`flex items-center justify-center ${
                      activeStep === index ? 'text-white' : 'text-[#2B4DFF]'
                    }`} style={{ 
                      width: '56px', 
                      height: '56px', 
                      maxWidth: '56px', 
                      maxHeight: '56px', 
                      overflow: 'hidden', 
                      flexShrink: 0 
                    }}>
                      {step.icon}
                    </div>
                  </span>
                  <span className={`${
                    activeStep === index ? 'text-white' : 'text-gray-700'
                  }`} style={{ fontSize: '20px', fontWeight: 600 }}>
                    Step {step.number}
                  </span>
                </button>
              </div>
            ))}

            {/* Content Box - appears below selected card */}
            <div>
              {/* Content with fade animation only */}
              <motion.div
                key={activeStep}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold mb-4 px-2" style={{ textAlign: 'center', fontSize: '26px' }}>
                  <span className="text-[#2B4DFF]">Step {steps[activeStep]?.number}:</span> <span className="text-[#0A165E]">{steps[activeStep]?.title}</span>
                </h3>
                
                <div className="grid grid-cols-1 gap-4" style={{ width: '100%' }}>
                  {steps[activeStep]?.points?.map((point: { title: string; description: string }, idx: number) => (
                    <div key={idx} className="flex gap-3" style={{ alignItems: 'flex-start' }}>
                      <div className="flex-shrink-0" style={{ marginTop: '4px' }}>
                        <svg width="30" height="30" viewBox="0 0 438 268" fill="none" style={{ color: '#2B4DFF' }}>
                          <path fillRule="evenodd" clipRule="evenodd" d="M326.05 5.08269C332.45 11.184 332.664 21.3174 326.584 27.696L197.24 163.227C195.788 164.747 194.052 165.966 192.13 166.814C190.207 167.663 188.137 168.125 186.036 168.174C183.935 168.222 181.845 167.856 179.886 167.097C177.926 166.338 176.135 165.201 174.616 163.749C173.096 162.298 171.877 160.562 171.028 158.64C170.179 156.717 169.717 154.646 169.669 152.546C169.62 150.445 169.986 148.355 170.745 146.395C171.504 144.436 172.642 142.645 174.093 141.125L303.437 5.61603C306.366 2.54792 310.393 0.768281 314.633 0.668272C318.874 0.568263 322.98 2.15607 326.05 5.08269ZM5.28229 161.541C8.35241 158.615 12.459 157.027 16.6994 157.127C20.9397 157.227 24.9669 159.007 27.8956 162.075L90.9996 228.144L101.282 217.371C102.733 215.851 104.47 214.632 106.392 213.783C108.315 212.934 110.385 212.472 112.486 212.424C114.587 212.375 116.677 212.741 118.636 213.5C120.596 214.259 122.386 215.397 123.906 216.848C125.426 218.299 126.645 220.036 127.494 221.958C128.343 223.88 128.805 225.951 128.853 228.052C128.902 230.153 128.536 232.242 127.777 234.202C127.018 236.161 125.88 237.952 124.429 239.472L102.584 262.363C101.089 263.931 99.2921 265.18 97.3009 266.033C95.3096 266.886 93.1659 267.326 90.9996 267.326C88.8333 267.326 86.6896 266.886 84.6984 266.033C82.7072 265.18 80.9099 263.931 79.4156 262.363L4.74896 184.133C1.82233 181.063 0.234523 176.957 0.334532 172.716C0.43454 168.476 2.21418 164.449 5.28229 161.52V161.541Z" fill="currentColor"/>
                          <path fillRule="evenodd" clipRule="evenodd" d="M432.716 5.0826C439.116 11.1839 439.33 21.3173 433.25 27.6959L209.25 262.363C207.756 263.928 205.96 265.173 203.97 266.025C201.981 266.876 199.84 267.315 197.676 267.315C195.513 267.315 193.371 266.876 191.382 266.025C189.393 265.173 187.597 263.928 186.103 262.363L111.436 184.155C109.985 182.635 108.848 180.844 108.088 178.885C107.329 176.925 106.964 174.835 107.012 172.734C107.061 170.634 107.522 168.563 108.371 166.64C109.22 164.718 110.439 162.982 111.959 161.531C113.479 160.079 115.27 158.942 117.229 158.183C119.189 157.424 121.278 157.058 123.379 157.106C127.622 157.204 131.652 158.984 134.583 162.053L197.666 228.187L410.082 5.63727C413.01 2.56916 417.038 0.789521 421.278 0.689512C425.518 0.589503 429.625 2.17732 432.695 5.10394L432.716 5.0826Z" fill="currentColor"/>
                        </svg>
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 className="font-bold text-[#0A165E] mb-2" style={{ fontSize: '22px', lineHeight: '1.4' }}>
                          {point.title}
                        </h4>
                        <p className="text-gray-600 leading-relaxed" style={{ fontSize: '17px', lineHeight: '1.6' }}>
                          {point.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Remaining cards below content */}
            {steps.slice(activeStep + 1).map((step, index) => {
              const actualIndex = activeStep + 1 + index;
              return (
                <div key={actualIndex} className="w-full" style={{ 
                  height: '141px',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  position: 'relative',
                  flexShrink: 0
                }}>
                  <button
                    onClick={() => setActiveStep(actualIndex)}
                    className={`nav-link count_number_ cursor-pointer transition-all duration-300 rounded-xl flex flex-col items-center justify-center overflow-hidden ${
                      activeStep === actualIndex
                        ? 'bg-[#2B4DFF] text-white shadow-lg active'
                        : 'bg-white border-2 border-[#2B4DFF]/20 text-[#2B4DFF]'
                    }`}
                    type="button"
                    role="tab"
                    id={`nav-mobile-${step.number}-1307028`}
                    aria-controls={`nav-mobile-${step.number}-1307028`}
                    aria-selected={activeStep === actualIndex}
                    style={{ 
                      width: '100%',
                      height: '100%',
                      paddingTop: '10px',
                      paddingLeft: '20px',
                      paddingRight: '20px',
                      paddingBottom: '20px',
                      boxSizing: 'border-box'
                    }}
                  >
                    <span className="nav-btn-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '8px' }}>
                      <div className={`flex items-center justify-center ${
                        activeStep === actualIndex ? 'text-white' : 'text-[#2B4DFF]'
                      }`} style={{ 
                        width: '56px', 
                        height: '56px', 
                        maxWidth: '56px', 
                        maxHeight: '56px', 
                        overflow: 'hidden', 
                        flexShrink: 0 
                      }}>
                        {step.icon}
                      </div>
                    </span>
                    <span className={`${
                      activeStep === actualIndex ? 'text-white' : 'text-gray-700'
                    }`} style={{ fontSize: '20px', fontWeight: 600 }}>
                      Step {step.number}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* Desktop: Step Details Box - height: 430px, padding: 37px top, 50px left/right, 45px bottom */}
        {!isMobile && (
          <div
            className="rounded-2xl md:w-full lg:w-full how-it-works-content-box md:h-auto lg:h-[430px]"
            style={{ 
              paddingTop: '30px',
              paddingLeft: '30px',
              paddingRight: '30px',
              paddingBottom: '35px',
              boxSizing: 'border-box',
              backgroundColor: '#f6fafe',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
              margin: '0 auto'
            }}
          >
            {/* Content with fade animation only */}
            <motion.div
              key={activeStep}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="md:text-[24px] md:leading-[32px] lg:text-3xl lg:text-4xl font-bold md:mb-6 lg:mb-8" style={{ textAlign: 'center' }}>
                <span className="text-[#2B4DFF]">Step {steps[activeStep]?.number}:</span> <span className="text-[#0A165E]">{steps[activeStep]?.title}</span>
              </h3>
              
              <div className="grid grid-cols-2 md:gap-4 lg:gap-6 xl:gap-8 how-it-works-grid" style={{ width: '100%', boxSizing: 'border-box' }}>
                {steps[activeStep]?.points?.map((point: { title: string; description: string }, idx: number) => (
                  <div key={idx} className="flex gap-3 md:gap-3 lg:gap-4" style={{ alignItems: 'flex-start' }}>
                    <div className="flex-shrink-0" style={{ marginTop: '4px' }}>
                      <svg className="md:w-[20px] md:h-[20px] lg:w-[24px] lg:h-[24px]" viewBox="0 0 438 268" fill="none" style={{ color: '#2B4DFF' }}>
                        <path fillRule="evenodd" clipRule="evenodd" d="M326.05 5.08269C332.45 11.184 332.664 21.3174 326.584 27.696L197.24 163.227C195.788 164.747 194.052 165.966 192.13 166.814C190.207 167.663 188.137 168.125 186.036 168.174C183.935 168.222 181.845 167.856 179.886 167.097C177.926 166.338 176.135 165.201 174.616 163.749C173.096 162.298 171.877 160.562 171.028 158.64C170.179 156.717 169.717 154.646 169.669 152.546C169.62 150.445 169.986 148.355 170.745 146.395C171.504 144.436 172.642 142.645 174.093 141.125L303.437 5.61603C306.366 2.54792 310.393 0.768281 314.633 0.668272C318.874 0.568263 322.98 2.15607 326.05 5.08269ZM5.28229 161.541C8.35241 158.615 12.459 157.027 16.6994 157.127C20.9397 157.227 24.9669 159.007 27.8956 162.075L90.9996 228.144L101.282 217.371C102.733 215.851 104.47 214.632 106.392 213.783C108.315 212.934 110.385 212.472 112.486 212.424C114.587 212.375 116.677 212.741 118.636 213.5C120.596 214.259 122.386 215.397 123.906 216.848C125.426 218.299 126.645 220.036 127.494 221.958C128.343 223.88 128.805 225.951 128.853 228.052C128.902 230.153 128.536 232.242 127.777 234.202C127.018 236.161 125.88 237.952 124.429 239.472L102.584 262.363C101.089 263.931 99.2921 265.18 97.3009 266.033C95.3096 266.886 93.1659 267.326 90.9996 267.326C88.8333 267.326 86.6896 266.886 84.6984 266.033C82.7072 265.18 80.9099 263.931 79.4156 262.363L4.74896 184.133C1.82233 181.063 0.234523 176.957 0.334532 172.716C0.43454 168.476 2.21418 164.449 5.28229 161.52V161.541Z" fill="currentColor"/>
                        <path fillRule="evenodd" clipRule="evenodd" d="M432.716 5.0826C439.116 11.1839 439.33 21.3173 433.25 27.6959L209.25 262.363C207.756 263.928 205.96 265.173 203.97 266.025C201.981 266.876 199.84 267.315 197.676 267.315C195.513 267.315 193.371 266.876 191.382 266.025C189.393 265.173 187.597 263.928 186.103 262.363L111.436 184.155C109.985 182.635 108.848 180.844 108.088 178.885C107.329 176.925 106.964 174.835 107.012 172.734C107.061 170.634 107.522 168.563 108.371 166.64C109.22 164.718 110.439 162.982 111.959 161.531C113.479 160.079 115.27 158.942 117.229 158.183C119.189 157.424 121.278 157.058 123.379 157.106C127.622 157.204 131.652 158.984 134.583 162.053L197.666 228.187L410.082 5.63727C413.01 2.56916 417.038 0.789521 421.278 0.689512C425.518 0.589503 429.625 2.17732 432.695 5.10394L432.716 5.0826Z" fill="currentColor"/>
                      </svg>
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 className="font-bold text-[#0A165E] mb-2 md:text-[18px] lg:text-[20px]" style={{ lineHeight: '1.4' }}>
                        {point.title}
                      </h4>
                      <p className="text-gray-600 leading-relaxed md:text-[15px] lg:text-[17px]" style={{ lineHeight: '1.6' }}>
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
        </div>
      </div>
    </section>
    </>
  );
}

