import { createSlice } from '@reduxjs/toolkit'


const userSlice = createSlice({

    name: "user",
    initialState: {
        userData: null
    },

    reducers: {
        setUserData: (state, action) => {
            (action.payload)
            state.userData = action.payload
        },
        setCredits: (state, action) => {
            (action.payload)
            if (state.userData)
                state.userData.credits = action.payload
            return
        }
    }

})

export const { setUserData,setCredits } = userSlice.actions

export default userSlice.reducer