import { Component, type ReactNode } from 'react';
import { CONTACT_DETAILS } from '../../data/siteContent';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#151515] px-6 text-center text-[#EBE8E2]">
          <img
            src="/brand/os-logo-mark.png"
            alt="OS Group"
            width={160}
            height={65}
            className="mb-6 h-12 w-auto object-contain"
          />
          <h1 className="font-display text-2xl font-semibold">
            OS Group Financial Consulting
          </h1>
          <p className="mt-2 max-w-md text-sm text-[#B4AEA4]">
            A temporary display issue occurred. Reload the page or contact our advisory desk directly via WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="cursor-pointer rounded-lg border border-[#383838] bg-[#2F2F2F] px-5 py-2.5 text-sm font-medium text-[#EBE8E2] hover:border-[#D4AF73]"
            >
              Reload Page
            </button>
            <a
              href={`https://wa.me/${CONTACT_DETAILS.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer rounded-lg bg-[#D4AF73] px-5 py-2.5 text-sm font-semibold text-[#151515] hover:bg-[#E6CB9A]"
            >
              WhatsApp ({CONTACT_DETAILS.phoneDisplay})
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
