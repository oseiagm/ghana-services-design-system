// The content of the Registrar of Companies example. Facts come from orc.gov.gh and the Acts it publishes, read on 1 January 2027, in plainer words.
// Fees are from the 2026 list of fees and charges. Where pages of orc.gov.gh disagree, that list wins. Never fill a gap with a guess.
import { url } from './url';
import type { Agency } from './agency';
// Both the header and the footer are dark green, so this is the mark for dark backgrounds.
import mark from '../assets/registrar/mark-on-dark.png';
/** An address inside the example, such as at('fees/'). */
export const at = (path = '') => url(`/examples/registrar/${path}`);
/** A file or page on the real website. */
export const orc = (path: string) => `https://orc.gov.gh/${path}`;

export const contact = {
  phone: '0308 249 841', whatsapp: '059 952 5774', email: 'info@orc.gov.gh', hours: 'Monday to Friday, 9am to 4pm',
  address: "Inside the Registrar-General's Department, opposite the Ghana News Agency, near Tema Station, Accra", post: 'P.O. Box 2559, Accra', digitalAddress: 'GA-143-6447',
};
export const online = { names: orc('service-name-search.php'), dissolved: orc('dissolved-companies-search.php'), listed: orc('intended-dissolution-search.php'), pay: 'https://www.ghana.gov.gh/' };
export const social = [
  { label: 'Facebook', href: 'https://web.facebook.com/ORCGhana' }, { label: 'X', href: 'https://x.com/OrcGhana' },
  { label: 'Instagram', href: 'https://www.instagram.com/orc_ghana/' }, { label: 'LinkedIn', href: 'https://www.linkedin.com/company/orc-ghana/' },
];

export interface Entry { label: string; path: string; text: string }
export interface Step { title: string; text: string }
export interface Type {
  slug: string; label: string; title: string; lede: string; text: string;
  /** For the table that compares every type. */
  owners: string; debts: string; fee: string; yearly: string;
  suits: string[]; rules?: string[]; bring: string[]; steps: Step[]; costs: { label: string; value: string }[]; get: string[]; after: string[]; forms: string[];
}
const name: Step = { title: 'Choose a name', text: 'Make sure no other business has it, or one that looks or sounds like it. The Registrar gives the final approval.' };
const check = 'The Registrar checks your application';
const accountant = 'A consent letter from a chartered accountant in good standing with the Institute of Chartered Accountants, Ghana. They must be registered as a sole proprietor or a partnership.';
const directors = 'At least two directors. Each one fills in a statutory declaration and a letter of consent.';
const secretary = 'A company secretary, with a letter of consent.';
const beneficial = 'Details of the people who own or control the company in the end, called beneficial owners.';
const yearlyCompany = 'File annual returns every year, with your financial statements. The first ones are due after 18 months.';
const changed = 'Tell the Registrar within 28 days if your directors, secretary or address change.';
const registration = { company: 'Give in your forms at the company registration counter in an ORC office.', bank: 'Pay at the bank inside the office, and keep your receipt.' };
const copy = { label: 'Certified true copy', value: 'GH₵ 30.00' };
const fastCompany = { label: 'Fast service, on top of the fee', value: 'GH₵ 1,300.00' };
const companyCert = ['A certificate of incorporation', "A certified copy of the company's constitution", 'A certified copy of your registration form', 'Beneficial ownership profiles'];

