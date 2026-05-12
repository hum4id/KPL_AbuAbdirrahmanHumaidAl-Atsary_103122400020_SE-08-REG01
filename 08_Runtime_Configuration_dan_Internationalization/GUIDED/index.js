require("dotenv").config();

async function ambilDataApi() {
    try {
        const endpoint = process.env.BASE_API;
        const response = await fetch(endpoint, {
            headers: {
                Accept: "application/json",
            },
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

ambilDataApi();