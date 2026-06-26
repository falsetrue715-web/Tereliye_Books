// Ini contoh sederhana menggunakan localStorage untuk simpan status login
document.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Contoh login sederhana (cek username dan password)
    if (username === "user1" && password === "password123") {
        localStorage.setItem('loggedIn', 'true');
        window.location.href = 'home.html'; // Redirect ke home setelah login
    } else {
        alert("Username or password is incorrect");
    }
});

// Pada halaman home.html
if (localStorage.getItem('loggedIn') !== 'true') {
    window.location.href = 'login.html'; // Redirect ke login kalau belum login
}
