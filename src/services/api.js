import axios from 'axios'

const API_BASE_URL = '/api'

export const metroAPI = {
  getStations: () => axios.get(`${API_BASE_URL}/stations`),
  getRoute: (from, to) => axios.post(`${API_BASE_URL}/route`, { origin: from, destination: to }).then(res => res.data),
  getFare: (from, to, passengerType, journeyType) => 
    axios.get(`${API_BASE_URL}/fare?from=${from}&to=${to}&passengerType=${passengerType}&journeyType=${journeyType}`),
  getStationDetails: (id) => axios.get(`${API_BASE_URL}/station/${id}`),
}