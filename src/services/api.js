const API_BASE = 'https://jhonatanwll.github.io/aula_api_restaurante';

export const getPratos = async () => {
  try {
    const response = await fetch(`${API_BASE}/pratos.json`);
    if (!response.ok) throw new Error('Erro ao buscar pratos');
    return await response.json();
  } catch (error) {
    console.error('Erro na API:', error);
    return [];
  }
};

export const getPratoById = async (id) => {
  try {
    const response = await fetch(`${API_BASE}/pratos/${id}.json`);
    if (!response.ok) throw new Error('Erro ao buscar prato');
    return await response.json();
  } catch (error) {
    console.error('Erro na API:', error);
    return null;
  }
};

export const getCategorias = async () => {
  try {
    const response = await fetch(`${API_BASE}/categorias.json`);
    if (!response.ok) throw new Error('Erro ao buscar categorias');
    return await response.json();
  } catch (error) {
    console.error('Erro na API:', error);
    return [];
  }
};
