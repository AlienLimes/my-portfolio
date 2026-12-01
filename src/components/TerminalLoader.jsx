
import { useEffect, useState } from 'react'
import { CheckCircle2, CircleDashed, Loader2 } from 'lucide-react'

export default function TerminalLoader({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    { name: 'Booting up Kriszti...', duration: 1200 },
    { name: 'Loading Skills & Experience', duration: 1000 },
    { name: 'Fetching Projects...', duration: 1500 },
    { name: 'Rendering User Interface', duration: 1200 },
    { name: 'Success', duration: 1000 },
  ]

  useEffect(() => {
    if (currentStep >= steps.length) {
      setTimeout(onComplete, 1000)
      return
    }

    const timer = setTimeout(() => {
      setCurrentStep(prev => prev + 1)
    }, steps[currentStep].duration)

    return () => clearTimeout(timer)
  }, [currentStep, steps, onComplete])

  return (
    <div className="fixed inset-0 bg-[#0d1117] flex items-center justify-center z-50 p-4">
      
      {/* Terminal Window */}
      <div className="w-full max-w-md bg-[#161b22] border border-[#30363d] rounded-xl shadow-2xl overflow-hidden font-mono">
        
        {/* macOS Header */}
        <div className="bg-[#21262d] px-4 py-3 flex gap-2 border-b border-[#30363d]">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
          <div className="ml-4 text-xs text-[#8b949e] flex items-center">
            bash - portfolio-build
          </div>
        </div>

        {/* Pipeline Steps */}
        <div className="p-6 relative">
          {/* Vertical connecting line */}
          <div className="absolute left-[35px] top-8 bottom-8 w-0.5 bg-[#30363d] -z-10"></div>

          <div className="flex flex-col gap-6">
            {steps.map((step, index) => {
              const isCompleted = currentStep > index
              const isCurrent = currentStep === index

              return (
                <div key={step.name} className="flex items-center gap-4">
                  {/* Status Icon */}
                  <div className="bg-[#161b22] z-10">
                    {isCompleted && <CheckCircle2 className="text-[#3fb950] w-6 h-6" />}
                    {isCurrent && <Loader2 className="text-[#2f81f7] w-6 h-6 animate-spin" />}
                    {!isCompleted && !isCurrent && <CircleDashed className="text-[#484f58] w-6 h-6" />}
                  </div>

                  {/* Step Text */}
                  <div className={`flex-1 flex justify-between items-center p-3 rounded-lg border transition-all duration-500 ${
                    isCompleted ? 'border-[#3fb950]/30 bg-[#3fb950]/10' : 
                    isCurrent ? 'border-[#2f81f7]/30 bg-[#2f81f7]/10 shadow-[0_0_15px_rgba(47,129,247,0.1)]' : 
                    'border-[#30363d] bg-[#0d1117]/50'
                  }`}>
                    <span className={`text-sm ${
                      isCompleted ? 'text-[#3fb950]' : 
                      isCurrent ? 'text-[#2f81f7]' : 
                      'text-[#8b949e]'
                    }`}>
                      {step.name}
                    </span>
                    
                    <span className={`text-[10px] font-bold tracking-wider uppercase opacity-60 ${
                      isCompleted ? 'text-[#3fb950]' : 
                      isCurrent ? 'text-[#2f81f7]' : 
                      'text-[#8b949e]'
                    }`}>
                      {isCompleted ? 'Success' : isCurrent ? 'In Progress' : 'Waiting'}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
