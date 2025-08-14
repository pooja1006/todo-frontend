import axios from 'axios'

const userapi = axios.create({
    baseURL : "http://localhost:4000/auth"
})

export const createUser = async(endpoint,data) => {
    const response = await userapi.post(endpoint,data)
    return response.data
}

export const loginUser = async (endpoint,data) => {
    const response = await userapi.post(endpoint,data)
    return response.data
}

export default userapi