function gerakKeBawah() {
    const elemen = document.querySelector('.tooltip');
    elemen.style.top = '100px';

    setTimeout(() => {
        document.getElementById("mesej").style.display = "block";
    }, 600);
}
