import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8001/api/v1",
    withCredentials: true,
    timeout: 60000
  })

const apiAi = axios.create({
    baseURL: "http://localhost:8000",
    withCredentials: true,
    timeout: 120000
  })

export {api, apiAi}