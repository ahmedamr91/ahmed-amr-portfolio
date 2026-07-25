document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("downloadPdf")
        .addEventListener("click", () => {
            window.print();
        });
});