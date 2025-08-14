import {configureStore} from "@reduxjs/toolkit"
import cartSlice from './cartslice'

const appStore = configureStore({
    reducer:{
        cart: cartSlice
    }
});


export default appStore