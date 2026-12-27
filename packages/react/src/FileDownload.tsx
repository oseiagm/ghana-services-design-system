import { Icon } from './Icon.js';
export interface FileDownloadProps { title: string; href: string; /** Such as PDF or CSV. */ type: string; /** Such as 240 KB. People pay for data, so always say it. */ size: string; pages?: number }
export function FileDownload({ title, href, type, size, pages }: FileDownloadProps) {
  return <div className="gs-download"><Icon name="download" /><p><a href={href} download>{title}</a><span>{type}, {size}{pages && `, ${pages} ${pages === 1 ? 'page' : 'pages'}`}</span></p></div>;
}
