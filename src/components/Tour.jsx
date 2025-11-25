import React,{useState} from "react";
const Tour = ({title,price,info,image,id,onDelete}) =>
{
 

 
    const [readMore, setReadMore] = useState(false);

    const handleReadMore = () =>
    {
        setReadMore(!readMore);
    }

    const handleClick = (id) =>
    {
        onDelete(id);
    }
    return (
        <article className="tour">
            <div className="img-container">
            <img src={image} alt={title} />
            <span className="tour-price">{price}</span>
            </div>
            <div className="tour-info">
                <h4>{title}</h4>
                <p>{readMore ? info : `${info.substring(0, 200)}...`} <a href="#" className="read-link" onClick={handleReadMore}>{ readMore?'Read More':'Show Less'}</a></p>
                <button className="delete-btn" onClick={()=>handleClick(id)}>Not interested</button>
            </div>
          </article>
    )
}
export default Tour;