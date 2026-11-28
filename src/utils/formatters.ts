export function formatPokemonId(id: number): string {
  return `#${String(id).padStart(3, '0')}`;
}

export function capitalize(text: string): string {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).replace(/-/g, ' ');
}