import Image from "next/image";
import { Container } from "@/components/layouts/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site.config";
import { BillsLink } from "@/features/bills/client/components/bills-link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-background">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[min(62vw,21rem)] md:inset-y-0 md:left-auto md:h-full md:w-[69%] md:max-w-[765px]">
        <Image
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/yonezawa/approach.jpg`}
          alt="石灯籠が並ぶ上杉神社の参道と米沢牛のすき焼きを描いた水彩画"
          fill
          priority
          sizes="(min-width: 768px) 69vw, 100vw"
          className="object-cover object-right-bottom"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background to-transparent to-13% md:bg-linear-to-r md:via-background/90 md:via-17% md:to-36% lg:via-9% lg:to-30%" />
      </div>
      <Container className="flex min-h-[32rem] items-start pt-8 pb-[min(60vw,20rem)] md:min-h-[27rem] md:items-center md:py-14">
        <div>
          <p className="text-sm font-bold text-primary">
            {siteConfig.councilName}の提出議案
          </p>
          <h1 className="mt-3 text-4xl leading-tight font-bold lg:text-5xl">
            {siteConfig.councilName}で
            <br />
            何が話し合われる？
          </h1>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            予算や条例、請願などを会議ごとに検索。議決結果と市の公式資料を確認できます。
          </p>
          <Button
            asChild
            size="lg"
            className="mt-5 h-auto min-h-10 max-w-full rounded-full border-[#253567] bg-none bg-[#33477e] hover:bg-[#253158] px-3 py-2 whitespace-normal text-[#ffffff] sm:px-6"
          >
            <BillsLink>
              議案を探す <span aria-hidden="true">↓</span>
            </BillsLink>
          </Button>
        </div>
      </Container>
    </section>
  );
}
