export default function Hero() {
  return (
    <section className="mb-12 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-4xl font-bold tracking-tight mb-4">
          Craft Perfect Photo Editing Prompts
        </h2>
        <p className="text-lg text-muted-foreground mb-6">
          Generate professional, structured prompts for Gemini AI photo editing. Choose from presets,
          customize every detail, and save your favorites for later.
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <div className="flex items-center gap-2 bg-accent/50 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-chart-1 rounded-full"></span>
            <span>Preset Templates</span>
          </div>
          <div className="flex items-center gap-2 bg-accent/50 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-chart-2 rounded-full"></span>
            <span>Advanced Controls</span>
          </div>
          <div className="flex items-center gap-2 bg-accent/50 px-3 py-1.5 rounded-full">
            <span className="w-2 h-2 bg-chart-3 rounded-full"></span>
            <span>Save & Manage</span>
          </div>
        </div>
      </div>
      <div className="relative">
        <img
          src="/assets/generated/hero.dim_1600x900.png"
          alt="Photo editing workspace"
          className="w-full h-auto rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
}
