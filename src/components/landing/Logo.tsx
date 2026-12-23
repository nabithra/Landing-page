import Image from "next/image";

export function Logo() {
  return (
    <Image
      src="/assets/actionpackd-original-wordmark.png"
      alt="Actionpackd"
      width={4133}
      height={804}
      priority
    />
  );
}
