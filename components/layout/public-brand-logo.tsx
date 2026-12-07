import Image from 'next/image';

export function PublicBrandLogo() {
  return (
    <span className="flex items-center gap-2 text-white sm:gap-3">
      <span className="relative block size-10 shrink-0 overflow-hidden rounded-md">
        <Image src="/brand/ntf-mark.png" alt="" fill sizes="40px" className="scale-125 object-contain" />
      </span>
      <span className="text-sm font-black leading-tight sm:text-lg">NIKI TUTTOFARE</span>
    </span>
  );
}
