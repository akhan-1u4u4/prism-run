document.addEventListener(
    "keydown",
    event => {

        if (event.code === "Space") {
            jumpPlayer();
        }

        if (event.code === "KeyF") {
            fireWeapon();
        }
    }
);
