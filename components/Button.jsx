export default function Button({ title }) { 
    const className = {
       
        button: 'bg-indigo-400 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition text-center mt-5'
    }

    return (
        
        <button className={className.button}>
            {title}
        </button>
    )
}