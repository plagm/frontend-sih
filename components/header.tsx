// "use client"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { Menu, X } from "lucide-react"

// export function Header() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false)

//   return (
//     <header className="dark-section fixed top-0 left-0 right-0 z-50 px-6 py-4">
//       <div className="max-w-7xl mx-auto flex items-center justify-between">
//         {/* Logo */}
//         <div className="text-2xl font-bold text-white">Avencio</div>

//         {/* Desktop Navigation */}
//         <nav className="hidden md:flex items-center space-x-8">
//           <a href="#accueil" className="text-white hover:text-gray-300 transition-colors">
//             Accueil
//           </a>
//           <a href="#engagement" className="text-white hover:text-gray-300 transition-colors">
//             Engagement
//           </a>
//           <a href="#accompagnement" className="text-white hover:text-gray-300 transition-colors">
//             Accompagnement
//           </a>
//           <a href="#projets" className="text-white hover:text-gray-300 transition-colors">
//             Projets
//           </a>
//           <a href="#equipe" className="text-white hover:text-gray-300 transition-colors">
//             Équipe
//           </a>
//           <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black bg-transparent">
//             Contact
//           </Button>
//         </nav>

//         {/* Mobile Menu Button */}
//         <Button variant="ghost" size="icon" className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
//           {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//         </Button>
//       </div>

//       {/* Mobile Navigation */}
//       {isMenuOpen && (
//         <nav className="md:hidden mt-4 pb-4 border-t border-gray-700">
//           <div className="flex flex-col space-y-4 pt-4">
//             <a href="#accueil" className="text-white hover:text-gray-300 transition-colors">
//               Accueil
//             </a>
//             <a href="#engagement" className="text-white hover:text-gray-300 transition-colors">
//               Engagement
//             </a>
//             <a href="#accompagnement" className="text-white hover:text-gray-300 transition-colors">
//               Accompagnement
//             </a>
//             <a href="#projets" className="text-white hover:text-gray-300 transition-colors">
//               Projets
//             </a>
//             <a href="#equipe" className="text-white hover:text-gray-300 transition-colors">
//               Équipe
//             </a>
//             <Button
//               variant="outline"
//               className="text-white border-white hover:bg-white hover:text-black w-fit bg-transparent"
//             >
//               Contact
//             </Button>
//           </div>
//         </nav>
//       )}
//     </header>
//   )
// }
