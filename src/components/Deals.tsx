import type {Deal} from "../interfaces/Deal.ts";
import styled from "styled-components";

const AllDealsDiv = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    justify-content: space-evenly;
    background-color: steelblue;
`;

const SingleDealDiv = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 2%;
    margin: 2%;
    background-color: lightsteelblue;
    color: midnightblue;
    border: 3px navy solid;
    font: normal small-caps bold calc(2px + 1.2vw) monaco, Monospace;
    text-align: center;
`;

const StyleImg = styled.img`
    width: 100%;
    height: auto;
    object-fit: cover;
`;



export default function Deals(props: {data: Deal[]}){
    return (
        <AllDealsDiv>
            {
                props.data.map((deal: Deal)=>
                <SingleDealDiv key={deal.dealID}>
                    <StyleImg src={deal.thumb} alt={deal.title}/>
                    <div>
                    <h2>Title: {deal.title}</h2>
                    <h3>Deal Rating: {deal.dealRating}</h3>
                    <h3>Steam Rating: {deal.steamRatingPercent}%</h3>
                    </div>
                </SingleDealDiv>
                )
            }
        </AllDealsDiv>
    )
}