"use client";
import { useCopy } from "@/i18n/copy";

import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { navigationState } from "@/lib/navigation";
import { appUrl, platformPillars } from "@/lib/site";
import { BookingLink } from "@/components/booking-link";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type SetStateAction } from "react";
import { createPortal } from "react-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu09Icon, Cancel01Icon, Login01Icon, ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { motion as motionTokens, motionEase } from "@/lib/motion";
import { useHeaderTheme } from "@/components/header-theme";
import type { HeaderTone } from "@/lib/header-theme";

export function Brand({
  large = false,
  inverse = false,
  compactOnMobile = false,
}: {
  large?: boolean;
  inverse?: boolean;
  compactOnMobile?: boolean;
}) {
  const localizeCopy = useCopy();
  const variant = inverse ? "-inverse" : "";
  const className = ["brand", large && "brand--large", compactOnMobile && "brand--compact-mobile"]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={className} aria-label={localizeCopy("Superspace")}>
      <Image
        className="brand__full"
        src={`/brand/superspace-logo${variant}.svg`}
        alt=""
        aria-hidden="true"
        width={1376}
        height={240}
        priority={!large}
      />
      {compactOnMobile && (
        <Image
          className="brand__symbol"
          src={`/brand/superspace-logo${variant}.svg`}
          alt=""
          aria-hidden="true"
          width={1376}
          height={240}
          priority
        />
      )}
    </span>
  );
}

const desktopNavigation = [
  { href: "/pricing", label: "Pricing" },
  { href: "/labs", label: "Labs" },
  { href: "/company", label: "Company" },
];

const platformMenuDescriptions = {
  ontology: "Model your business objects, relationships, and rules once.",
  operations: "Run workflows, decisions, and exceptions with clear controls.",
  intelligence: "Give AI the context and safe actions it needs.",
  applications: "Build team workspaces from the same operational model.",
} as const;

const mobileNavigation = [
  { href: "/", label: "Home" },
  { href: "/pricing", label: "Pricing" },
  { href: "/labs", label: "Labs" },
  { href: "/company", label: "Company" },
  { href: "/journal", label: "Journal" },
] as const;

const shadeTransition = { duration: 0.3, ease: motionEase };

const menuVariants = {
  closed: {},
  open: {},
} as const;

const shadeVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
} as const;

const linkVariants = {
  closed: {
    opacity: 0,
    y: 28,
    transition: { duration: 0.2, ease: motionEase },
  },
  open: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: motionEase },
  },
} as const;

const reducedLinkVariants = {
  closed: { opacity: 0, transition: { duration: 0 } },
  open: { opacity: 1, transition: { duration: 0 } },
} as const;

const linksVariants = {
  closed: {
    transition: { staggerChildren: 0.018, staggerDirection: -1 as const },
  },
  open: {
    transition: { staggerChildren: 0.04, delayChildren: 0.08 },
  },
} as const;

function NavigationLink({ href, label }: { href: string; label: string }) {
  const localizeCopy = useCopy();
  const pathname = usePathname();
  return (
    <Link href={href} aria-current={navigationState(pathname, href)} className="header__nav-link">
      {localizeCopy(label)}
    </Link>
  );
}

function PlatformMenu() {
  const copy = useCopy();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const active = platformPillars.some(({ href }) => navigationState(pathname, href));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onResize = () => {
      if (window.matchMedia("(max-width: 767px)").matches) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div
      className="platform-menu"
      ref={rootRef}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="header__nav-link platform-menu__trigger"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="platform-navigation"
        aria-current={active ? "location" : undefined}
        onClick={() => setOpen((current) => !current)}
      >
        {copy("Platform")}
        <HugeiconsIcon icon={ArrowDown01Icon} size={14} strokeWidth={1.75} aria-hidden="true" />
      </button>
      {open && (
        <div id="platform-navigation" className="platform-menu__popover" aria-label={copy("Platform")}>
          {platformPillars.map((pillar) => (
            <Link className="platform-menu__item" href={pillar.href} key={pillar.id} onClick={() => setOpen(false)}>
              <span className="platform-menu__item-title">
                {copy(pillar.label)}
                <span aria-hidden="true">→</span>
              </span>
              <span className="platform-menu__item-text">{copy(platformMenuDescriptions[pillar.id])}</span>
            </Link>
          ))}
          <Link className="platform-menu__overview" href="/product" onClick={() => setOpen(false)}>
            {copy("See how the platform fits together")}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      )}
    </div>
  );
}

