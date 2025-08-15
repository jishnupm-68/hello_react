import Body from "../Body";
import {render, screen} from "@testing-library/react";
import "@testing-library/jest-dom";
import MockData from "../../mock/MockData.json"
import {act } from "react-dom"

global.fetch =jest.fn(()=>{
    return Promise.resolve({
        json: ()=>{
            return Promise.resolve(MockData)
        }

    })
})
 
ItemList("should render the body component with searech button", async()=>{

    await act (async () =>render(<Body />))

})
