import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const axiosInstance = axios.create({
    baseURL: baseURL,
    headers: {
        'Content-Type': 'application/json',
    },
})

async function handleRequest(requestPromise)
{
    try
    {
        const response = await requestPromise
        return {
            status: true,
            number_status: response.status,
            data: response.data,
        }
    }
    catch(error)
    {
      return {
            status: false,
            number_status: error.response ? error.response.status : error,
            data: error.response ? error.response.data : error.message,
        }
    }
}

export function useApi()
{
    const get = (url) => handleRequest(axiosInstance.get(url))
    const post = (url, data) => handleRequest(axiosInstance.post(url, data))
    const put = (url, data) => handleRequest(axiosInstance.put(url, data))
    const patch = (url, data) => handleRequest(axiosInstance.patch(url, data))
    const del = (url) => handleRequest(axiosInstance.delete(url))

    return {
        get,
        post,
        put,
        patch,
        del,
    }
}