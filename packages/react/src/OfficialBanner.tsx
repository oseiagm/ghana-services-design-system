import { Icon } from './Icon.js';
export interface OfficialBannerProps {
  /** Who runs the website, as it reads after "An official website of". */
  owner?: string;
  /** The ending people should look for in the address. */
  domain?: string;
  /** Its own words, for a page in another language. */
  words?: { label?: string; line?: string; check?: string; address?: string; addressText?: string; secure?: string; secureText?: string };
}
export function OfficialBanner({ owner = 'the Government of Ghana', domain = '.gov.gh', words = {} }: OfficialBannerProps) {
  return <section className="gs-official-banner" aria-label={words.label ?? 'Official website'}>
    <details>
      <summary>
        <svg className="gs-official-banner__flag" viewBox="0 0 90 60" width="30" height="20" aria-hidden="true"><path fill="#ce1126" d="M0 0h90v20H0z"/><path fill="#fcd116" d="M0 20h90v20H0z"/><path fill="#006b3f" d="M0 40h90v20H0z"/><path d="m45 20 2.48 7.64h8.03l-6.49 4.72L51.5 40 45 35.28 38.5 40l2.48-7.64-6.49-4.72h8.03z"/></svg>
        <span>{words.line ?? `An official website of ${owner}`} <span className="gs-official-banner__action">{words.check ?? 'How to check'}<Icon name="chevron-down" /></span></span>
      </summary>
      <div className="gs-official-banner__help">
        <p><strong>{words.address ?? 'Look at the address'}</strong>{words.addressText ?? `This website's address ends in ${domain}. Be careful if it ends in anything else.`}</p>
        <p><strong>{words.secure ?? 'Look for https'}</strong>{words.secureText ?? 'It means your connection is private. It does not prove who runs the website, so check the address too.'}</p>
      </div>
    </details>
  </section>;
}
