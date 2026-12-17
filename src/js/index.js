import { fetchGitHubUser, fetchGitHubUserRepos } from "./api.js";
import { showLoading, showUserProfile, showError } from "./dom.js";

const inputSearch = document.getElementById("input-search");
const btnSearch = document.getElementById("btn-search");
const profilesResults = document.querySelector(".profile-results");


async function buscarUsuario() {
    const userName = inputSearch.value.trim();

    if (!userName) {
        alert("Digite um usuário do GitHub");
        return;
    }

    showLoading(profilesResults);

    try {
        const userData = await fetchGitHubUser(userName);
        const userRepos = await fetchGitHubUserRepos(userName);

        showUserProfile(profilesResults, userData, userRepos);

    } catch (error) {
        console.error(error);
        showError(profilesResults, error.message);

    } finally {
        inputSearch.value = "";
    }
}

// Clicar no botão
btnSearch.addEventListener("click", buscarUsuario);

// Apertar Enter
inputSearch.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        buscarUsuario();
    }
});
