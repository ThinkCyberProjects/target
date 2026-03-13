import { useMemo, useState } from 'react';
import { AvatarConfig, DEFAULT_AVATAR_CONFIG } from '../data/avatars';
import { AvatarSelector } from '../components/AvatarSelector';
import { AvatarScene } from '../components/AvatarScene';
import { AvatarControls } from '../components/AvatarControls';

export function AvatarBuilderPage() {
  const [config, setConfig] = useState<AvatarConfig>(DEFAULT_AVATAR_CONFIG);

  const configJson = useMemo(() => JSON.stringify(config, null, 2), [config]);

  const handleReset = () => setConfig(DEFAULT_AVATAR_CONFIG);

  const handleSave = () => {
    console.log('Saved avatar config:', configJson);
  };

  return (
    <main className="app-layout">
      <header className="header">
        <h1>3D Avatar Builder</h1>
        <p>Select a base avatar and customize glasses, shirt, and hair color.</p>
      </header>

      <div className="content-grid">
        <AvatarSelector selectedAvatarId={config.avatarId} onSelect={(avatarId) => setConfig({ ...config, avatarId })} />

        <section className="panel panel-preview">
          <h2>Preview</h2>
          <AvatarScene config={config} />
          <pre>{configJson}</pre>
        </section>

        <AvatarControls config={config} onConfigChange={setConfig} onReset={handleReset} onSave={handleSave} />
      </div>
    </main>
  );
}
