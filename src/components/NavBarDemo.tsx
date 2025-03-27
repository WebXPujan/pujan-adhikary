
import { Home, User, Briefcase, FileText } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"
import Logo from './Logo'

export function NavBarDemo() {
  const navItems = [
    { name: 'Home', url: '/', icon: Home },
    { name: 'About', url: '/about', icon: User },
    { name: 'Projects', url: '/projects', icon: Briefcase },
    { name: 'Contact', url: '/contact', icon: FileText }
  ]

  return (
    <>
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <Logo size="md" variant="default" />
      </div>
      <NavBar items={navItems} />
    </>
  )
}
