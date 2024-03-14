import React from 'react'; 
import { Link } from 'react-router-dom';

function LinkList(props) {
    return (
        <ul className='mt-5'>
            <h3 className='font-bold text-md '>{props.title}</h3>

            {props.link.map((link,index) => <li key={index}><Link to={link.url}>{link.text}</Link></li>
                
            )}
        </ul>
    ); 
}

export default LinkList; 