export const types: Type[] = [
  { slug: 'sole-proprietor', label: 'Sole proprietor', title: 'Register as a sole proprietor', text: 'One person who owns the business and makes every decision.',
    lede: 'The simplest way to start. You register a business name, keep all the profit and carry all the losses.', owners: '1', debts: 'You pay it yourself', fee: 'GH₵ 130.00', yearly: 'GH₵ 70.00',
    suits: ['You work for yourself, or own the business alone.', 'You trade under a name that is not your own full name.', 'You are happy to be responsible for everything the business owes.'],
    bring: ['Your Ghana Card', 'Your Tax Identification Number (TIN)', 'The digital address of your business', 'Your home address and your business address', 'The name you want'],
    steps: [name, { title: 'Fill in Form A', text: 'Download it, or pick one up from the bank inside an ORC office. Write in capital letters.' }, { title: 'Hand it in', text: 'Sign the form and take it to the business names counter.' }, { title: 'Pay', text: 'Pay GH₵ 130.00 at the bank inside the office. Keep your receipt.' }, { title: check, text: 'If all is well, you get your certificate.' }],
    costs: [{ label: 'Registration', value: 'GH₵ 130.00' }, { label: 'Renewal, each year', value: 'GH₵ 70.00' }, { label: 'Fast service, on top of the fee', value: 'GH₵ 520.00' }, copy],
    get: ['A certificate of registration', 'A certified true copy of Form A'],
    after: ['Put your certificate where customers can see it, at your main place of business.', 'Renew your business name every year.', 'Tell the Registrar within 28 days if your address, your line of business or another detail changes.'], forms: ['soleprop-registration.zip'] },
  { slug: 'partnership', label: 'Partnership', title: 'Register a partnership', text: 'Two to twenty people who run a business together for profit.',
    lede: 'For 2 to 20 people who run a business together and share the profit. Each partner is responsible for everything the business owes.', owners: '2 to 20', debts: 'Each partner can be asked to pay all of it', fee: 'GH₵ 270.00', yearly: 'GH₵ 100.00',
    suits: ['There are between 2 and 20 of you.', 'You want to make a profit together.', 'You have agreed in writing how you will work together.'],
    bring: ['A partnership agreement, signed by every partner', 'A stamp on the agreement from the Lands Commission, Valuation Division', 'Form B, filled in and signed', 'A form with the details of each extra partner'],
    steps: [name, { title: 'Write your agreement', text: 'Every partner signs it. Then have it stamped at the Lands Commission, Valuation Division.' }, { title: 'Fill in Form B', text: 'Download it, or buy one from the bank inside an ORC office.' }, { title: 'Hand in your papers', text: 'Take the form and the stamped agreement to the partnership counter.' }, { title: 'Pay', text: 'Pay GH₵ 270.00 at the bank inside the office. Keep your receipt.' }, { title: check, text: 'If all is well, you get your certificate.' }],
    costs: [{ label: 'Registration', value: 'GH₵ 270.00' }, { label: 'Renewal, each year', value: 'GH₵ 100.00' }, copy],
    get: ['A certificate of incorporation', 'A certified true copy of Form B'],
    after: ['Renew the partnership every year.', 'Tell the Registrar within 28 days if a partner or another detail changes. All the partners sign the form.'], forms: ['Partnership.zip'] },
  { slug: 'limited-by-shares', label: 'Company limited by shares', title: 'Register a company limited by shares', text: 'A company that makes a profit for its shareholders.',
    lede: 'The company is separate from the people who own it. Shareholders only risk what they have not yet paid for their shares.', owners: 'Private: 1 to 50. Public: no limit', debts: 'Owners are protected', fee: 'GH₵ 585.00, and 1% of stated capital', yearly: 'GH₵ 175.00',
    suits: ['You want to keep your own money apart from what the business owes.', 'You want to bring in people who buy shares.', 'You plan to grow, and want the company to go on when its owners change.'],
    rules: ['A private company has up to 50 members. It limits who can buy its shares, and cannot offer shares to the public. Use Form 3.', 'A public company can offer its shares to the public, and its shares can usually be sold freely. Banks, large companies and companies on the Ghana Stock Exchange are public. Use Form 3C.'],
    bring: [directors, secretary, accountant, 'How much money the owners put in (stated capital), and who owns which shares.', beneficial],
    steps: [name, { title: 'Fill in your pack of forms', text: 'Private companies use the pack with Form 3. Public companies use the pack with Form 3C.' }, { title: 'Get the declarations witnessed', text: 'A Commissioner for Oaths or a Notary Public can witness them.' }, { title: 'Hand in your papers', text: registration.company }, { title: 'Pay', text: `Pay GH₵ 585.00, and 1% of your stated capital. ${registration.bank}` }, { title: check, text: 'If all is well, your company is incorporated and you get your certificate.' }],
    costs: [{ label: 'Registration, constitution, Form 3 and beneficial ownership profile', value: 'GH₵ 585.00' }, { label: 'Capital duty', value: '1% of stated capital' }, { label: 'Annual returns, each year', value: 'GH₵ 175.00' }, fastCompany, copy],
    get: companyCert, after: [yearlyCompany, changed, 'Change your auditor after 6 years.'], forms: ['Private-Limited-Company.zip', 'pub_limited.zip'] },
  { slug: 'limited-by-guarantee', label: 'Company limited by guarantee', title: 'Register a company limited by guarantee', text: 'For churches, clubs, associations and social enterprises.',
    lede: 'For groups that do not pay profit to their members, such as churches, clubs, associations and social enterprises.', owners: 'Members, not shareholders', debts: 'Members pay only what they promised', fee: 'GH₵ 490.00', yearly: 'GH₵ 175.00',
    suits: ['Your group has a purpose other than making its members richer.', 'Any money you make goes back into that purpose.', 'You do not need shares or shareholders.'],
    rules: ['The company has no shares and cannot create any.', 'It cannot be set up to make a profit for its members. If members knowingly trade for their own profit, they have to pay the debts themselves.', 'Each member promises an amount. If the company closes, that is the most they have to pay.', 'A private one has 50 members or fewer and uses Form 3B. A public one has no limit and uses Form 3E.'],
    bring: [directors, secretary, accountant, beneficial, 'The amount each member promises to pay if the company closes.'],
    steps: [name, { title: 'Fill in your pack of forms', text: 'Private companies use the pack with Form 3B. Public companies use the pack with Form 3E.' }, { title: 'Get the declarations witnessed', text: 'A Commissioner for Oaths or a Notary Public can witness them.' }, { title: 'Hand in your papers', text: registration.company }, { title: 'Pay', text: `Pay GH₵ 490.00. ${registration.bank}` }, { title: check, text: 'If all is well, you get your certificate.' }],
    costs: [{ label: 'Registration', value: 'GH₵ 490.00' }, { label: 'Annual returns, each year', value: 'GH₵ 175.00' }, fastCompany, copy],
    get: companyCert, after: [yearlyCompany, changed, 'Change your auditor after 6 years.'], forms: ['Private-Limited-by-Guarantee.zip', 'Public-Limited-by-Guarantee.zip'] },
  { slug: 'unlimited-company', label: 'Unlimited company', title: 'Register an unlimited company', text: 'A company whose members can be asked to pay all its debts.',
    lede: 'A company with shares, but with no limit on what its members may have to pay if it owes money.', owners: 'Private: 1 to 50', debts: 'Owners can be asked to pay it', fee: 'Ask an office', yearly: 'GH₵ 175.00',
    suits: ['You want a company that goes on when its owners change.', 'Its members agree to be responsible for its debts.'],
    rules: ['A private unlimited company has up to 50 members and limits who can buy its shares.', 'It cannot invite the public to buy shares or to deposit money.', 'One director must always live in Ghana.'],
    bring: [directors, secretary, accountant, beneficial],
    steps: [name, { title: 'Fill in your pack of forms', text: 'Private companies use the pack with Form 3A. Public companies use the pack with Form 3D.' }, { title: 'Get the declarations witnessed', text: 'A Commissioner for Oaths or a Notary Public can witness them.' }, { title: 'Hand in your papers', text: registration.company }, { title: 'Pay', text: `Ask for the fee before you go to the bank. You also pay 1% of your stated capital. Keep your receipt.` }, { title: check, text: 'If all is well, your company is incorporated and you get your certificate.' }],
    costs: [{ label: 'Registration', value: 'Ask an office before you pay' }, { label: 'Duty', value: '1% of stated capital' }, { label: 'Annual returns, each year', value: 'GH₵ 175.00' }, copy],
    get: companyCert, after: [yearlyCompany, changed, 'Change your auditor after 6 years.'], forms: ['pri_unlimited.zip', 'Public-Unlimited.zip'] },
  { slug: 'external-company', label: 'External company', title: 'Register an external company', text: 'A branch in Ghana of a company from another country.',
    lede: 'For a company formed in another country that opens a place of business in Ghana.', owners: 'The company abroad', debts: 'The company abroad pays it', fee: 'US$ 1,400, paid in cedis', yearly: 'US$ 720, paid in cedis',
    suits: ['Your company already exists in another country.', 'You want a branch in Ghana, not a new company.', 'You have a local manager who lives in Ghana.'],
    rules: ['The name and the purpose must be the same as in the home country.', 'The local manager must always live in Ghana.', 'You can also choose a process agent, who receives letters for the company.'],
    bring: ['The certificate of incorporation from the home country', 'The constitution, charter or other document that sets out how the company is run', 'A power of attorney that appoints the local manager', 'English translations of every document'],
    steps: [{ title: 'Get your documents ready', text: 'A Notary Public must notarise every document. The Ghana Mission in that country, or the nearest one, can endorse them instead.' }, { title: 'Fill in Forms 20 and 21', text: 'Download them, or buy them at an ORC office.' }, { title: 'Hand in your papers', text: 'You can use any ORC office.' }, { title: 'Pay', text: 'Pay the cedi equivalent of US$ 1,400.' }, { title: check, text: 'If all is well, you get your certificate.' }],
    costs: [{ label: 'Registration', value: 'US$ 1,400, paid in cedis' }, { label: 'Group accounts, each year', value: 'US$ 720, paid in cedis' }, { label: 'Fast service, on top of the fee', value: 'US$ 2,000, paid in cedis' }, { label: 'Certified true copy', value: 'US$ 30, paid in cedis' }],
    get: ['A certificate of registration', 'Forms 20 and 21'],
    after: ['File group accounts every year. They cover the parent company, the branch in Ghana and any subsidiaries elsewhere.', 'Use Form 22 or Form 23 if a detail changes. Filing costs US$ 290, paid in cedis.', 'If you leave Ghana, tell the Registrar on Form 25.'], forms: ['FORM-20.pdf', 'FORM-21.pdf'] },
  { slug: 'professional-body', label: 'Professional body', title: 'Register a professional body', text: 'An association of at least 50 trained members of a profession.',
    lede: 'For people who are qualified in the same profession, and want to advance it and keep its standards.', owners: '50 members or more', debts: 'The body itself pays it', fee: 'GH₵ 1,300.00', yearly: 'GH₵ 1,500.00',
    suits: ['Your members are trained and qualified in a recognised profession.', 'You have at least 50 members. Only the President can allow fewer.', 'You will keep a code of ethics and conduct.'],
    bring: ['Your constitution', 'A list of your members today, with their qualifications and addresses', accountant],
    steps: [name, { title: 'Get Form A for professional bodies', text: 'Buy it from the bank inside an ORC office.' }, { title: 'Hand in your papers', text: 'Take the signed form, your constitution and your list of members to the company registration counter.' }, { title: 'Pay', text: `Pay GH₵ 1,300.00. ${registration.bank}` }, { title: check, text: 'If all is well, you get your certificates.' }],
    costs: [{ label: 'Registration', value: 'GH₵ 1,300.00' }, { label: 'Annual returns and certified true copy, each year', value: 'GH₵ 1,500.00' }, { label: 'Certificate of membership', value: 'GH₵ 25.00' }, { label: 'Change of name and certified true copy', value: 'GH₵ 519.00' }, { label: 'Any other change', value: 'GH₵ 100.00' }, copy],
    get: ['A certificate of registration', 'A certificate of professional membership', 'A certified copy of Form A'],
    after: ['File annual returns every year, with your financial statement and a current list of members.', 'Every member renews their membership each year.'], forms: [] },
  { slug: 'second-name', label: 'Second name for a company', title: 'Register a second name for your company', text: 'For a company that wants to trade under another name.',
    lede: 'A company can trade under a name that is not its own. This is called a subsidiary business name, and the company owns it.', owners: 'The company', debts: 'The company pays it', fee: 'GH₵ 130.00', yearly: 'GH₵ 70.00',
    suits: ['You already have a registered company.', 'You want to run a shop, a brand or a service under a different name.', 'You do not want to set up a second company.'],
    bring: ['Form C, filled in', "The company's stamp on the form", "The signature of one of the company's directors, or its secretary"],
    steps: [name, { title: 'Fill in Form C', text: 'Download it, or pick one up from the bank inside an ORC office.' }, { title: 'Hand it in', text: 'Take the signed and stamped form to the business names counter.' }, { title: 'Pay', text: 'Pay GH₵ 130.00 at the bank inside the office. Keep your receipt.' }, { title: check, text: 'If all is well, you get your certificate.' }],
    costs: [{ label: 'Registration', value: 'GH₵ 130.00' }, { label: 'Renewal, each year', value: 'GH₵ 70.00' }, { label: 'Fast service, on top of the fee', value: 'GH₵ 520.00' }, copy],
    get: ['A certificate of registration', 'A certified true copy of Form C'],
    after: ['Renew the name every year. This is separate from your company\'s annual returns.', 'Tell the Registrar within 28 days if a detail changes.'], forms: ['Form-C.pdf'] },
];
export interface Paper { title: string; note: string; file: string; size: string }
/** Forms and packs. ZIP files hold several forms. The sizes were read from orc.gov.gh. */
export const forms: { id: string; title: string; papers: Paper[] }[] = [
  { id: 'register', title: 'Register a business', papers: [
    { title: 'Sole proprietor', note: 'Form A, with a cover note and TIN form', file: 'forms/soleprop-registration.zip', size: '2.0 MB' },
    { title: 'Second name for a company', note: 'Form C', file: 'forms/Form-C.pdf', size: '446 KB' },
    { title: 'Partnership', note: 'Form B, with a cover note and a sheet for extra partners', file: 'forms/Partnership.zip', size: '817 KB' },
    { title: 'Private company limited by shares', note: 'Pack with Form 3', file: 'forms/Private-Limited-Company.zip', size: '2.2 MB' },
    { title: 'Public company limited by shares', note: 'Pack with Form 3C', file: 'forms/pub_limited.zip', size: '2.2 MB' },
    { title: 'Private company limited by guarantee', note: 'Pack with Form 3B', file: 'forms/Private-Limited-by-Guarantee.zip', size: '2.5 MB' },
    { title: 'Public company limited by guarantee', note: 'Pack with Form 3E', file: 'forms/Public-Limited-by-Guarantee.zip', size: '2.5 MB' },
    { title: 'Private unlimited company', note: 'Pack with Form 3A', file: 'forms/pri_unlimited.zip', size: '2.2 MB' },
    { title: 'Public unlimited company', note: 'Pack with Form 3D', file: 'forms/Public-Unlimited.zip', size: '2.9 MB' },
    { title: 'External company', note: 'Form 20', file: 'forms/FORM-20.pdf', size: '178 KB' },
    { title: 'External company, second form', note: 'Form 21', file: 'forms/FORM-21.pdf', size: '113 KB' },
  ] },
  { id: 'constitutions', title: 'Constitutions', papers: [
    { title: 'Private company limited by shares', note: 'Constitution', file: 'forms/PRIVATE-LIMITED-CONSTITUTION.pdf', size: '928 KB' },
    { title: 'Public company limited by shares', note: 'Constitution', file: 'forms/PUBLIC-LIMITED-CONSTITUTION.pdf', size: '740 KB' },
    { title: 'Private company limited by guarantee', note: 'Constitution', file: 'forms/PRIVATE-COMPANY-LIMITED-BY-GUARANTEE.pdf', size: '707 KB' },
    { title: 'Public company limited by guarantee', note: 'Constitution', file: 'forms/PUBLIC-COMPANY-LIMITED-BY-GUARANTEE.pdf', size: '525 KB' },
    { title: 'Private unlimited company', note: 'Constitution', file: 'forms/PRIVATE-UNLIMITED-CONSTITUTION.pdf', size: '862 KB' },
    { title: 'Public unlimited company', note: 'Constitution', file: 'forms/PUBLIC-UNLIMITED-CONSTITUTION.pdf', size: '740 KB' },
  ] },
  { id: 'extra', title: 'Extra sheets for companies', papers: [
    { title: 'Agree to be a director', note: 'Form 26(A)', file: 'forms/FORM-26-A-Consent-to-Act-as-A-Director.pdf', size: '69 KB' },
    { title: 'Agree to be a secretary', note: 'Form 26(B)', file: 'forms/Form-26B-Consent-to-Act-as-A-Secretary.pdf', size: '62 KB' },
    { title: 'Director\'s statutory declaration', note: 'Form 26(C)', file: 'forms/Form-26-C-Statutory-Declaration-Director.pdf', size: '369 KB' },
    { title: 'Add a director', note: 'Companies with shares', file: 'forms/Company-By-Shares-Additional-Director-Form.pdf', size: '418 KB' },
    { title: 'Add a person who takes shares', note: 'Companies with shares', file: 'forms/Additional-SUBSCRIBER-Form-Individuals.pdf', size: '118 KB' },
    { title: 'Add a company that takes shares', note: 'Companies with shares', file: 'forms/Additional-In-Case-the-Subscriber-is-a-Body-Corporate-Form.pdf', size: '112 KB' },
    { title: 'Hold shares in trust for a child', note: 'Companies with shares', file: 'forms/Additional-Shares-In-Trust-for-Minors.pdf', size: '135 KB' },
  ] },
  { id: 'owners', title: 'Beneficial owners', papers: [
    { title: 'Declaration by the company', note: 'BO1', file: 'forms/BO1-Overarching-BO-Form.pdf', size: '274 KB' },
    { title: 'A person who owns or controls it', note: 'BO2', file: 'forms/BO2-Natural-Person-BO-Form.pdf', size: '198 KB' },
    { title: 'A company listed on a stock exchange', note: 'BO3', file: 'forms/BO3-Listed-Company-BO-Form.pdf', size: '163 KB' },
    { title: 'A company owned by government', note: 'BO4', file: 'forms/BO4-Government-BO-Form.pdf', size: '235 KB' },
  ] },
  { id: 'yearly', title: 'Renew and file each year', papers: [
    { title: 'Renew a business name', note: 'Renewal form', file: 'forms/SoleProp-Renewal.pdf', size: '764 KB' },
    { title: 'Renew a partnership', note: 'Renewal form', file: 'forms/Partnership-Renewal.pdf', size: '314 KB' },
    { title: 'Annual returns for companies', note: 'Annual returns form', file: 'forms/ANNUAL-RETURNS-FOR-COMPANIES-LIMITED-BY-SHARES.pdf', size: '1.4 MB' },
  ] },
  { id: 'changes', title: 'Tell us about a change', papers: [
    { title: 'Change the details of a business name', note: 'Form D', file: 'forms/FORM-D-Change-of-Particulars.pdf', size: '332 KB' },
    { title: 'Change the owner of a business name', note: 'Form D', file: 'forms/Form-D-Change-of-Owner.pdf', size: '405 KB' },
    { title: 'Change a company\'s address', note: 'Form 13', file: 'forms/Form13.pdf', size: '342 KB' },
    { title: 'Change a director', note: 'Form 17', file: 'forms/Form17.pdf', size: '427 KB' },
    { title: 'Change a secretary', note: 'Form 17A', file: 'forms/Form17A.pdf', size: '454 KB' },
    { title: 'Change an auditor', note: 'Form 15', file: 'forms/Form-15.pdf', size: '402 KB' },
    { title: 'Special resolution', note: 'For a new name, purpose or constitution', file: 'forms/SPECIAL-RESOLUTION-SR-FORM1.pdf', size: '369 KB' },
    { title: 'Change the details of an external company', note: 'Form 22', file: 'forms/FORM-22.pdf', size: '397 KB' },
    { title: 'Change the details of an external company, second form', note: 'Form 23', file: 'forms/FORM-23.pdf', size: '391 KB' },
  ] },
  { id: 'shares', title: 'Shares and capital', papers: [
    { title: 'Shares paid for with something other than cash', note: 'Form 6', file: 'forms/Form-6.pdf', size: '397 KB' },
    { title: 'New shares issued', note: 'Form 7', file: 'forms/Form-7-Return-Of-Issues-Of-Shares-.pdf', size: '308 KB' },
    { title: 'Change in stated capital', note: 'Form 8', file: 'forms/Form-8-Particulars-Of-Alteration-In-The-Stated-Capital-Of-A-Company.pdf', size: '775 KB' },
  ] },
  { id: 'loans', title: 'Mortgages and charges', papers: [
    { title: 'Mortgage or charge created by a company', note: 'Form 9', file: 'forms/Form-9.pdf', size: '390 KB' },
    { title: 'Debentures with a charge', note: 'Form 9A', file: 'forms/Form-9A.pdf', size: '389 KB' },
    { title: 'Details of a mortgage or charge', note: 'Form 9B', file: 'forms/Form-9B.pdf', size: '394 KB' },
    { title: 'Declaration about a memorandum', note: 'Form 10', file: 'forms/Form-10.pdf', size: '411 KB' },
    { title: 'Declaration that a charge is paid off', note: 'Form 10A', file: 'forms/Form-10A.pdf', size: '384 KB' },
    { title: 'A receiver or manager is appointed', note: 'Form 11', file: 'forms/Form-11.pdf', size: '387 KB' },
    { title: 'Someone takes possession of property', note: 'Form 11A', file: 'forms/Form-11A.pdf', size: '390 KB' },
  ] },
  { id: 'closing', title: 'Close an external company', papers: [
    { title: 'The parent company is being closed', note: 'Form 24', file: 'forms/FORM-24.pdf', size: '393 KB' },
    { title: 'The company no longer works in Ghana', note: 'Form 25', file: 'forms/FORM-25.pdf', size: '395 KB' },
  ] },
  { id: 'again', title: 'Re-register an older business', papers: [
    { title: 'Sole proprietor', note: 'Re-registration Form A', file: 'forms/re-soleprop.zip', size: '1.1 MB' },
    { title: 'Partnership', note: 'Re-registration Form B', file: 'forms/re-partnership.zip', size: '1.1 MB' },
    { title: 'Second name for a company', note: 'Re-registration Form C', file: 'forms/RE-REGISTRATION-Form-C.pdf', size: '444 KB' },
    { title: 'Private company limited by shares', note: 'Re-registration Form 3', file: 'forms/re-PrivateLimitedCompany.zip', size: '1.7 MB' },
    { title: 'Public company limited by shares', note: 'Re-registration Form 3C', file: 'forms/re-pub_limited.zip', size: '1.7 MB' },
    { title: 'Private company limited by guarantee', note: 'Re-registration Form 3B', file: 'forms/Re-PrivateLimited-by-Guarantee.zip', size: '2.0 MB' },
    { title: 'Public company limited by guarantee', note: 'Re-registration Form 3E', file: 'forms/re-PublicLimitedbyGuarantee.zip', size: '2.0 MB' },
    { title: 'Private unlimited company', note: 'Re-registration Form 3A', file: 'forms/re-pri_unlimited.zip', size: '1.7 MB' },
    { title: 'Public unlimited company', note: 'Re-registration Form 3D', file: 'forms/re-public-unlimited.zip', size: '2.0 MB' },
    { title: 'External company', note: 'Re-registration Form 20', file: 'forms/RE-REGISTRATION-FORM-20.pdf', size: '454 KB' },
  ] },
  { id: 'tax', title: 'Tax Identification Number (TIN)', papers: [
    { title: 'For a person', note: 'Taxpayer registration form', file: 'forms/Taxpayer-registration-form-individual.pdf', size: '217 KB' },
    { title: 'For an organisation', note: 'Taxpayer registration form', file: 'forms/Taxpayer-registration-form-organisation.pdf', size: '180 KB' },
  ] },
];
export const paper = (name: string) => forms.flatMap((g) => g.papers).find((p) => p.file === `forms/${name}`)!;
export const laws = [
  { title: 'Companies Act, 2019', number: 'Act 992', text: 'The main law on companies, from how to set one up to how to close it.', file: 'legislation/Act-992.pdf', size: '2.4 MB' },
  { title: 'Companies Regulations, 2023', number: 'L.I. 2473', text: 'The detailed rules and forms under the Companies Act.', file: 'legislation/COMPANIES-REGULATIONS-2023.pdf', size: '5.2 MB' },
  { title: 'Registration of Business Names Act, 1962', number: 'Act 151', text: 'Who must register a business name, and when to renew it.', file: 'legislation/REGISTRATION-OF-BUSINESS-NAMES-ACT-1962-Act-151.pdf', size: '135 KB' },
  { title: 'Incorporated Private Partnerships Act, 1962', number: 'Act 152', text: 'How partnerships are set up, run and closed.', file: 'legislation/INCORPORATED-PRIVATE-PARTNERSHIPS-ACT-1962-Act152.pdf', size: '199 KB' },
  { title: 'Professional Bodies Registration Decree, 1973', number: 'N.R.C.D. 143', text: 'Which professional bodies must register, and how.', file: 'legislation/PROFESSIONAL-BODIES-REGISTRATION-DECREE-1973-NRCD-143.pdf', size: '487 KB' },
  { title: 'Corporate Insolvency and Restructuring Act, 2020', number: 'Act 1015', text: 'Help for companies in trouble, and how insolvent ones are closed.', file: 'legislation/CIRA-1015.pdf', size: '769 KB' },
  { title: 'Corporate Insolvency and Restructuring (Amendment) Act, 2020', number: 'Act 1031', text: 'Changes to Act 1015.', file: 'legislation/CIRA-Amendment.pdf', size: '195 KB' },
];
export const otherLaws: Paper[] = [
  { title: 'Data Protection Act, 2012', note: 'Act 843', file: 'legislation/data-protection-act-2012-act-843.pdf', size: '372 KB' },
  { title: 'Cybersecurity Act, 2020', note: 'Act 1038', file: 'legislation/Cybersecurity-Act2020-Act1038.pdf', size: '25.5 MB' },
  { title: 'Electronic Transactions Act, 2008', note: 'Act 772', file: 'legislation/Electronic_Transactions_Act_no_772_2008.pdf', size: '395 KB' },
  { title: 'Electronic Communications Act, 2008', note: 'Act 775', file: 'legislation/Electronic-Communications-Act-775.pdf', size: '381 KB' },
  { title: 'Ghana Investment Promotion Centre Act, 2013', note: 'Act 865', file: 'legislation/GHANA-INVESTMENT-PROMOTION-CENTRE-GIPC-ACT-865.pdf', size: '1.2 MB' },
  { title: 'Securities Industry Act, 2016', note: 'Act 929', file: 'legislation/SECURITIES-INDUSTRY-ACT-2016-ACT-929.pdf', size: '488 KB' },
];
export const documents = {
  feeList: { title: '2026 list of fees and charges', note: '', file: 'forms/FINAL-FEES-AND-CHARGES-2026.pdf', size: '549 KB' },
  rtiManual: { title: 'Right to information manual, 2026', note: '', file: 'annual-report/orc-rti-manual.pdf', size: '678 KB' },
  report: { title: 'Annual report, 2025', note: '', file: 'annual-report/orc-2025-annual-report.pdf', size: '15.1 MB' },
  bulletin48: { title: 'Companies Bulletin, volume 48', note: 'Companies that may be struck off', file: 'publications/companies-bulletin-v48.pdf', size: '483 KB' },
  bulletin49: { title: 'Companies Bulletin, volume 49', note: 'Companies that were struck off and dissolved', file: 'publications/companies-bulletin-v49.pdf', size: '432 KB' },
} satisfies Record<string, Paper>;

