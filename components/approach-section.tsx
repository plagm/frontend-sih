// export function ApproachSection() {
//   const approaches = [
//     {
//       image: "/business-handshake-partnership-collaboration.jpg",
//       title: "Partenariat",
//     },
//     {
//       image: "/modern-stairs-architecture-progress-growth.jpg",
//       title: "Progression",
//     },
//     {
//       image: "/crystal-clear-water-sustainability-environment.jpg",
//       title: "Durabilité",
//     },
//   ]

//   return (
//     <section className="py-20 px-6 bg-white">
//       <div className="max-w-7xl mx-auto">
//         <h2 className="text-4xl font-light mb-4 text-center">Une approche globale</h2>
//         <p className="text-4xl font-light mb-16 text-center">pour un modèle d'avenir</p>

//         <div className="grid md:grid-cols-3 gap-8">
//           {approaches.map((approach, index) => (
//             <div key={index} className="group cursor-pointer">
//               <div className="relative overflow-hidden rounded-lg mb-4">
//                 <img
//                   src={approach.image || "/placeholder.svg"}
//                   alt={approach.title}
//                   className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
//                 />
//                 <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-300" />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
