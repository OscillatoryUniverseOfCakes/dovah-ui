export const metadata = { title: "License — Dovah UI" };

export default function LicensePage() {
  return (
    <div className="docs-wrap docs-prose">
      <h1>License</h1>
      <p className="docs-lead">
        Released under the MIT License. You can copy, modify, and use these components freely in
        personal, open-source and commercial projects.
      </p>
      <pre>{`MIT License

Copyright (c) 2026 Dovah UI contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`}</pre>
      <p>
        The fonts (Cinzel, Oswald, Spectral, Share Tech Mono) are loaded from Google Fonts and carry
        their own OFL licenses. Radix UI primitives are MIT.
      </p>
    </div>
  );
}