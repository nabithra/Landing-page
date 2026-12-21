import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6">
      <h1>
        <span className="sr-only">Actionpackd</span>
        <Image
          src="/actionpackd-wordmark-black.png"
          alt=""
          width={949}
          height={185}
          priority
          className="h-8 w-auto dark:hidden"
        />
        <Image
          src="/actionpackd-wordmark-white.png"
          alt=""
          width={718}
          height={142}
          priority
          className="hidden h-8 w-auto dark:block"
        />
      </h1>
    </main>
  );
}
