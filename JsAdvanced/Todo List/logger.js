export default function logger(reducer) {
    return (prevState, action, args) => {
        console.group(action)
        console.log('Prev State: ', prevState);
        console.log('Action args: ', args);
        const nextState = reducer(prevState,action,args)

        console.log('next Sate', nextState);
        

        return nextState
    }
}