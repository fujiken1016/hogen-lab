const ADDR = "contact@mainichi-lab.com";
const SUBJECT = "%E3%80%90%E6%96%B9%E8%A8%80%E3%83%A9%E3%83%9C%E3%80%91%E3%81%8A%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B";

/**
 * お問い合わせの窓口（J1508・K86・K103）。
 * 手本＝アドレスを mailto リンクで出す形（JetBrains・Mozilla・Shopify の問い合わせ面）。
 * コピーボタンは同じ構造の成功例が3件見つからなかったため外した。親指で押せるよう48px以上のリンクにする。
 */
export default function ContactMail() {
  return (
    <div className="space-y-1">
      <a
        href={`mailto:${ADDR}?subject=${SUBJECT}`}
        className="btn-primary w-full min-h-[48px] inline-flex items-center justify-center"
      >
        ✉️ メールで問い合わせる
      </a>
      <a
        href={`mailto:${ADDR}?subject=${SUBJECT}`}
        className="flex min-h-[48px] items-center justify-center whitespace-nowrap font-bold text-primary-text underline underline-offset-4"
      >
        {ADDR}
      </a>
    </div>
  );
}
