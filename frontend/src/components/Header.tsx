import React from 'react'
import { Link,useNavigate } from 'react-router-dom'
import { useCont } from '../context/context';

export default function Header() {
    const {isLogin} = useCont();
    const navigate = useNavigate();
    const navToHome = () => {
        navigate("/");
    }
    return (
        <>
        <div>
            <header className=' fixed top-0 right-0 left-0 z-50 flex px-5 py-2 justify-between items-center bg-gradient-to-b from-gray-800 via-gray-600 to-gray-800'>
                <h1 onClick={navToHome} className='cursor-pointer text-white font-bold'> Task Management</h1>
                {isLogin ? (
                    <Link to="/logout" className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Logout</Link>
                ) : (
                    <Link to="/login" className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Login</Link>
                )}
            </header>
        </div>
        </>
    )
}