/** What to file when something changes in a company. */
export interface Change { id: string; label: string; file: string; steps: string[]; fee: string; forms: string[] }
export const changes: Change[] = [
  { id: 'directors', label: 'A director or the secretary', file: 'Form 17 or 17A', fee: 'GH₵ 100.00', forms: ['Form17.pdf', 'Form17A.pdf'], steps: ['A written resolution from the company.', 'Form 17 for a director, or Form 17A for the secretary.', 'If they resigned: the letter of resignation.', 'If they died: a copy of the death certificate.', 'If they stopped doing the job: copies of the letters that asked them to come back.'] },
  { id: 'address', label: 'The address or contact details', file: 'Form 13', fee: 'GH₵ 100.00', forms: ['Form13.pdf'], steps: ['An ordinary or written resolution.', 'Form 13, with the digital address, postal address, phone numbers, email address and website.'] },
  { id: 'auditor', label: 'The auditor', file: 'Form 15', fee: 'GH₵ 100.00', forms: ['Form-15.pdf'], steps: ['A letter of consent from the new auditor. They must be certified by the Institute of Chartered Accountants, Ghana, and registered as a sole proprietor or a partnership.', 'Form 15.'] },
  { id: 'name', label: 'The company name', file: 'Special resolution', fee: 'GH₵ 529.00', forms: ['SPECIAL-RESOLUTION-SR-FORM1.pdf'], steps: ['A special resolution.', "A shareholders' resolution."] },
  { id: 'purpose', label: 'What the company does', file: 'Special resolution', fee: 'GH₵ 100.00', forms: ['SPECIAL-RESOLUTION-SR-FORM1.pdf'], steps: ['A special resolution.', "A shareholders' resolution."] },
  { id: 'constitution', label: 'The constitution', file: 'Special resolution', fee: 'GH₵ 100.00', forms: ['SPECIAL-RESOLUTION-SR-FORM1.pdf'], steps: ['A special resolution.', "A shareholders' resolution.", 'The constitution that is registered now.'] },
  { id: 'shares', label: 'Who owns the shares', file: 'Transfer agreement', fee: 'GH₵ 100.00', forms: [], steps: ['A transfer agreement, stamped at the Lands Commission, Valuation Division.', 'The share certificate.', "A shareholders' resolution."] },
  { id: 'capital', label: 'The stated capital, or new shares', file: 'Form 6, 7 or 8', fee: 'GH₵ 100.00 for each form', forms: ['Form-6.pdf', 'Form-7-Return-Of-Issues-Of-Shares-.pdf', 'Form-8-Particulars-Of-Alteration-In-The-Stated-Capital-Of-A-Company.pdf'], steps: ['Form 8 if the stated capital changes.', 'Form 7 if the company issues new shares.', 'Form 6 if shares are paid for with something other than cash.'] },
  { id: 'loans', label: 'A mortgage or other charge', file: 'Form 9', fee: 'GH₵ 100.00, or GH₵ 70.00 when it is paid off', forms: ['Form-9.pdf', 'Form-9A.pdf', 'Form-9B.pdf', 'Form-10A.pdf'], steps: ['Form 9, with the details of the mortgage, charge or debenture.', 'When it is paid off, a memorandum of satisfaction.'] },
];

