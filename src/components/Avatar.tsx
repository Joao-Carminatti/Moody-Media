import Image from "next/image";
// Foto do sócio quando houver; senão, monograma com as iniciais.
export const initials = (name: string) => name.split(" ").filter((_, k, a) => k === 0 || k === a.length - 1).map((n) => n[0]).join("");
const tones = ["bg-[#e7ecf5] text-[#2a3a5c]", "bg-[#efe9df] text-[#5a4526]"];
export function Avatar({ name, i = 0, size = "size-11 text-sm", photo }: { name: string; i?: number; size?: string; photo?: string }) {
  if (photo) {
    return (
      <span aria-hidden="true" className={`relative block shrink-0 overflow-hidden rounded-full bg-line ring-2 ring-white ${size}`}>
        <Image src={photo} alt="" fill sizes="128px" className="object-cover" />
      </span>
    );
  }
  return <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full font-semibold ring-2 ring-white ${tones[i % 2]} ${size}`}>{initials(name)}</span>;
}
