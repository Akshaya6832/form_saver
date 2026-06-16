console.log("========== EXTENSION LOADED ==========");

document.addEventListener(
    "click",
    function(event) {
        console.log("CLICK DETECTED:", event.target);
    },
    true
);

document.addEventListener(
    "submit",
    function(event) {

        console.log("========== FORM DETECTED ==========");

        event.preventDefault();

        const formData = new FormData(event.target);

        for (const [name, value] of formData.entries()) {
            console.log(name + " : " + value);
        }
    },
    true
);