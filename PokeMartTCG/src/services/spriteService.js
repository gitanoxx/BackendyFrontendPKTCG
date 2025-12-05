const CARD_IMAGE_BASE = 'https://images.pokemontcg.io';

export const getCardImage = (cardId) => {
  const formattedCardId = cardId.replace('-', '/');
  return `${CARD_IMAGE_BASE}/${formattedCardId}.png`;
};

export const getCardImageHiRes = (cardId) => {
  const formattedCardId = cardId.replace('-', '/');
  return `${CARD_IMAGE_BASE}/${formattedCardId}_hires.png`;
};

export const pokemonCards = [
  { id: 1, name: "Charizard", price: "₽350", cardId: "base1/4", set: "Base Set" },
  { id: 2, name: "Blastoise", price: "₽280", cardId: "base1/2", set: "Base Set" },
  { id: 3, name: "Venusaur", price: "₽260", cardId: "base1/15", set: "Base Set" },
  { id: 4, name: "Pikachu", price: "₽150", cardId: "base1/58", set: "Base Set" },
  { id: 5, name: "Alakazam", price: "₽200", cardId: "base1/1", set: "Base Set" },
  { id: 6, name: "Machamp", price: "₽180", cardId: "base1/8", set: "Base Set" },
  { id: 7, name: "Gyarados", price: "₽220", cardId: "base1/6", set: "Base Set" },
  { id: 8, name: "Vaporeon", price: "₽180", cardId: "base2-28", set: "Base Set 2" },
  { id: 9, name: "Mewtwo", price: "₽450", cardId: "base1/10", set: "Base Set" },
  { id: 11, name: "Eevee", price: "₽120", cardId: "base2/51", set: "Jungle" },
  { id: 12, name: "Raichu", price: "₽220", cardId: "base1/14", set: "Base Set" },
  { id: 13, name: "Nidoking", price: "₽190", cardId: "base1/11", set: "Base Set" },
  { id: 14, name: "Eevee", price: "₽130", cardId: "base5-55", set: "Base Set 2" },
  { id: 15, name: "Eevee", price: "₽140", cardId: "gym2-51", set: "Gym Challenge" }
];