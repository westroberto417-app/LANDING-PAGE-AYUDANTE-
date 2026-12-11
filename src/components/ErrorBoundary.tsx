import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F2E5C6] p-6 text-[#1D1712] dark:bg-[#1A1410] dark:text-[#F4EDE2]">
          <div className="card-3d max-w-md rounded-2xl p-6 text-center sm:p-8">
            <h1 className="font-serif text-2xl font-bold text-[#1E3A8A] dark:text-[#FDE68A]">
              Ocurrió un inconveniente inesperado
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A3B28] dark:text-[#C9B9A6]">
              No pudimos completar esta operación en este momento. Recargue la página para continuar
              navegando con normalidad.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 min-h-11 cursor-pointer rounded-lg border border-[#172554] border-b-[3px] bg-[#1E3A8A] px-6 py-2 text-sm font-bold text-white shadow-md hover:bg-[#172554] dark:border-[#7C2D12] dark:bg-[#B45309] dark:hover:bg-[#92400E]"
            >
              Recargar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