function MobileNavLink({
  href,
  label,
  onClick,
  reduceMotion,
}: {
  href: string;
  label: string;
  onClick: () => void;
  reduceMotion: boolean | null;
}) {
  const localizeCopy = useCopy();
  const pathname = usePathname();
  const state = navigationState(pathname, href);
  const active = Boolean(state);

  return (
    <motion.div className="mobile-nav__item" variants={reduceMotion ? reducedLinkVariants : linkVariants}>
      <Link
        href={href}
        onClick={onClick}
        aria-current={state}
        className={`mobile-nav__link ${active ? "mobile-nav__link--active" : ""}`}
      >
        <span className="mobile-nav__link-label">{localizeCopy(label)}</span>
      </Link>
    </motion.div>
  );
}

const subscribeToHydration = () => () => {};
const clientHydrationSnapshot = () => true;
const serverHydrationSnapshot = () => false;

export function Header({
  tone: toneOverride,
  desktopBookingLabel,
  editorial = false,
  mobileCtaAlways = false,
}: {
  tone?: HeaderTone;
  desktopBookingLabel?: string;
  editorial?: boolean;
  mobileCtaAlways?: boolean;
} = {}) {
  const localizeCopy = useCopy();
  const pathname = usePathname();
  const home = pathname === "/";
  const usesHeroCtaTrigger =
    home ||
    desktopNavigation.some(({ href }) => pathname === href) ||
    platformPillars.some(({ href }) => pathname === href || pathname.startsWith(`${href}/`));
  const headerTheme = useHeaderTheme();
  const tone = toneOverride ?? headerTheme?.tone ?? "dark";
  const dark = tone === "dark";
  const [menu, setMenu] = useState({ pathname, open: false, visible: false });
  // Reset route-owned state before rendering the destination, while retaining the exit animation.
  if (menu.pathname !== pathname) setMenu({ ...menu, pathname, open: false });
  const { open, visible: menuVisible } = menu;
  const setOpen = useCallback((next: SetStateAction<boolean>) => {
    setMenu((current) => {
      const open = typeof next === "function" ? next(current.open) : next;
      return { ...current, open, visible: open || current.visible };
    });
  }, []);
  const portalReady = useSyncExternalStore(subscribeToHydration, clientHydrationSnapshot, serverHydrationSnapshot);
  const [scrolled, setScrolled] = useState(false);
  const [heroActionsPassed, setHeroActionsPassed] = useState(false);
  // The floating CTA steps aside while the Monday product demonstration is on screen.
  const [demoInView, setDemoInView] = useState(false);
  const showCta = (mobileCtaAlways || !usesHeroCtaTrigger || heroActionsPassed) && !demoInView;
  const showDesktopCta = !!desktopBookingLabel || showCta;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const chromeRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const setThemeHeaderElement = headerTheme?.setHeaderElement;
  const setChromeElement = useCallback(
    (element: HTMLElement | null) => {
      chromeRef.current = element;
      setThemeHeaderElement?.(element);
    },
    [setThemeHeaderElement],
  );
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!open) return;
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (event.key === "Tab") {
        const brand = chromeRef.current?.querySelector<HTMLAnchorElement>(".header__brand");
        const button = buttonRef.current;
        const links = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
        const signIn = chromeRef.current?.querySelector<HTMLAnchorElement>(".header__sign-in");
        const focusable = [button, brand, signIn, ...links].filter((element) => element != null);
        const current = focusable.findIndex((element) => element === document.activeElement);
        const next = (current + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
        event.preventDefault();
        focusable[next]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 0);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  useEffect(() => {
    const heroActions = document.querySelector("main .hero-actions");
    if (!heroActions) return;

    let observer: IntersectionObserver | undefined;
    const observe = () => {
      const top = Math.ceil(chromeRef.current?.getBoundingClientRect().bottom ?? 64);
      observer?.disconnect();
      observer = new IntersectionObserver(
        ([entry]) => setHeroActionsPassed(!entry.isIntersecting && entry.boundingClientRect.bottom <= top),
        { rootMargin: `-${top}px 0px 0px 0px`, threshold: 0 },
      );
      observer.observe(heroActions);
    };
    const resize = new ResizeObserver(observe);
    if (chromeRef.current) resize.observe(chromeRef.current);
    observe();
    return () => {
      resize.disconnect();
      observer?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const demo = document.getElementById("monday-stage");
    if (!demo) return;

    const observer = new IntersectionObserver(([entry]) => setDemoInView(entry.isIntersecting), {
      rootMargin: "-64px 0px 0px 0px",
      threshold: 0,
    });

    observer.observe(demo);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!menuVisible) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuVisible]);

  useEffect(() => {
    const onResize = () => {
      if (window.matchMedia("(min-width: 768px)").matches) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [setOpen]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      ref={setChromeElement}
      className={`header ${home ? "header--home" : ""} ${editorial ? "header--editorial" : ""} ${scrolled ? "header--scrolled" : ""} ${dark ? "header--dark" : ""} ${open ? "header--menu-open" : ""}`}
      data-tone={tone}
      data-theme={tone}
    >
      <nav className="shell header__inner" aria-label={localizeCopy("Primary navigation")}>
        <Link className="header__brand" href="/" aria-label={localizeCopy("Superspace home")} onClick={closeMenu}>
          <Brand inverse={!home && (open || dark)} />
        </Link>
        <div className="desktop-nav">
          <PlatformMenu />
          {desktopNavigation.map((link) => (
            <NavigationLink key={link.href} {...link} />
          ))}
        </div>
        <div className="header__actions">
          <motion.div
            className="header__cta"
            initial={false}
            animate={{
              width: showDesktopCta ? "auto" : 0,
            }}
            transition={{ duration: reduceMotion ? 0 : 0.48, ease: motionEase }}
            inert={!showDesktopCta}
            aria-hidden={!showDesktopCta}
          >
            <div className="header__cta-content">
              <BookingLink inverse={dark} placement="header_desktop" label={desktopBookingLabel} icon={!editorial} />
            </div>
          </motion.div>
          <a className="header__sign-in" href={appUrl} aria-label={localizeCopy("Sign in")} onClick={closeMenu}>
            <span className="header__sign-in-label">{localizeCopy("Sign in")}</span>
            <HugeiconsIcon
              className="header__sign-in-icon"
              icon={Login01Icon}
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              focusable="false"
            />
          </a>
        </div>
        <button
          className={`menu-button ${open ? "menu-button--open" : ""}`}
          type="button"
          ref={buttonRef}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">
            {localizeCopy(open ? "Close" : "Open")} {localizeCopy(" navigation")}
          </span>
          <span className="menu-button__icon" aria-hidden="true">
            <HugeiconsIcon icon={open ? Cancel01Icon : Menu09Icon} size={16} strokeWidth={1.75} focusable="false" />
          </span>
        </button>
      </nav>
      {portalReady &&
        createPortal(
          <AnimatePresence>
            {showCta && !menuVisible && (
              <motion.div
                className="mobile-floating-cta"
                data-home={home || editorial || undefined}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 24 }}
                transition={reduceMotion ? { duration: 0 } : motionTokens.standard}
              >
                <BookingLink
                  placement="mobile_floating"
                  arrowRight
                  revealLabel={(home || editorial) && !reduceMotion}
                />
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
      {portalReady &&
        createPortal(
          <AnimatePresence onExitComplete={() => setMenu((current) => ({ ...current, visible: current.open }))}>
            {open && (
              <motion.div
                id="mobile-navigation"
                ref={menuRef}
                className="mobile-nav"
                role="navigation"
                aria-label={localizeCopy("Mobile navigation")}
                variants={menuVariants}
                initial="closed"
                animate="open"
                exit="closed"
              >
                <motion.div
                  className="mobile-nav__shade"
                  variants={shadeVariants}
                  transition={reduceMotion ? { duration: 0 } : shadeTransition}
                  aria-hidden="true"
                />
                <div className="shell mobile-nav__inner">
                  <motion.div className="mobile-nav__content" variants={reduceMotion ? undefined : linksVariants}>
                    {mobileNavigation.map((link) => (
                      <MobileNavLink key={link.href} {...link} reduceMotion={reduceMotion} onClick={closeMenu} />
                    ))}
                    <motion.div
                      className="mobile-nav__group-label"
                      variants={reduceMotion ? reducedLinkVariants : linkVariants}
                    >
                      {localizeCopy("Platform")}
                    </motion.div>
                    {platformPillars.map((link) => (
                      <MobileNavLink key={link.href} {...link} reduceMotion={reduceMotion} onClick={closeMenu} />
                    ))}
                    <motion.div
                      className="mobile-nav__cta"
                      variants={reduceMotion ? reducedLinkVariants : linkVariants}
                    >
                      <BookingLink
                        inverse
                        className="mobile-nav__booking"
                        placement="header_mobile"
                        label="Book a call"
                        icon={false}
                        onClick={closeMenu}
                      />
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </header>
  );
}
