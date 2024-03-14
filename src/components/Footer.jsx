import React from 'react'; 
import LinkList from '../components/LinkList';

function Footer() {
    return (
        <footer className='text-white py-8 px-4'>
            <LinkList title='Basketball Clash' link={[
        {text: 'Tournaments', url: '/events'},
        {text: 'Teams', url: '/teams'},
        {text: 'Rankings', url: '#'},
    ]} />
            <LinkList title='Rejoignez la partie' link={[
        {text: 'Contactez-nous', url: '/contacts/'},
        {text: 'réserver Maintenant', url: 'reservations'},
        {text: 'Become a Sponsor', url: '#'},
    ]} />
            <h3 className='text-center font-bold text-lg my-3'>Suivez-nous sur les réseaux sociaux</h3>
            <section className='flex justify-center w-[85%] sm:w-[70%] m-auto '>
                <img src="../images/icons/instagram.png" className='w-[10%] mx-8 mb-8' />
                <img src="../images/icons/facebook.png" className='w-[10%] mx-8 mb-8' />
                <img src="../images/icons/whatsapp.png" className='w-[10%] mx-8 mb-8' />
            </section>
        </footer>
    ); 
}

export default Footer; 