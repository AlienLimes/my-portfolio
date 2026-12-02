import { X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    // Dark overlay background
    <div 
      className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose} // Click outside to close
    >
      {/* The Paper Modal */}
      <div 
        className="bg-[#fdfbf7] max-w-lg w-full p-8 md:p-10 shadow-2xl border border-stone-300 rounded-sm relative rotate-1"
        onClick={(e) => e.stopPropagation()} // Prevent clicks inside from closing it
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-stone-800 transition-colors bg-white/50 rounded-full p-1"
        >
          <X size={24} />
        </button>

        {/*  Tape decor for the modal */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 bg-sky-200/60 -rotate-2 shadow-sm border border-sky-300/50 backdrop-blur-sm z-20"></div>

        <h2 className="text-3xl font-serif font-bold text-stone-900 mb-6 border-b-2 border-dashed border-stone-300 pb-4">
          {project.title}
        </h2>
        
        {/* Preserve line breaks from the description */}
        <div className="text-stone-700 leading-relaxed whitespace-pre-wrap font-serif">
          {project.details || project.description}
        </div>
      </div>
    </div>
  )
}
