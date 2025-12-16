import Image from "next/image"

export default function LogoBackground() {
  return (
    <div className="fixed inset-0 -z-10 flex items-center justify-center opacity-10 pointer-events-none">
      <div className="relative w-96 h-96">
        <Image src="/images/lab-logo.png" alt="DMCI Lab Background" fill className="object-contain" />
      </div>
    </div>
  )
}
