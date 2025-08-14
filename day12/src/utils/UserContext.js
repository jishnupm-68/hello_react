import { createContext } from "react";
import User from "../components/User";

const UserContext = createContext({
    loggedIn :"Default User"
});

export default UserContext;
