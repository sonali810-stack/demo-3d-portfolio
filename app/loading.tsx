import { ShaderAnimation } from "@/app/components/ui/shader-animation";

export default function Loading() {
  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black">
      <ShaderAnimation/>
      <span className="absolute pointer-events-none z-10 text-center text-7xl md:text-8xl font-bold tracking-tighter text-white">
        Loading...
      </span>
    </div>
  )
}
