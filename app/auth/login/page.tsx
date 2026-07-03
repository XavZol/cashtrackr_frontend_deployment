import Link from 'next/link';
import LoginForm from '@/components/auth/LoginForm'
import type { Metadata } from 'next'

export const metadata : Metadata =  {
    title: "CrashTrackr - Iniciar Sesión",
    description: "CrashTrackr - Iniciar Sesión",
}
export default function LoginPage() {
    return (
        <>  
            <h1 className="font-black text-6xl text-purple-950">Iniciar Sesión</h1>
            <p className="text-3xl font-bold">y controla tus <span className="text-amber-500">finanzas</span></p>
            
            <LoginForm />

            <nav className="mt-10 flex flex-col space-y-4">
                <Link
                    href='/auth/register'
                    className="text-center text-gray-500"
                >
                    ¿No tienes cuenta? Crear Una
                </Link>
            </nav>
        </>
    )
}