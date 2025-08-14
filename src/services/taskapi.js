import axios from "axios";

const API_URL =
  window.location.hostname === 'localhost'
    ? 'http://localhost:8080'
    : process.env.REACT_APP_API_URL;

const taskapi = axios.create({
  baseURL: `${API_URL}/tasks`
});

export const getAllTasks = async () => {
    const token = localStorage.getItem('token'); 
    const response = await taskapi.get('/',{
        headers: {
            Authorization: `Bearer ${token}` 
        }
    });
    return response.data
}

export const createTask = async (title) => {
  
    try {
        const token = localStorage.getItem('token');
        console.log('Sending request:', { title }, token);

        const response = await taskapi.post(
            '/',
            { title },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        );

        return response.data;
    } catch (err) {
        console.error('Error creating task:', err.response?.data || err.message);
        throw err;
    }
};

export const deleteTask = async (id) => {
    try{
        const token = localStorage.getItem('token')
            const response = await taskapi.delete(`/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }
        )
        return response.data
    }catch(err){
        console.log('Error deleting task',err.response?.data || err.message);
    }
}

export const updateTask = async (id,data) => {
    try{
        const token = localStorage.getItem('token')
        const response = await taskapi.put(`/${id}`,data,{
            headers: {
                Authorization : `Bearer ${token}`,
                "Content-Type": 'application/json'
            }
        })
        return response.data
    }catch(err){
        console.log('error in upadting task', err.message);
    }
}


export default taskapi