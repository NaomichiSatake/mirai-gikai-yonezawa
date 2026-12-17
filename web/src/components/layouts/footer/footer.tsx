import { Container } from "@/components/layouts/container";
import { siteConfig } from "@/config/site.config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-mirai-gradient py-7 text-sm">
      <Container>
        <p>米沢市・米沢市議会の非公式サイトです。</p>
        <p>これは政党チームみらいが運営しているものではありません</p>

        <p className="mt-3 text-xs leading-relaxed">
          背景画は掬茶さん撮影の
          <a className="underline" href="https://commons.wikimedia.org/wiki/File:Uesugi_Shrine_20250713a.jpg">「Uesugi Shrine 20250713a」</a>
          をもとに、生成AIで新緑の参道に米沢牛のすき焼きを加え、水彩画風に描き直しました。原写真・背景画ともに
          <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>。
        </p>
        <nav
          aria-label="主要リンク"
          className="mt-3 flex flex-wrap gap-4 text-primary underline"
        >
          {siteConfig.sourceRepository && (
            <a href={siteConfig.sourceRepository}>このサイトのソースコード</a>
          )}
          <a href="https://gikai.team-mir.ai/">本家のみらい議会</a>
        </nav>
      </Container>
    </footer>
  );
}
