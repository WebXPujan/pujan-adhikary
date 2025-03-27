
import { useState, useEffect } from 'react'
import { Home, User, Briefcase, FileText } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"
import Logo from './Logo'
import { motion, AnimatePresence } from 'framer-motion'

export function NavBarDemo() {
  const [isVisible, setIsVisible] = useState(true)
  const [showTopLogo, setShowTopLogo] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)

  const navItems = [
    { name: 'Home', url: '/', icon: Home },
    { name: 'About', url: '/about', icon: User },
    { name: 'Projects', url: '/projects', icon: Briefcase },
    { name: 'Contact', url: '/contact', icon: FileText }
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
      
      // Show top logo when scrolled past 200px
      if (currentScrollY > 200) {
        setShowTopLogo(true)
      } else {
        setShowTopLogo(false)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <>
      {/* Top logo that appears when scrolling */}
      <AnimatePresence>
        {showTopLogo && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="bg-background/90 border border-border backdrop-blur-lg py-2 px-4 rounded-full shadow-lg">
              <Logo size="sm" variant="default" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom navigation bar */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50"
          >
            <NavBar items={navItems} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
