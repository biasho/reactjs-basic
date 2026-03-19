const initState = {
    users: [
        { id: 'id1', name: 'user1' },
        { id: 'id2', name: 'user2' }
    ],
    posts: []
}
const rootReducer = (state = initState, action) => {
    switch (action.type) {
        case 'DELETE_USER':
            console.log('delete user', action);
            let users = state.users
            users = users.filter(item => item.id !== action.payload.id)
            return ({
                ...state, users
            });
        case 'CREATE_USER':
            let id = Math.floor(Math.random() * 1000)
            let user = { id: id, name: `random ${id}` }

            return ({
                ...state, users: [...state.users, user]
            });
        default:
            return state;
    }


}
export default rootReducer