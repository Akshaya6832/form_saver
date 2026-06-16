console.log("========== EXTENSION LOADED ==========");

document.addEventListener(
    "submit",
    function(event) {

        console.log("========== FORM DETECTED ==========");

        event.preventDefault();

        const formData = new FormData(event.target);

        const data = {};

        for (const [name, value] of formData.entries()) {
            data[name] = value;
            console.log(name + " : " + value);
        }

        const submission = {
            url: window.location.href,
            timestamp: new Date().toISOString(),
            data: data
        };

        chrome.storage.local.get(["submissions"], function(result) {

            const submissions = result.submissions || [];

            submissions.push(submission);

            chrome.storage.local.set({
                submissions: submissions
            }, function() {

                console.log("========== FORM SAVED ==========");
                console.log(submission);

            });

        });

    },
    true
);