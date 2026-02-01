import { FooterLink } from './footer-link';

export const Footer = () => {
  return (
    <footer className="min-h-10 bg-foreground text-secondary">
      <ul className="w-full flex justify-between p-20 border-b border-stone-700">
        <li>
          <ul className="w-full flex flex-col gap-1">
            <li>
              <FooterLink href="#" label="About Us"/>
            </li>
            <li>
              <FooterLink href="#" label="Contact Us"/>
            </li>
          </ul>
        </li>
        <li>
          <ul className="w-full flex flex-col gap-1">
            <li>
              <FooterLink href="#" label="Cancellation and Returns"/>
            </li>
            <li>
              <FooterLink href="#" label="Track your order"/>
            </li>
            <li>
              <FooterLink href="#" label="FAQ"/>
            </li>
          </ul>
        </li>
        <li />
        <li>
          <p className="text-2xl font-bold">Shop.com</p>
        </li>
      </ul>
      <div className="py-5">
        <p className="text-center text-sm">© 2025 Ashish Kumar Saini.</p>
      </div>
    </footer>
  );
};