import { useState, useEffect } from "react";


function useFetchUsers(apiUrl) {
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);


useEffect(() => {
fetch(apiUrl)
.then((res)=>{
    if(!res.ok){
        throw new Error("failed to fetch");
    }
    return res.json();})
   .then((data)=>{
    setData(data);
    setLoading(false);
})
.catch((err)=>{
    setError(err.message);
    setLoading(false);
});

},[apiUrl]);
return { data, loading, error };

}


export default useFetchUsers;