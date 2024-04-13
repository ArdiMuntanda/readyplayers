import React from 'react'; 
import { Link } from 'react-router-dom';

function LinkList(props) {
    return (
        <ul className='m-5 sm:w-[30%]'>
            <h3 className='font-bold text-md '>{props.title}</h3>

            {props.link.map((link,index) => <li key={index} className='sm:mt-2 mt-1.5 hover:text-turquoise '><Link to={link.url}>{link.text}</Link></li>
                
            )}
        </ul>
    ); 
}

export default LinkList; 