/** Fees by what people want to do. From the 2026 list. */
export const fees: { id: string; title: string; note?: string; rows: [string, string][] }[] = [
  { id: 'register', title: 'Register', rows: [['Business name or second name for a company', 'GH₵ 130.00'], ['Partnership', 'GH₵ 270.00'], ['Company limited by guarantee', 'GH₵ 490.00'], ['Company limited by shares', 'GH₵ 585.00, and 1% of stated capital'], ['Professional body', 'GH₵ 1,300.00'], ['External company', 'US$ 1,400'], ['Certified true copy', 'GH₵ 30.00'], ['Certified true copy, external company', 'US$ 30']] },
  { id: 'yearly', title: 'Renew and file each year', rows: [['Renew a business name', 'GH₵ 70.00'], ['Renew a partnership', 'GH₵ 100.00'], ['Annual returns for a company', 'GH₵ 175.00'], ['Annual returns for a professional body, with a certified true copy', 'GH₵ 1,500.00'], ['Group accounts for an external company', 'US$ 720']] },
  { id: 'changes', title: 'Tell us about a change', rows: [['Details of a business name (Form D)', 'GH₵ 70.00'], ['Owner or name of a business (Form D)', 'GH₵ 75.00'], ['Company name', 'GH₵ 529.00'], ['Director or secretary (Form 17 or 17A)', 'GH₵ 100.00'], ['Address (Form 13)', 'GH₵ 100.00'], ['Auditor (Form 15)', 'GH₵ 100.00'], ['Purpose, constitution or shares (special resolution)', 'GH₵ 100.00'], ['Transfer of shares', 'GH₵ 100.00'], ['Form 6, 7, 8 or 9', 'GH₵ 100.00 each'], ['A mortgage or charge that is paid off', 'GH₵ 70.00'], ['Turn a company limited by shares into one limited by guarantee', 'GH₵ 520.00'], ['External company (Form 22 or 23)', 'US$ 290'], ['Name of a professional body, with a certified true copy', 'GH₵ 519.00'], ['Put a firm back on the register', 'GH₵ 100.00']] },
  { id: 'fast', title: 'Fast service', note: 'You pay this on top of the normal fee.', rows: [['Register a business name', 'GH₵ 520.00'], ['Register a company limited by shares or by guarantee', 'GH₵ 1,300.00'], ['Register an external company', 'US$ 2,000'], ['File or change something for a business name', 'GH₵ 520.00'], ['File or change something for a company or partnership', 'GH₵ 650.00'], ['Group accounts for an external company', 'US$ 1,000'], ['Changes for an external company', 'US$ 500']] },
  { id: 'penalties', title: 'Penalties', rows: [['Annual returns not filed for 1 to 4 years', 'GH₵ 1,000.00'], ['Annual returns not filed for 5 years or more', 'GH₵ 2,000.00'], ['Beneficial owners not filed', 'GH₵ 500.00']] },
  { id: 'search', title: 'Search the register', rows: [['Business name or partnership', 'GH₵ 30.00'], ['Company', 'GH₵ 30.00'], ["A company's charges or insolvency", 'GH₵ 150.00'], ['Companies Bulletin, electronic copy', 'GH₵ 13.00'], ['Companies Bulletin, printed, under 100 pages', 'GH₵ 25.00'], ['Companies Bulletin, printed, over 100 pages', 'GH₵ 50.00']] },
  { id: 'closing', title: 'Close, merge or restructure', rows: [['Publish the closing of a company in the Companies Bulletin', 'GH₵ 500.00'], ['Publish that an external company has left Ghana', 'GH₵ 800.00'], ['Official liquidation', "7.8% of the value of the company's assets"], ['Certificate of merger', 'GH₵ 2,000.00'], ['Register as an insolvency practitioner', 'GH₵ 4,000.00'], ["Renew an insolvency practitioner's licence", 'GH₵ 2,000.00']] },
];

