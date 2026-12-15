
import React, { useEffect, useId, useState } from "react"
import { motion } from "framer-motion"
import { Link, useLocation } from "react-router-dom"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { ThemeToggle } from '@/components/ThemeToggle'

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
}

export function NavBar({ items, className }: NavBarProps) {
  const location = useLocation()
  const filterId = useId()
  const [activeTab, setActiveTab] = useState("")
  const [isMobile, setIsMobile] = useState(false)

  // Update active tab based on current URL path
  useEffect(() => {
    const path = location.pathname
    const matchingItem = items.find(item =>
      item.url === path ||
      (item.url !== "/" && path.startsWith(`${item.url}/`)) ||
      (item.url === "/projects" && path.startsWith("/project/"))
    )
    if (matchingItem) {
      setActiveTab(matchingItem.name)
    } else {
      // Default to first item if no match
      setActiveTab(items[0].name)
    }
  }, [location.pathname, items])

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <div
      className={cn(
        "mx-auto",
        className,
      )}
    >
      <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
        <filter id={filterId} x="-20%" y="-50%" width="140%" height="200%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.035" numOctaves="2" seed="8" result="ripples" />
          <feDisplacementMap in="SourceGraphic" in2="ripples" scale="24" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div className="liquid-nav relative flex items-center justify-center gap-1 md:gap-3 py-3 px-3 md:px-5 rounded-full">
        <div
          aria-hidden="true"
          className="liquid-nav__glass"
          style={{
            backdropFilter: `blur(10px) url("#${filterId}")`,
            WebkitBackdropFilter: `blur(10px) url("#${filterId}")`,
          }}
        />
        {/* Navigation items */}
        {items.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.name

          return (
            <Link
              key={item.name}
              to={item.url}
              aria-label={item.name}
              aria-current={isActive ? "page" : undefined}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "relative cursor-pointer text-sm font-medium px-3 md:px-6 py-2.5 rounded-full transition-colors",
                "text-foreground/80 hover:text-primary",
                isActive && "bg-muted text-primary",
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} />
              </span>
              {isActive && (
                <motion.div
                  layoutId="lamp"
                  className="absolute inset-0 w-full bg-primary/5 rounded-full -z-10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-t-full">
                    <div className="absolute w-12 h-6 bg-primary/20 rounded-full blur-md -top-2 -left-2" />
                    <div className="absolute w-8 h-6 bg-primary/20 rounded-full blur-md -top-1" />
                    <div className="absolute w-4 h-4 bg-primary/20 rounded-full blur-sm top-0 left-2" />
                  </div>
                </motion.div>
              )}
            </Link>
          )
        })}
        
        {/* Theme Toggle */}
        <div className="ml-2">
          <ThemeToggle />
        </div>
      </div>
    </div>
  )
}
