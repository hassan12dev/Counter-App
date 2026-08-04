import { useState, useEffect } from "react";

function useFetch(url) {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)


    useEffect(() => {
        setLoading(true)
        setError(null)
        fetch(url)
            .then((res)=>{
                if(!res.ok){
                    throw new Error("Failed to fetch data");
                }
                return res.json()})
            .then((res)=>{setData(res)})
            .catch((err) => {setError(err.message)})
              .finally(() => {
        setLoading(false);
      });
    }, [url])

    return { data, loading, error };

}

export default useFetch;


