
import { useState, useEffect } from 'react'
import { Home, User, Briefcase, BookOpen } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"

export function NavBarDemo({ mobileVisible = true }: { mobileVisible?: boolean }) {
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const navItems = [
    { name: 'Home', url: '/', icon: Home },
    { name: 'About', url: '/about', icon: User },
    { name: 'Projects', url: '/projects', icon: Briefcase },
    { name: 'Blog', url: '/blog', icon: BookOpen }
  ]

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Show when scrolling up or at the top
      if (currentScrollY <= 10 || currentScrollY < lastScrollY) {
        setIsVisible(true)
      } 
      // Hide when scrolling down and not at the top
      else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <div
      className={`pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex justify-center motion-reduce:!transition-none md:bottom-auto md:top-4 md:visible md:transition-[opacity,transform] md:duration-300 ${
        mobileVisible
          ? 'visible translate-y-0 opacity-100 [transition:opacity_300ms,transform_300ms,visibility_0s]'
          : 'invisible translate-y-8 opacity-0 [transition:opacity_300ms,transform_300ms,visibility_0s_linear_300ms]'
      } ${
        isVisible ? 'md:translate-y-0 md:opacity-100' : 'md:-translate-y-8 md:opacity-0'
      }`}
    >
      <NavBar items={navItems} className={`${mobileVisible ? 'pointer-events-auto' : 'pointer-events-none'} ${isVisible ? 'md:pointer-events-auto' : 'md:pointer-events-none'}`} />
    </div>
  )
}
