const modal = document.querySelector(".modal");
const btnOpen = document.querySelector("#btn-open");
const btnClose = document.querySelector("#btn-close")

function openModal () {
    modal.showModal();
}

function closeModal () {
    modal.close();
}

btnOpen.addEventListener("click", openModal);
btnClose.addEventListener("click", closeModal);