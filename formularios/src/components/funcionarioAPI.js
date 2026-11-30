import axios from "axios";

export const buscarDados = async (url) => {
    return await axios
    .get(url.toString())
    .then((response) => response.data);
};