import { useState } from "react";
import { env_config } from "../config/Env_Config";

const HomePage=()=>{

    const [loading,setLoading]=useState(false);
    const [joke,setJoke]=useState(null);
    const [isError,setIsError]=useState(false);

    const fetchJoke=async()=>{
        setLoading(true);
        try{
            const response=await fetch(env_config.api);
            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }
            const data=await response.json()
            setIsError(false);
            setJoke(
            data.joke ??
                (data.setup && data.punchline ? `${data.setup} ${data.punchline}` : null)
            );
        }catch(err){
            console.log("error occured")
            setIsError(true);
        }finally{
            setLoading(false);
        }
    }

    return(
    <div className="flex h-screen bg-cyan-50 justify-center items-center">
        <div className="border-none rounded-xl p-10 w-120 shadow-lg bg-white flex flex-col justify-center items-center gap-2">
            <h1 className="font-bold text-2xl">Random Joke</h1>
            <div className="text-sm text-gray-500">Click the button to fetch a fresh one.</div>
            <button className="bg-blue-400 border-none rounded px-2 py-1 text-white" disabled={loading} onClick={fetchJoke}
            >{loading? "Fetching...":"Fetch joke"}</button>
            {
                isError?
                <div className="text-center">
                    <div className="text-red-600 text-sm">Could not fetch a joke. Try again.</div>
                    <button onClick={fetchJoke} className="text-sm text-blue-600 underline">Try again</button>
                </div>
                :
                <div className="text-gray-500 text-sm text-center">{joke? joke: "No joke yet."}</div>
            }
        </div>

    </div>
    )
}

export default HomePage;