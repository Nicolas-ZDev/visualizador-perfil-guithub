// src/js/dom.js

export function showLoading(container) {
    container.innerHTML = `<div class="loading">Carregando usuário...</div>`;
}



export function showUserProfile(container, userData, userRepos) {

    const repositoriesHTML = userRepos && userRepos.length > 0 ? userRepos.map(repo => `
    <a href="${repo.html_url}" target="_blank">
        <div class="repository-card">
            <h3>${repo.name}</h3>
            <div class="repository-stats">
                <span>⭐ <strong>Stars: ${repo.stargazers_count}</strong></span>
                <span>🍴 <strong>Forks: ${repo.forks_count}</strong></span>
                <span>👀 <strong>Watchers: ${repo.watchers_count}</strong></span>
                <span>💻 <strong>Language: ${repo.language || 'Não informado'}</strong></span>
            </div>
           
        
        </div>
    </a>
    `
    ).join("") : `<p>Nenhum repositório encontrado.</p>`;

    container.innerHTML = `
        <div class="profile-card">
            <img src="${userData.avatar_url}" alt="Foto de perfil de ${userData.name}" class="profile-avatar">
            <div class="profile-info">
                <h2>${userData.name || userData.login}</h2>
                <p>${userData.bio || 'Não possui bio 😔.'}</p>
            </div>
        </div>
        <div class="profile-counters">
            <div class="followers">
                <h4>👥 Seguidores</h4>
                <span>${userData.followers}</span>
            </div>
            <div class="following">
                <h4>👥 Seguindo</h4>
                <span>${userData.following}</span>
            </div>
        </div>
        <div class="profile-repositories">
            <h2>Repositórios</h2>
            <div class="repositorios">
                ${repositoriesHTML}
            </div>
        </div>
    `;
}

export function showError(container, message) {
    container.innerHTML = "";
    alert(message);
}
