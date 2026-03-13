export type AvatarId = 'avatar1' | 'avatar2' | 'avatar3';
export type GlassesId = 'none' | 'glasses1' | 'glasses2';
export type ShirtId = 'shirt1' | 'shirt2' | 'shirt3';

export type AvatarConfig = {
  avatarId: AvatarId;
  glassesId: GlassesId;
  shirtId: ShirtId;
  hairColor: string;
};

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
  avatarId: 'avatar1',
  glassesId: 'none',
  shirtId: 'shirt1',
  hairColor: '#6d4c41',
};

export const avatars = [
  { id: 'avatar1' as const, label: 'Avatar 1', modelPath: '/assets/avatars/avatar1.glb' },
  { id: 'avatar2' as const, label: 'Avatar 2', modelPath: '/assets/avatars/avatar2.glb' },
  { id: 'avatar3' as const, label: 'Avatar 3', modelPath: '/assets/avatars/avatar3.glb' },
];

export const glassesOptions = [
  { id: 'none' as const, label: 'None', modelPath: null },
  { id: 'glasses1' as const, label: 'Glasses 1', modelPath: '/assets/glasses/glasses1.glb' },
  { id: 'glasses2' as const, label: 'Glasses 2', modelPath: '/assets/glasses/glasses2.glb' },
];

export const shirtOptions = [
  { id: 'shirt1' as const, label: 'Shirt 1', modelPath: '/assets/shirts/shirt1.glb' },
  { id: 'shirt2' as const, label: 'Shirt 2', modelPath: '/assets/shirts/shirt2.glb' },
  { id: 'shirt3' as const, label: 'Shirt 3', modelPath: '/assets/shirts/shirt3.glb' },
];

export const hairPresets = ['#1f1f1f', '#6d4c41', '#bf8b67', '#d8c7a2', '#b00020'];

export const avatarModelPathById = Object.fromEntries(avatars.map((avatar) => [avatar.id, avatar.modelPath])) as Record<AvatarId, string>;
export const glassesPathById = Object.fromEntries(glassesOptions.map((option) => [option.id, option.modelPath])) as Record<GlassesId, string | null>;
export const shirtPathById = Object.fromEntries(shirtOptions.map((option) => [option.id, option.modelPath])) as Record<ShirtId, string>;
