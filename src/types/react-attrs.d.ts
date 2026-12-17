// StringTune is driven by plain HTML attributes. Hyphenated ones (string-split, string-id, …)
// are accepted by TSX automatically; the bare `string` attribute needs declaring.
import 'react';

declare module 'react' {
  interface HTMLAttributes<T> {
    string?: string;
  }
  interface SVGAttributes<T> {
    string?: string;
  }
}
