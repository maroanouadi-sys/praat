import { Component, type ReactNode } from 'react';

/** Si vuelve a fallar antes de este tiempo, reintentar solo no sirve: se pregunta a la persona. */
const AGAIN_MS = 10_000;

type Props = { children: ReactNode; fallback: (retry: () => void) => ReactNode };

/** Red de seguridad de una pantalla. El primer fallo se arregla solo, montándola de nuevo; si se repite, ofrece salir. */
export class Guard extends Component<Props, { failed: boolean }> {
  state = { failed: false };
  private last = -Infinity;

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    const now = Date.now();
    if (now - this.last > AGAIN_MS) this.retry();
    this.last = now;
  }

  retry = () => this.setState({ failed: false });

  render() {
    return this.state.failed ? this.props.fallback(this.retry) : this.props.children;
  }
}
