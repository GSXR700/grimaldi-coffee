"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import Add01Icon from "@hugeicons/core-free-icons/Add01Icon";
import AlertCircleIcon from "@hugeicons/core-free-icons/AlertCircleIcon";
import ArrowLeft01Icon from "@hugeicons/core-free-icons/ArrowLeft01Icon";
import ArrowRight01Icon from "@hugeicons/core-free-icons/ArrowRight01Icon";
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon";
import Calendar03Icon from "@hugeicons/core-free-icons/Calendar03Icon";
import Call02Icon from "@hugeicons/core-free-icons/Call02Icon";
import Cancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon";
import CheckmarkCircle02Icon from "@hugeicons/core-free-icons/CheckmarkCircle02Icon";
import Clock01Icon from "@hugeicons/core-free-icons/Clock01Icon";
import Coffee01Icon from "@hugeicons/core-free-icons/Coffee01Icon";
import Compass01Icon from "@hugeicons/core-free-icons/Compass01Icon";
import CookieIcon from "@hugeicons/core-free-icons/CookieIcon";
import Dish01Icon from "@hugeicons/core-free-icons/Dish01Icon";
import Download04Icon from "@hugeicons/core-free-icons/Download04Icon";
import DrinkIcon from "@hugeicons/core-free-icons/DrinkIcon";
import FilterHorizontalIcon from "@hugeicons/core-free-icons/FilterHorizontalIcon";
import Globe02Icon from "@hugeicons/core-free-icons/Globe02Icon";
import Gps01Icon from "@hugeicons/core-free-icons/Gps01Icon";
import Home01Icon from "@hugeicons/core-free-icons/Home01Icon";
import InformationCircleIcon from "@hugeicons/core-free-icons/InformationCircleIcon";
import InstagramIcon from "@hugeicons/core-free-icons/InstagramIcon";
import Leaf01Icon from "@hugeicons/core-free-icons/Leaf01Icon";
import Location01Icon from "@hugeicons/core-free-icons/Location01Icon";
import Mail01Icon from "@hugeicons/core-free-icons/Mail01Icon";
import MapsIcon from "@hugeicons/core-free-icons/MapsIcon";
import MenuRestaurantIcon from "@hugeicons/core-free-icons/MenuRestaurantIcon";
import Moon02Icon from "@hugeicons/core-free-icons/Moon02Icon";
import Navigation03Icon from "@hugeicons/core-free-icons/Navigation03Icon";
import Pizza01Icon from "@hugeicons/core-free-icons/Pizza01Icon";
import Remove01Icon from "@hugeicons/core-free-icons/Remove01Icon";
import Restaurant01Icon from "@hugeicons/core-free-icons/Restaurant01Icon";
import Search01Icon from "@hugeicons/core-free-icons/Search01Icon";
import Settings02Icon from "@hugeicons/core-free-icons/Settings02Icon";
import Shield01Icon from "@hugeicons/core-free-icons/Shield01Icon";
import SparklesIcon from "@hugeicons/core-free-icons/SparklesIcon";
import Sun02Icon from "@hugeicons/core-free-icons/Sun02Icon";
import Target01Icon from "@hugeicons/core-free-icons/Target01Icon";
import Tick02Icon from "@hugeicons/core-free-icons/Tick02Icon";
import UserGroupIcon from "@hugeicons/core-free-icons/UserGroupIcon";
import WhatsappIcon from "@hugeicons/core-free-icons/WhatsappIcon";
import { cn } from "@/lib/cn";

const ICON_REGISTRY = {
  home: Home01Icon,
  restaurant: Restaurant01Icon,
  menuBook: MenuRestaurantIcon,
  dish: Dish01Icon,
  pizza: Pizza01Icon,
  drink: DrinkIcon,
  coffee: Coffee01Icon,
  calendar: Calendar03Icon,
  location: Location01Icon,
  maps: MapsIcon,
  navigation: Navigation03Icon,
  globe: Globe02Icon,
  sun: Sun02Icon,
  moon: Moon02Icon,
  call: Call02Icon,
  whatsapp: WhatsappIcon,
  mail: Mail01Icon,
  instagram: InstagramIcon,
  clock: Clock01Icon,
  arrowRight: ArrowRight01Icon,
  arrowLeft: ArrowLeft01Icon,
  arrowUpRight: ArrowUpRight01Icon,
  check: Tick02Icon,
  checkCircle: CheckmarkCircle02Icon,
  close: Cancel01Icon,
  search: Search01Icon,
  filter: FilterHorizontalIcon,
  shield: Shield01Icon,
  cookie: CookieIcon,
  users: UserGroupIcon,
  download: Download04Icon,
  sparkles: SparklesIcon,
  leaf: Leaf01Icon,
  alert: AlertCircleIcon,
  info: InformationCircleIcon,
  settings: Settings02Icon,
  plus: Add01Icon,
  minus: Remove01Icon,
  locate: Gps01Icon,
  recenter: Target01Icon,
  compass: Compass01Icon,
} as const satisfies Record<string, IconSvgElement>;

export type AnimatedIconName = keyof typeof ICON_REGISTRY;

type MotionVariant = "pop" | "tilt" | "nudge" | "spin";

interface AnimatedIconProps {
  name: AnimatedIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
  animation?: MotionVariant;
  active?: boolean;
}

export function AnimatedIcon({
  name,
  size = 18,
  strokeWidth = 1.65,
  className,
  animation = "pop",
  active = false,
}: AnimatedIconProps) {
  const iconData = ICON_REGISTRY[name];

  const hoverAnim =
    animation === "tilt"
      ? { rotate: -10, scale: 1.08 }
      : animation === "nudge"
      ? { x: 2.5, scale: 1.04 }
      : animation === "spin"
      ? { rotate: 24, scale: 1.08 }
      : { scale: 1.12, y: -1 };

  return (
    <motion.span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center leading-none",
        className
      )}
      animate={active ? { scale: 1.08 } : { scale: 1 }}
      whileHover={hoverAnim}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
    >
      <HugeiconsIcon
        icon={iconData}
        size={size}
        strokeWidth={strokeWidth}
        color="currentColor"
      />
    </motion.span>
  );
}