export interface Office { id: string; name: string; region: string; address: string; near?: string; digital?: string; post?: string; phones: string[]; email: string; map: string; note?: string }
const pin = (id: string) => `https://maps.app.goo.gl/${id}`;
const main = ['0308 249 841', '059 952 5774'];
export const offices: Office[] = [
  { id: 'accra', name: 'Accra, head office', region: 'Greater Accra', address: "Registrar-General's Department premises, Accra", near: 'Opposite the Ghana News Agency, near Tema Station', digital: 'GA-143-6447', post: 'P.O. Box 2559, Accra', phones: main, email: contact.email, map: pin('qRRqo8rPbPoL1PXG8') },
  { id: 'tema', name: 'Tema', region: 'Greater Accra', address: 'Plot No. IND/A/23/1, Heavy Industrial Area, Tema', phones: main, email: contact.email, map: pin('kiDtkpC8geE89Zzn7') },
  { id: 'kumasi', name: 'Kumasi', region: 'Ashanti', address: 'Fuller Road, Adum, Kumasi', near: 'Opposite Kumasi Catering Rest House', digital: 'AK-037-0138', post: 'P.O. Box KS 15488, Kumasi', phones: ['0322 496 438', '0322 496 437', '0322 496 434'], email: 'ksi.info@orc.gov.gh', map: pin('4jxkKEPj62z4Kzt28') },
  { id: 'sekondi-takoradi', name: 'Sekondi-Takoradi', region: 'Western', address: '3rd Floor, National Communications Authority Building, Ketan Road, Sekondi-Takoradi', phones: ['054 491 8887', '050 441 4477'], email: contact.email, map: pin('1wJhTbL4djeJkWjp7'), note: 'This office moved here on 31 July 2026.' },
  { id: 'sunyani', name: 'Sunyani', region: 'Bono', address: '2nd Floor, SSNIT Building, Sunyani', near: 'Opposite Telecel', digital: 'BS-0006-4539', post: 'PMB, Sunyani', phones: ['053 073 3402', '053 073 2068'], email: 'info.sny@orc.gov.gh', map: pin('G18wQg2EYpQ2HsTF8') },
  { id: 'tamale', name: 'Tamale', region: 'Northern', address: 'Inside the Regional Coordinating Council, Tamale', digital: 'NT-0066-0976', post: 'P.O. Box 2344, Tamale', phones: ['0372 095 290'], email: 'tml.info@orc.gov.gh', map: pin('nDEv4rfY172FWy7Q7') },
  { id: 'kasoa', name: 'Kasoa service desk', region: 'Central', address: 'UMB Centre for Businesses, Kasoa Zongo 772/3, Kasoa', near: 'Near Pink FM, opposite Quantum filling station', phones: main, email: contact.email, map: pin('nYEtT4v1X4oGz2cCA'), note: 'You can register, renew, file annual returns, change details and reprint documents here.' },
];

