import api from "../services/api";

export const obtenirProduits = async () => {
    const response = await api.get("/produits");
    return response.data;
};