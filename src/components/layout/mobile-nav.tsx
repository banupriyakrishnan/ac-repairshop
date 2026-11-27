"use client";

import { Suspense, useState } from "react";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BookButton, CallButton, WhatsAppButton } from "@/components/shared/cta-buttons";
import { NavLinks } from "./nav-links";

/** Hamburger menu that slides in from the right on phones/tablets. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" aria-label="Open menu">
          <Menu className="size-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[85%] max-w-sm">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <div className="flex flex-1 flex-col gap-6 px-4 pb-6">
          <Suspense>
            <NavLinks orientation="vertical" onNavigate={() => setOpen(false)} />
          </Suspense>
          {/* Same order as everywhere else: call first, then chat, then the form */}
          <div className="mt-auto grid gap-3">
            <CallButton showNumber className="w-full" />
            <WhatsAppButton className="w-full" />
            <BookButton className="w-full" />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
