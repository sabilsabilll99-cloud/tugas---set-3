function cekGithub() {
    let imputan = document.getElementById('username').value.trim();
    let info = document.getElementById('info');
    let hasil = document.getElementById('hasil');

    if (!imputan) return;

    // 1. Kondisi Loading
    info.innerText = "tunggu sebentar ya...";
    hasil.style.display = "none";

    // Panggil API GitHub
    fetch(`https://api.github.com/users/${imputan}`)
        .then(res => {
            // 2. Kondisi Error / 404
            if (!res.ok) throw new Error("wah, akunnya gak ketemu!");
            return res.json();
        })
        .then(data => {
            // 3. Kondisi Berhasil Tampil Data
            info.innerText = "";
            document.getElementById('avatar').src = data.avatar_url;
            document.getElementById('nama').innerText = data.name || data.login;
            document.getElementById('bio').innerText = data.bio || "nggak ada bio.";
            document.getElementById('repo').innerText = data.public_repos;
            document.getElementById('link').href = data.html_url;
            
            hasil.style.display = "block";
        })
        .catch(err => {
            info.innerText = err.message;
            hasil.style.display = "none";
        });
}