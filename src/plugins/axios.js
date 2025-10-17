import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3/',
  headers: {
    Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmODY2MTdmNGU5NzQwZTRjNzI0ZjBkMTFjZmI4Yjg2MyIsIm5iZiI6MTc2MDQ1MDg5NC4yODcwMDAyLCJzdWIiOiI2OGVlNTk0ZTcwNTAwZGVlYjNkNjk3ZmQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.sbC9Ya5EGjFVs-gpJNIXls1yhpAEzn12ZpuflLP1UTs`,
  },
});

export default api;
