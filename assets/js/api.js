async function fetchProfileData () {
    try {
        const url = "assets/data/profile.json"
        const response = await fetch(url)
        const fetchingData = await response.json()
        return fetchingData;
    } catch (error) {
        console.error("Erro ao buscar dados: ", error)
    }
}