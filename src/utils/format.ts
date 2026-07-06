/**
 * Formate un nombre en prix FCFA lisible
 * Ex: 850000 → "850 000 FCFA"
 */
export const formatPrice = (price: number): string => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' FCFA';
};

/**
 * Formate une date en format lisible
 */
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
};

/**
 * Formate un téléphone
 */
export const formatPhone = (phone: string): string => {
  return phone;
};

/**
 * Retourne le label d'un type de bien
 */
export const getPropertyTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    studio: 'Studio',
    apartment: 'Appartement',
    villa: 'Villa',
    house: 'Maison',
    land: 'Terrain',
  };
  return labels[type] || type;
};