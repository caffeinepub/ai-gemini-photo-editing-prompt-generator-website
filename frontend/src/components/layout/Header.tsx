import LoginButton from '../auth/LoginButton';

export default function Header() {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between max-w-7xl">
        <div className="flex items-center gap-3">
          <img
            src="/assets/generated/logo.dim_512x512.png"
            alt="Logo"
            className="h-10 w-10 object-contain"
          />
          <div>
            <h1 className="text-xl font-bold tracking-tight">Gemini Prompt Studio</h1>
            <p className="text-xs text-muted-foreground">AI Photo Editing Prompts</p>
          </div>
        </div>
        <LoginButton />
      </div>
    </header>
  );
}
