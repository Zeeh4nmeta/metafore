import { Button } from '@metafore/ui';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="max-w-5xl w-full space-y-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Metafore Design System
        </h1>

        <p className="text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
          A modern, accessible design system built with React 19, Tailwind v4, and TypeScript.
          From Figma to production-ready components in minutes.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Button variant="primary" size="md">
            Primary Button
          </Button>

          <Button variant="secondary" size="md">
            Secondary Button
          </Button>

          <Button variant="outline" size="md">
            Outline Button
          </Button>
        </div>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Button variant="primary" size="sm">
            Small
          </Button>

          <Button variant="primary" size="md">
            Medium
          </Button>

          <Button variant="primary" size="lg">
            Large
          </Button>
        </div>
      </div>
    </main>
  );
}
