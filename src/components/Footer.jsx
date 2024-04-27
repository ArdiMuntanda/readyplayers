import React from 'react'; 
import LinkList from '../components/LinkList';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className='text-white py-8 px-4'>
            <div className='sm:flex justify-around'>

                <LinkList title='Liens utiles' link={[
            {text: 'Accueil', url: '/'},
            {text: 'jeux', url: '/jeux/'},
            {text: 'Compétitions', url: '/competitions/'},
        ]} />
                <LinkList title='Rejoignez la partie' link={[
            {text: 'Contactez-nous', url: '/contacts/'},
            {text: 'Réserver Maintenant', url: 'reservations'}
        ]} />
                <LinkList title='Nos coordonnées' link={[
            {text: '+ 243 893 757 617', url: '/contacts/'},
            {text: 'Readyplayersdrc@gmail.com', url: '/contacts/'},
            {text: "Commune de Mont Ngafula, Avenue Congo N 23, Réference Arrêt LIYOLO sur bypass", url: ''},
        ]} />
            </div>
            <h3 className='text-center font-bold text-lg my-3'>Suivez-nous sur les réseaux sociaux</h3>
            <section className='flex justify-center w-[85%] sm:w-[70%] m-auto '>
                <a href="https://www.instagram.com/ready_players__/">
                    <img src="../images/icons/instagram.png" className='w-[33%] sm:w-[40px] mx-8 mb-8 cursor-pointer' />
                </a>
                <a href="https://web.facebook.com/people/Ready-Players/61556649189322/">
                    <img src="../images/icons/facebook.png" className='w-[33%] sm:w-[40px] mx-8 mb-8 cursor-pointer' />
                </a>
                <a title='+243 893 757 617'>
                    <img src="../images/icons/whatsapp.png" className='w-[33%] sm:w-[40px] mx-8 mb-8 cursor-pointer' />
                </a>
            </section>
        </footer>
    ); 
}

export default Footer; 