export const people = [
  { name: 'Maame Samma Peprah Esq.', role: 'Registrar of Companies', photo: 'maame-samma-peprah' },
  { name: 'Benjamin Zigorsh-Nyakpenu Esq.', role: 'Deputy Registrar of Companies', photo: 'benjamin-zigorsh-nyakpenu' },
  { name: 'Rebecca Aryeetey Smith Esq.', role: 'Head of Legal', photo: 'rebecca-aryeetey-smith' },
  { name: 'Yayra Adzo Banini', role: 'Director, Registration and Licensing', photo: 'yayra-adzo-banini' },
  { name: 'Jones Ansah', role: 'Director, Liquidation and Insolvency', photo: 'jones-ansah' },
  { name: 'George Fiadzigbey', role: 'Director, Human Resource', photo: 'george-fiadzigbey' },
  { name: 'Vivian Ampere', role: 'Head, Finance', photo: 'vivian-ampere' },
  { name: 'Cynthia Esinu Akpe-Doe', role: 'Head of Information Technology', photo: 'cynthia-akpe-doe' },
  { name: 'Josephine Sitsofe Tsekpo', role: 'Head, Corporate Affairs and Communications', photo: 'josephine-sitsofe-tsekpo' },
  { name: 'Love Afia Kesewa Yeboah', role: 'Head, Policy Planning, Research, Monitoring and Evaluation', photo: 'love-afia-kesewa-yeboah' },
  { name: 'Prince Kakah', role: 'Head, Internal Audit Unit', photo: 'prince-kakah' },
];
export const departments = [
  ['Registration and Licensing', 'Checks applications, issues certificates and keeps the register up to date.'],
  ['Inspections and Compliance', 'Visits businesses, finds those that break the rules and lists companies to remove from the register.'],
  ['Insolvency and Liquidation Services', 'Oversees the closing and rescue of companies, and licenses insolvency practitioners.'],
  ['Legal Affairs', 'Advises the Office on the law and works with the Attorney General on court cases.'],
  ['Client Services Unit', 'Answers questions in person, by phone, by email and by live chat.'],
  ['Corporate Affairs and Communications', 'Teaches the public about registration and shares news from the Office.'],
  ['Policy Planning, Research, Monitoring and Evaluation', "Plans the Office's work and budget, and measures how well it does."],
  ['Information Technology', 'Runs the systems that hold the register.'],
  ['Finance, Human Resources, Procurement and General Administration', "Look after the Office's money, staff, buying, buildings and records."],
  ['Internal Audit Unit', 'Checks that the Office manages its money and its risks properly.'],
] as const;

