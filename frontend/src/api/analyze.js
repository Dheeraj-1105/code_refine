import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000';

export async function analyzeCode(code, language = 'auto') {
    const response = await axios.post(`${API_BASE}/analyze`, {
        code,
        language,
    });
    return response.data;
}
