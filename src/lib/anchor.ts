import { useAppStore } from './store'

/**
 * Smooth-scroll to a section on the homepage. If the user is currently on a
 * different view, navigate home first, then scroll once the view renders.
 */
export function goToSection(id: string) {
  const { view, navigate } = useAppStore.getState()
  if (view !== 'home') {
    navigate('home')
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 180)
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
}