export interface Story { slug: string; title: string; date: string; kind: 'News' | 'Notice'; text: string; picture?: string; body: string[]; list?: string[]; next?: { label: string; path: string } }
export const stories: Story[] = [
  { slug: 'plans-for-2027', title: 'Registrar sets out plans for 2027', date: '2026-12-18', kind: 'News', picture: 'carols', text: 'More help for young business owners, and a push to bring companies up to date.',
    body: ['The Office will do more in 2027 to teach young people how to run a business within the law, the Registrar of Companies, Maame Samma Peprah, has said. University students who run businesses will get special attention.', 'The Registrar spoke to the media at the Office\'s Nine Lessons and Carols Night. She said the main challenge in 2026 was companies that are on the register but do not follow the rules.', 'Registrations grew in 2026. The Registrar put this down partly to training and public education in regions where the Office has no branch.', 'The Office will also:'], list: ['work to match international standards', 'make sure registered companies keep to the law', 'explain the insolvency law to the public, above all the part that helps companies in trouble.'], next: { label: 'Start a business', path: 'start/' } },
  { slug: 'companies-not-operating', title: 'Companies told to show they are still working', date: '2026-12-02', kind: 'Notice', text: 'Listed companies have two months to reply, or they may be struck off the register.',
    body: ['The Registrar has published a list of companies that do not seem to be in business. The notice was given under section 289(1) of the Companies Act, 2019 (Act 992).', 'There are 45,688 companies on the list. If yours is one of them, you have two months from 2 December 2026 to:'], list: ['write to the Office to say that the company is active', 'update its records on the right forms', 'file every annual return and beneficial ownership form that is missing.'], next: { label: 'Check your company and reply', path: 'close/struck-off/' } },
  { slug: 'audit-committee', title: 'New Audit Committee takes office', date: '2026-12-01', kind: 'News', picture: 'audit', text: 'Five members will watch over how the Office manages its money and its risks.',
    body: ['A new five-member Audit Committee took office on 1 December 2026, after the last committee\'s term ended.', 'Isaac Offoe chairs the committee. The other members are Prof. William Atuilik, Eric Nipah, Roger Apaya and Eric Akuetteh Ahele.', 'The Acting Director-General of the Internal Audit Agency, Conrad Z. Dumbah, gave the members their oaths. The committee works under sections 86, 87 and 88 of the Public Financial Management Act, 2016 (Act 921).'], next: { label: 'How the Office is run', path: 'about/' } },
  { slug: 'renew-by-17-january', title: 'Renew your business name by 17 January 2027', date: '2026-11-04', kind: 'Notice', text: 'Names that are not renewed by then will be removed from the register.',
    body: ['Every business name has to be renewed each year. The Registrar will remove the names that are still not renewed on 17 January 2027.', 'After that, the business is no longer registered. Trading under a name that has been removed can break the law.', 'Before 17 January 2027:'], list: ['renew at any ORC office, or dial *222# on your phone', 'pay every renewal fee you owe', 'update your address and your line of business, if they have changed.'], next: { label: 'How to renew', path: 'run/renew/' } },
  { slug: 'strike-off-notices', title: '453 companies may be struck off, and 323 are dissolved', date: '2026-11-04', kind: 'Notice', text: 'Both lists are in the Companies Bulletin of 15 October 2026.',
    body: ['Volume 48 of the Companies Bulletin lists 453 companies that the Registrar plans to strike off. They have three months from 15 October 2026 to give a reason why they should stay on the register.', 'Volume 49 lists 323 companies that have been struck off and dissolved. An earlier notice, in volume 40, asked them for a reason to stay. None was given.', 'If your company is on either list, call the Office or visit any branch.'], next: { label: 'Check your company', path: 'close/struck-off/' } },
  { slug: 'kasoa-desk', title: 'Register and renew at the UMB branch in Kasoa', date: '2026-07-29', kind: 'News', text: 'A new service desk saves people in Kasoa the trip to Accra.',
    body: ['The Office opened a service desk at the UMB branch in Kasoa on 27 July 2026, together with Universal Merchant Bank.', 'At the desk you can:'], list: ['register a business name or a company', 'renew a business name and file annual returns', 'change the details of a business or company', 'reprint registration documents.'], next: { label: 'Find an office', path: 'offices/#kasoa' } },
  { slug: 'sekondi-takoradi-move', title: 'Sekondi-Takoradi office has moved', date: '2026-07-29', kind: 'News', text: 'It is now in the National Communications Authority Building on Ketan Road.',
    body: ['The Sekondi-Takoradi office moved on 31 July 2026. It is now on the 3rd floor of the National Communications Authority Building, Ketan Road.', 'The new office offers every service, from registration to annual returns, changes and insolvency.'], next: { label: 'Address and phone numbers', path: 'offices/#sekondi-takoradi' } },
  { slug: 'call-centre-training', title: 'Call centre staff train to give better answers', date: '2026-07-28', kind: 'News', picture: 'call-centre', text: 'Three days of training on calls, complaints and customer care.',
    body: ['Call centre staff and officers from the main departments trained together in Accra from 24 to 26 July 2026.', 'They worked on handling calls, settling complaints quickly and checking the quality of their answers. Mabel Tumfo, Head of the Call Centre, told them that each call is a chance to build public trust.'], next: { label: 'Contact the call centre', path: 'contact/' } },
  { slug: 'corporate-fraud', title: 'Registrar and police join forces against company fraud', date: '2026-06-17', kind: 'News', text: 'They will share information on forged papers, stolen identities and changed records.',
    body: ['The Office and the Criminal Investigations Department (CID) of the Ghana Police Service have agreed to work more closely to stop company fraud, and to investigate and prosecute it.', 'They met at CID Headquarters. They talked about forged documents, identity theft, people who pretend to be company officials, and company records that are changed without permission.', 'The Director-General of the CID, COP Lydia Yaako Donkor, said the police are ready to help protect the register.'], next: { label: 'Keep your company\'s details right', path: 'run/changes/' } },
  { slug: 'small-companies-audit', title: 'Small companies can file a simpler audit report', date: '2026-04-28', kind: 'Notice', text: "Some small companies do not need a full audit with their annual returns.",
    body: ['Small companies that qualify do not need a full audit. They can send a shorter review report from an auditor with their annual returns. This comes from Directive No. 5, issued on 22 January 2025.', 'In 2026 the Office also gave companies whose financial year ends on 31 December more time to file. The last day moved from 30 April to 30 June 2026.', 'Call the Office to ask if your company qualifies.'], next: { label: 'File annual returns', path: 'run/annual-returns/' } },
];

export const questions: { title: string; items: { q: string; a: string[]; list?: string[]; link?: { label: string; path: string } }[] }[] = [
  { title: 'Starting a business', items: [
    { q: 'How much does it cost to register a business?', a: ['A business name for one person costs GH₵ 130.00. A partnership costs GH₵ 270.00. A company limited by shares costs GH₵ 585.00, and 1% of its stated capital.'], link: { label: 'See all fees', path: 'fees/' } },
    { q: 'What do I need to bring?', a: ['To register a business name, bring your Ghana Card, your TIN, the digital address of the business, your home and business addresses, and the name you want. A company needs more papers.'], link: { label: 'Choose your type of business', path: 'start/' } },
    { q: 'What is a company limited by guarantee?', a: ['It is a company for a purpose, not for profit for its members. It has no shares and pays no dividends. Each member promises an amount, and pays no more than that if the company closes. Churches, clubs and associations often use it.'], link: { label: 'Register a company limited by guarantee', path: 'start/limited-by-guarantee/' } },
    { q: 'What is an ISIC code?', a: ['It is a number that says what kind of work a business does. ISIC stands for International Standard Industrial Classification. If you do not know your code, write a short description of your work on the form.'] },
  ] },
  { title: 'Running a business', items: [
    { q: 'Can I renew my business name without going to an office?', a: ['Yes. Dial *222# on any mobile phone. You do not need the internet.'], link: { label: 'Renew your registration', path: 'run/renew/' } },
    { q: 'When are my first annual returns due?', a: ['After 18 months. After that, a company files every year.'], link: { label: 'File annual returns', path: 'run/annual-returns/' } },
    { q: 'How long is my electronic certificate in my online account?', a: ['14 days. Print or save it in that time. After that you have to pay for another 14 days.'] },
    { q: 'Do I need an account to search for a name online?', a: ['No. Anyone can search for a name. It does not cover every record, so the Registrar still has to approve your name. You need an account for the other online services.'], link: { label: 'Choose a name', path: 'start/choose-a-name/' } },
  ] },
  { title: 'Beneficial owners', items: [
    { q: 'What is a beneficial owner?', a: ['A living person who owns or controls a company in the end. They may own shares, or they may have a strong say in big decisions. A company can have several, or none.'], link: { label: 'Who counts as a beneficial owner', path: 'run/beneficial-owners/' } },
    { q: 'Do sole proprietors and partnerships have to report them?', a: ['No. Only companies do. That includes companies limited by shares or by guarantee, unlimited companies and external companies.'] },
    { q: 'Can a beneficial owner keep their details private?', a: ['Yes, if there is an immediate threat to them or their family. They have to give evidence, such as a police report.'], link: { label: 'Ask to keep details private', path: 'run/beneficial-owners/#private' } },
  ] },
];

