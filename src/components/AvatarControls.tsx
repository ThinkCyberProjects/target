import { AvatarConfig, GlassesId, ShirtId, glassesOptions, hairPresets, shirtOptions } from '../data/avatars';

type AvatarControlsProps = {
  config: AvatarConfig;
  onConfigChange: (nextConfig: AvatarConfig) => void;
  onReset: () => void;
  onSave: () => void;
};

export function AvatarControls({ config, onConfigChange, onReset, onSave }: AvatarControlsProps) {
  return (
    <section className="panel">
      <h2>Customize</h2>

      <label className="control-group">
        <span>Glasses</span>
        <select
          value={config.glassesId}
          onChange={(event) => onConfigChange({ ...config, glassesId: event.target.value as GlassesId })}
        >
          {glassesOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="control-group">
        <span>Shirt</span>
        <select
          value={config.shirtId}
          onChange={(event) => onConfigChange({ ...config, shirtId: event.target.value as ShirtId })}
        >
          {shirtOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <div className="control-group">
        <span>Hair color</span>
        <div className="color-row">
          {hairPresets.map((preset) => (
            <button
              key={preset}
              type="button"
              className={`color-swatch ${config.hairColor.toLowerCase() === preset.toLowerCase() ? 'selected' : ''}`}
              style={{ backgroundColor: preset }}
              onClick={() => onConfigChange({ ...config, hairColor: preset })}
              aria-label={`Select hair color ${preset}`}
            />
          ))}
          <input
            type="color"
            value={config.hairColor}
            onChange={(event) => onConfigChange({ ...config, hairColor: event.target.value })}
            aria-label="Choose custom hair color"
          />
        </div>
      </div>

      <div className="button-row">
        <button type="button" onClick={onReset}>
          Reset
        </button>
        <button type="button" className="primary" onClick={onSave}>
          Save Configuration
        </button>
      </div>
    </section>
  );
}
