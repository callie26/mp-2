import {useEffect, useState} from "react";
import Deals from "./components/Deals.tsx";
import type {Deal} from "./interfaces/Deal.ts";
import styled from "styled-components";

const ParentDiv = styled.div`
    width: 80vw;
    margin: auto;
    padding: 1%;
    border: 5px navy solid;
    background-color: steelblue;
    color: mintcream;
    font: normal small-caps bold calc(2px + 2vw) monaco, Monospace;
`;

export default function App() {
    const [data, setData] = useState<Deal[]>([]);

    useEffect(()=>{
        async function fetchData(): Promise<void> {
            const rawData= await fetch("https://www.cheapshark.com/api/1.0/deals?storeID=1");
            const results: Deal[] = await rawData.json();
            setData(results);
        }
        fetchData()
            .then(()=>console.log("everything is good"))
            .catch((e: Error)=>console.log("There was the error: " + e));
    }, [data.length]);
    return (
        <ParentDiv>
            <h1> Steam Deals</h1>
            <Deals data={data}/>
        </ParentDiv>
    );
}
