export function Input({placeholder,onChange,value}){
    return <div>
         <input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type="text"
        className="w-full px-2 py-1 border-1 border-gray-400 "
      />
    </div>
}