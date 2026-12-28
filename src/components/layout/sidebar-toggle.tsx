"use client";

import { ChevronsLeft, ChevronsRight } from "lucide-react";

/** Collapses the sidebar to icons and remembers it in this browser (ADR-0014). */
export function SidebarToggle() {
  function toggle() {
    const root = document.documentElement;
    const collapsed = root.dataset.sidebar !== "collapsed";
    if (collapsed) root.dataset.sidebar = "collapsed";
    else delete root.dataset.sidebar;
    try {
      localStorage.setItem("sidebar", collapsed ? "collapsed" : "open");
    } catch {}
  }
  return (
    <button
      type="button"
      onClick={toggle}
      className="rounded-control text-muted hover:bg-ground hover:text-ink collapsed:justify-center collapsed:px-0 flex h-11 w-full items-center gap-3 px-3 text-sm font-medium"
    >
      <ChevronsLeft className="collapsed:hidden size-5" aria-hidden />
      <ChevronsRight className="collapsed:block hidden size-5" aria-hidden />
      <span className="collapsed:hidden">Collapse</span>
      <span className="sr-only">Toggle sidebar</span>
    </button>
  );
}
