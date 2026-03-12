export async function fetchListings(cidade) {
  const res = await fetch(`http://localhost:3000/${cidade}`)

  if (!res.ok)
    throw new Error(`Erro ao buscar listagens de ${cidade}`)

  return await res.json()
};

export const formatName = (name) => {
  if (!name) 
    return '';
  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
};