import { AvatarId, avatars } from '../data/avatars';

type AvatarSelectorProps = {
  selectedAvatarId: AvatarId;
  onSelect: (avatarId: AvatarId) => void;
};

export function AvatarSelector({ selectedAvatarId, onSelect }: AvatarSelectorProps) {
  return (
    <section className="panel">
      <h2>Choose Avatar</h2>
      <div className="avatar-grid">
        {avatars.map((avatar) => (
          <button
            key={avatar.id}
            type="button"
            className={`avatar-card ${selectedAvatarId === avatar.id ? 'selected' : ''}`}
            onClick={() => onSelect(avatar.id)}
          >
            <span className="avatar-card-title">{avatar.label}</span>
            <span className="avatar-card-id">{avatar.id}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
