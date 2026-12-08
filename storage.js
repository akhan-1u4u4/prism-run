function loadBestScore() {

    return Number(
        localStorage.getItem("prismrun-best")
    ) || 0;
}

function saveBestScore(score) {

    localStorage.setItem(
        "prismrun-best",
        score
    );
}