export const start: Entry[] = [
  { label: 'Find your type of business', path: 'start/', text: 'Answer a question or two, or compare every type.' },
  ...types.map((t) => ({ label: t.label, path: `start/${t.slug}/`, text: t.text })),
  { label: 'Choose a name', path: 'start/choose-a-name/', text: 'The rules for names, and how to check one.' },
  { label: 'Owners from other countries', path: 'start/foreign-owners/', text: 'How much capital foreign owners need, and who else to register with.' },
];
export const run: Entry[] = [
  { label: 'Keep your registration up to date', path: 'run/', text: 'What to do each year, and when something changes.' },
  { label: 'Renew a business name or partnership', path: 'run/renew/', text: 'Every year, by phone with *222# or at an office.' },
  { label: 'File annual returns', path: 'run/annual-returns/', text: 'Every company files once a year, with its financial statements.' },
  { label: 'Change your details', path: 'run/changes/', text: 'Directors, address, name, shares and more.' },
  { label: 'Report beneficial owners', path: 'run/beneficial-owners/', text: 'Tell the Registrar who really owns or controls your company.' },
  { label: 'Merge companies', path: 'run/merge/', text: 'Join two or more companies together.' },
  { label: 'Re-register an older business', path: 'run/re-register/', text: 'For businesses registered before 5 December 2011. It is free.' },
];
export const close: Entry[] = [
  { label: 'Close a business', path: 'close/', text: 'Find the right way to close.' },
  { label: 'Close a company', path: 'close/company/', text: 'For companies that can pay what they owe, and those that cannot.' },
  { label: 'Get help for a company in trouble', path: 'close/rescue/', text: 'Time and help to recover, before you think of closing.' },
  { label: 'Struck-off companies', path: 'close/struck-off/', text: 'Check if your company is on a list, and what to do.' },
];
export const about: Entry[] = [
  { label: 'What the Office does', path: 'about/', text: 'Its job, its values and its departments.' },
  { label: 'Leadership', path: 'about/leadership/', text: 'The Registrar and the management team.' },
  { label: 'The law', path: 'about/law/', text: 'Acts and regulations to download.' },
  { label: 'Right to information', path: 'about/right-to-information/', text: 'How to ask for information the Office holds.' },
];
export const help: Entry[] = [
  { label: 'Fees', path: 'fees/', text: 'What every service costs, and the penalties.' },
  { label: 'Forms', path: 'forms/', text: 'Every form, ready to download.' },
  { label: 'Offices', path: 'offices/', text: 'Seven places to visit, with addresses and phone numbers.' },
  { label: 'Fast service', path: 'fast-service/', text: 'Pay more at the Prestige Center and wait less.' },
  { label: 'Common questions', path: 'help/', text: 'Short answers about registering, renewing and owners.' },
  { label: 'Contact', path: 'contact/', text: 'Call, WhatsApp, email or visit.' },
];
export const site: Entry[] = [
  { label: 'Privacy', path: 'privacy/', text: 'What this website collects, and why.' }, { label: 'Cookies', path: 'cookies/', text: 'Choose which cookies you allow.' },
  { label: 'Accessibility', path: 'accessibility/', text: 'How easy this website is to use, and how to report a problem.' }, { label: 'Site map', path: 'site-map/', text: 'Every page on this website.' },
];
const inside = (items: Entry[]) => items.map(({ label, path }) => ({ label, path }));

export const agency: Agency = {
  key: 'registrar', name: 'Office of the Registrar of Companies', short: 'ORC', parent: 'Republic of Ghana', source: 'orc.gov.gh', mark, tone: 'green', search: true, cookie: 'gs-registrar-cookies', problem: 'contact/',
  menu: [
    { label: 'Start', path: 'start/', links: inside(start) },
    { label: 'Run', path: 'run/', links: inside(run) },
    { label: 'Close', path: 'close/', links: inside(close) },
    { label: 'Fees', path: 'fees/' },
    { label: 'Forms', path: 'forms/' },
    { label: 'Offices', path: 'offices/' },
  ],
  quick: [{ label: 'About', path: 'about/' }, { label: 'News', path: 'news/' }, { label: 'Help', path: 'help/' }, { label: 'Contact', path: 'contact/' }],
  columns: [
    { title: 'Your business', links: [{ label: 'Start a business', path: 'start/' }, { label: 'Renew with *222#', path: 'run/renew/' }, { label: 'File annual returns', path: 'run/annual-returns/' }, { label: 'Close a business', path: 'close/' }] },
    { title: 'The Office', links: [{ label: 'About', path: 'about/' }, { label: 'Leadership', path: 'about/leadership/' }, { label: 'News', path: 'news/' }, { label: 'The law', path: 'about/law/' }, { label: 'Right to information', path: 'about/right-to-information/' }] },
  ],
  contact: { address: contact.address, digitalAddress: contact.digitalAddress, phone: contact.phone, email: contact.email, hours: contact.hours },
  social, legal: inside(site),
};

/** Everything the search looks through. */
const kind = (items: Entry[], label: string, more: (i: Entry) => string = () => '') => items.map((i) => ({ ...i, kind: label, more: more(i) }));
export const index = [
  ...kind(start, 'Start a business', (i) => { const t = types.find((x) => i.path === `start/${x.slug}/`); return t ? [...t.suits, ...t.bring, ...t.forms, 'register incorporate one-man business ngo church'].join(' ') : 'compare which type register'; }),
  ...kind(run, 'Run a business', (i) => ({ 'run/renew/': 'ussd 222 renewal expired business name fee', 'run/changes/': changes.map((c) => `${c.label} ${c.file}`).join(' '), 'run/annual-returns/': 'penalty audit financial statements late', 'run/beneficial-owners/': 'bo pep politically exposed person' } as Record<string, string>)[i.path] ?? ''),
  ...kind(close, 'Close a business', () => 'liquidation winding up dissolve dissolution insolvency bankrupt strike off'),
  ...kind(help, 'Help', (i) => i.path === 'forms/' ? forms.flatMap((g) => g.papers.map((p) => `${p.title} ${p.note}`)).join(' ') : i.path === 'offices/' ? offices.map((o) => `${o.name} ${o.region} ${o.address}`).join(' ') : i.path === 'fees/' ? 'cost price charges payment penalty certified copy search' : ''),
  ...kind(about, 'About', (i) => i.path === 'about/leadership/' ? people.map((p) => `${p.name} ${p.role}`).join(' ') : i.path === 'about/law/' ? laws.map((l) => `${l.title} ${l.number}`).join(' ') : 'rti foi departments mandate'),
  { label: 'News and notices', path: 'news/', text: 'What is new at the Office, and public notices.', kind: 'News', more: '' },
  ...stories.map((s) => ({ label: s.title, path: `news/${s.slug}/`, text: s.text, kind: s.kind, more: '' })),
  ...kind(site, 'This website'),
];
