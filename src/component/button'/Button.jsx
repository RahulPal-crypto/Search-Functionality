import {useNavigate} from 'react-router-dom';
export function Button ({id}) {
    const navigate = useNavigate();
    return(
        <>
        <button 
        onClick={( ()=>navigate(`/info/${id}`))}
        className="p-1 w-40 h-10 text-xl font-medium border shadow-amber-100 rounded-xl bg-green-500">Info....</button>
        </>
    )
}