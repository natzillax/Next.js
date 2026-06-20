function Card(props) {
    console.log(props)
    const { imgUrl, title, description, children } = props

    // 🚨 สยบบั๊กติ่งเกิน
    if (!title && !description && !imgUrl) {
        return null;
    }

    const className = {
        card: 'movie-card flex flex-row rounded-2xl shadow-md overflow-hidden bg-white max-w-2xl mb-4',
        img: 'w-36 h-full object-cover',
        cardBody: 'card-body flex flex-col justify-between flex-1 p-6 text-left',
        title: 'text-lg font-bold mb-2 text-black text-left',
        description: 'text-sm text-gray-400 text-left mb-4',
        cardButton: 'card-button flex justify-end gap-2',
        button: 'bg-indigo-600 hover:bg-pink-300 text-sm text-white font-semibold px-6 py-2 rounded-lg shadow transition',
        deleteButton: 'bg-red-500 hover:bg-red-600 text-sm text-white font-semibold px-4 py-2 rounded-lg shadow transition' // 🌟 แก้ไขตรงนี้
    }

    return (
        <div className={className.card}>
            {imgUrl && <img src={imgUrl} className={className.img} alt={title} />}
            
            <div className={className.cardBody}>
                <div>
                    <h3 className={className.title}>{title}</h3>
                    <p className={className.description}>{description}</p>
                    {children}
                </div>
                
                {/* 🌟 วางปุ่มให้อยู่ในโซนปุ่มด้านล่าง */}
                <div className={className.cardButton}>
                    <button className={className.button}>Watch</button>
                    <button className={className.deleteButton}>Delete</button>
                </div>
            </div>
        </div>
    );
}
export default Card