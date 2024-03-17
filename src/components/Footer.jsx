import React from 'react'; 
import LinkList from '../components/LinkList';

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
            {text: 'réserver Maintenant', url: 'reservations'},
            {text: 'Become a Sponsor', url: '#'},
        ]} />
            </div>
            <h3 className='text-center font-bold text-lg my-3'>Suivez-nous sur les réseaux sociaux</h3>
            <section className='flex justify-center w-[85%] sm:w-[70%] m-auto '>
                <img src="../images/icons/instagram.png" className='w-[10%] sm:w-[40px] mx-8 mb-8 cursor-pointer' />
                <img src="../images/icons/facebook.png" className='w-[10%] sm:w-[40px] mx-8 mb-8 cursor-pointer' />
                <img src="../images/icons/whatsapp.png" className='w-[10%] sm:w-[40px] mx-8 mb-8 cursor-pointer' />
            </section>
        </footer>
    ); 
}

export default Footer; 