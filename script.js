const input = document.querySelector(".search")
const suggestions = document.querySelector(".suggestions")

const endpoint = "https://gist.githubusercontent.com/Miserlou/c5cd8364bf9b2420bb29/raw/2bf258763cdddd704f8ffd3ea9a3e81d25e2c6f6/cities.json"

const cities = []
fetch(endpoint).then(blob => blob.json()).then(data => cities.push(...data))

input.addEventListener("change", displayMatches)
input.addEventListener("keyup", displayMatches)

function findMatches(keyword) {
    return cities.filter(place => {
        const regex = new RegExp()
    })
}

function displayMatches(/*event */) {
    const risultatiDiRicerca = findMatches(input.value) // anche (this.value) (event.target.value)
}