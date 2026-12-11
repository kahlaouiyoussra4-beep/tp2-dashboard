
const graphiqueInscriptions = document.querySelector("#graph-inscriptions");

if(graphiqueInscriptions){
new Chart(document.querySelector("#graph-inscriptions"), {
type: "line",
    data: {
    labels: [ "Sept.", "Oct.", "Nov.", "Déc."],
    datasets: [{ label: "Inscriptions", data: [32, 45, 28, 19], borderColor: "#315C68",
            backgroundColor: "rgba(49, 92, 104, 0.15)",
            fill: true,
            tension: 0.3 }]
    },
    options: { responsive: true, maintainAspectRatio: false }
});
}

const graphiqueFilieres = document.querySelector("#graph-filieres");
if(graphiqueFilieres){
    new Chart(graphiqueFilieres, {
type: "doughnut",

    data: {
        labels: [
            "Développement Digital",
            "Réseaux",
            "Gestion",
            "Analytique"
        ],

        datasets: [{
            label: "Étudiants",
            data: [48, 30, 26, 20],
            backgroundColor: [
                "#315C68",
                "#D58B63",
                "#8DAE9B",
                "#E4C66B"
            ]
        }]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

}