import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    selectedItems: [],
    itemCounter: 0,
    total: 0,
    checkout: false
}
const cartSlice = createSlice({
    name: "cart", initialState,
    reducers: {
        addItem: (state, action) => {
            if (!state.selectedItems.find(item => item.id === action.payload.id && item.categories === action.payload.categories)) {
                state.selectedItems.push({ ...action.payload, quantity: 1 });
                state.itemCounter += 1;
                state.total = state.selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
            }
            else {
                return state;
            }
        },
        increase: (state, action) => {
            const indexI = state.selectedItems.findIndex(item => item.id === action.payload.id && item.categories === action.payload.categories);
            if (indexI === -1) {
                return state;
            }
            state.selectedItems[indexI].quantity += 1;
            state.itemCounter += 1;
            state.total = state.selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

        },
        decrease: (state, action) => {
            const indexD = state.selectedItems.findIndex(item => item.id === action.payload.id && item.categories === action.payload.categories);
            if (indexD === -1) {
                return state;
            }
            if (state.selectedItems[indexD].quantity === 1) {
                state.selectedItems.splice(indexD, 1);
            }
            else {

                state.selectedItems[indexD].quantity -= 1;
            }
            state.itemCounter -= 1;
            state.total = state.selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

        },
        removeItem: (state, action) => {
            const indexR = state.selectedItems.findIndex(item => item.id === action.payload.id && item.categories === action.payload.categories);
            if (indexR === -1) {
                return state;
            }
            state.itemCounter -= state.selectedItems[indexR].quantity;
            state.selectedItems.splice(indexR, 1);
            state.total = state.selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

        },
        checkout: (state) => {
            state.checkout = true;
            state.itemCounter = 0;
            state.selectedItems = [];
            state.total = 0;
        },
        clear: (state) => {
            state.checkout = false;
            state.itemCounter = 0;
            state.selectedItems = [];
            state.total = 0;
        }

    }
})
export const { addItem, increase, decrease, removeItem, checkout, clear } = cartSlice.actions;
export default cartSlice.reducer;