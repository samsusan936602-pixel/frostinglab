import React from "react";

export function VisaIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Visa">
      <rect width="48" height="32" rx="4" fill="#1A1F71" />
      <path d="M20.5 22L22.3 10H25.1L23.3 22H20.5Z" fill="white" />
      <path d="M33.5 10.4C32.9 10.2 32 10 30.9 10C28.1 10 26.1 11.4 26.1 13.5C26.1 15 27.5 15.8 28.5 16.3C29.5 16.8 29.9 17.1 29.9 17.6C29.9 18.3 29 18.6 28.2 18.6C27.1 18.6 26.5 18.4 25.6 18L25.2 17.8L24.8 20.2C25.5 20.5 26.7 20.8 28 20.8C31 20.8 33 19.4 33 17.2C33 16 32.2 15.1 30.5 14.4C29.6 14 29 13.7 29 13.2C29 12.8 29.5 12.4 30.5 12.4C31.4 12.4 32 12.5 32.5 12.7L32.8 12.8L33.5 10.4Z" fill="white" />
      <path d="M37.5 10H39.7L42 22H39.5L39.1 20H35.8L35.2 22H32.5L37.5 10ZM38.3 13.5L37 17.5H38.6L38.3 13.5Z" fill="white" />
      <path d="M17.5 10L14.8 18.7L14.5 17.2C13.9 15.4 12.3 13.5 10.5 12.5L13 22L15.9 22L20.4 10H17.5Z" fill="white" />
      <path d="M12.2 10H7.8L7.7 10.2C11.1 11 13.4 13.1 14.3 15.7L13.3 11C13.1 10.3 12.7 10.1 12.2 10Z" fill="#F7B600" />
    </svg>
  );
}

export function MastercardIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mastercard">
      <rect width="48" height="32" rx="4" fill="#1A1F71" />
      <circle cx="20" cy="16" r="7" fill="#EB001B" />
      <circle cx="28" cy="16" r="7" fill="#F79E1B" />
      <path d="M24 10.3C25.2 11.4 26 13.1 26 15C26 16.9 25.2 18.6 24 19.7C22.8 18.6 22 16.9 22 15C22 13.1 22.8 11.4 24 10.3Z" fill="#FF5F00" />
    </svg>
  );
}

export function AmexIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="American Express">
      <rect width="48" height="32" rx="4" fill="#1674C4" />
      <text x="24" y="19.4" textAnchor="middle" fill="white" fontSize="7.2" fontWeight="800" fontFamily="Arial, sans-serif">AMEX</text>
    </svg>
  );
}

export function PaypalIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="PayPal">
      <rect width="48" height="32" rx="4" fill="#003087" />
      <text x="24" y="19.4" textAnchor="middle" fill="white" fontSize="7.2" fontWeight="700" fontFamily="Arial, sans-serif">PayPal</text>
    </svg>
  );
}

export function ApplePayIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Apple Pay">
      <rect width="48" height="32" rx="4" fill="#000" />
      <path d="M14 12.5C14.4 12 14.6 11.4 14.5 10.8C14 10.8 13.4 11.1 13 11.6C12.6 12 12.4 12.6 12.5 13.2C13 13.2 13.6 12.9 14 12.5Z" fill="white" />
      <path d="M14.5 13.5C13.8 13.5 13.2 13.9 12.8 13.9C12.2 13.9 11.6 13.6 11 13.6C10.1 13.6 9.2 14.1 8.8 15C7.9 16.6 8.6 19 9.5 20.3C9.9 21 10.4 21.7 11 21.7C11.6 21.7 11.8 21.3 12.6 21.3C13.4 21.3 13.5 21.7 14.2 21.7C14.8 21.7 15.2 21 15.6 20.3C16.1 19.5 16.3 18.7 16.3 18.7C16.3 18.6 15 18.1 15 16.8C15 15.7 16 15.1 16.1 15.1C15.5 14.2 14.6 13.5 14.5 13.5Z" fill="white" />
      <text x="20" y="20" fill="white" fontSize="9" fontWeight="600" fontFamily="sans-serif">Pay</text>
    </svg>
  );
}

export function GooglePayIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Google Pay">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#E8E0D8" strokeWidth="1" />
      <path d="M10 16C10 13.8 11.8 12 14 12C15.3 12 16.3 12.5 17 13.2L16.2 14C15.7 13.5 15 13.2 14 13.2C12.5 13.2 11.3 14.5 11.3 16C11.3 17.5 12.5 18.8 14 18.8C15 18.8 15.6 18.4 16 18C16.3 17.7 16.5 17.3 16.5 16.7H14V15.5H17.7C17.7 15.7 17.8 16 17.8 16.2C17.8 17.7 17.2 19 14 19C11.8 19 10 17.2 10 16Z" fill="#4285F4" />
      <path d="M18 13H19.2V19H18V13Z" fill="#34A853" />
      <text x="20" y="18" fill="#5F6368" fontSize="7" fontWeight="600" fontFamily="sans-serif">Pay</text>
    </svg>
  );
}

export function DiscoverIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 32" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Discover">
      <rect width="48" height="32" rx="4" fill="#fff" stroke="#E8E0D8" strokeWidth="1" />
      <text x="21" y="19.4" textAnchor="middle" fill="#231F20" fontSize="6.2" fontWeight="800" fontFamily="Arial, sans-serif">DISCOVER</text>
      <circle cx="38" cy="16" r="4" fill="#F76400" />
    </svg>
  );
}

export default function PaymentIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <VisaIcon className="h-6 w-9 rounded" />
      <MastercardIcon className="h-6 w-9 rounded" />
      <AmexIcon className="h-6 w-9 rounded" />
      <PaypalIcon className="h-6 w-9 rounded" />
      <ApplePayIcon className="h-6 w-9 rounded" />
      <GooglePayIcon className="h-6 w-9 rounded" />
      <DiscoverIcon className="h-6 w-9 rounded" />
    </div>
  );
}
