import { createContext, useState } from 'react';

export const FavoritosContext = createContext();

export const FavoritosProvider = ({ children }) => {
  const [favoritos, setFavoritos] = useState([]);

  const adicionarFavorito = (prato) => {
    setFavoritos((prev) => {
      // Verificar se já existe
      const existe = prev.some((fav) => fav.id === prato.id);
      if (existe) {
        return prev.filter((fav) => fav.id !== prato.id);
      }
      return [...prev, prato];
    });
  };

  const removerFavorito = (id) => {
    setFavoritos((prev) => prev.filter((fav) => fav.id !== id));
  };

  const isFavorito = (id) => {
    return favoritos.some((fav) => fav.id === id);
  };

  return (
    <FavoritosContext.Provider
      value={{
        favoritos,
        adicionarFavorito,
        removerFavorito,
        isFavorito,
        totalFavoritos: favoritos.length,
      }}
    >
      {children}
    </FavoritosContext.Provider>
  );
};
