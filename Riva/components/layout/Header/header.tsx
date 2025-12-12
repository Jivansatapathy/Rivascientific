// component/header/header.tsx
"use client";

import DesktopHeader from "./DesktopHeader";
import MobileHeader from "./MobileHeader";
import {
  aboutMenu,
  servicesMenu,
} from "@/data/navigation/header";

export default function Header() {
  return (
    <>
      <DesktopHeader
        aboutMenu={aboutMenu}
        servicesMenu={servicesMenu}
      />
      <MobileHeader
        aboutMenu={aboutMenu}
        servicesMenu={servicesMenu}
      />
    </>
  );
}
