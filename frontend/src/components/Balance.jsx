export function Balance({balance}){
    return <div className="m-5 flex flex-col">
        <div className="font-bold text-sm sm:text-xl">Your balance Rs: {balance}</div>
        <div className="font-bold text-sm sm:text-xl mt-4 sm:mt-8">Users</div>
    </div>
}