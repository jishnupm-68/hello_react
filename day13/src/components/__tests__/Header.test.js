import {render, screen} from "@testing-library/react"
import { Provider } from "react-redux"
import Header from "../Header"
import appStore from "../../utils/appStore";
import {BrowserRouter} from "react-router"
import "@testing-library/jest-dom"
it("should load header component with login button", ()=>{
    render(
        <BrowserRouter>
            <Provider store={appStore}>
                <Header />
            </Provider>
        </BrowserRouter>
    )
    const login = screen.getByRole("button",{name:"Login"})
})