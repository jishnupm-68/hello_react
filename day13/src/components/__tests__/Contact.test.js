import {render, screen} from "@testing-library/react"
import  "@testing-library/jest-dom"
import Contact from '../Contact'

describe("group test cases about contact component",()=>{
    test("should load contact us component", ()=>{
    render(<Contact />);

    const heading = screen.getByRole("heading");
    //assertion
    expect(heading).toBeInTheDocument();
})

test("should load button in the contact page",()=>{
    render(<Contact />)
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument()
})

test("checking 4 paragraphs in the contact page",()=>{
    //render
    render(<Contact />);
    //querying
    const paragraphs = screen.getAllByRole("paragraph");
    //assertion
    expect(phone).toBeInTheDocument()
})
})


//test cases flow ---> render=>querying=>Assertion