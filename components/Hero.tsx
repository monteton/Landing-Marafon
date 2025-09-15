import React from 'react';
import { CTAButton } from './CTAButton';

export const Hero: React.FC = () => {
    return (
        <header className="relative min-h-screen flex items-center justify-center text-center text-text-primary px-4 overflow-hidden">
            <div className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}></div>
            <div className="absolute inset-0 bg-background bg-opacity-80 z-10"></div>
            
            <div className="relative z-20 flex flex-col items-center animate-fade-in-up">
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-tight drop-shadow-lg text-secondary mb-4">
                    Старт 29 сентября 2025
                </h2>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-tight drop-shadow-lg">
                    <span className="block text-primary">Лучшая Версия</span>
                    <span className="block">Себя</span>
                </h1>
                <p className="mt-6 text-xl md:text-2xl max-w-2xl font-light text-text-secondary drop-shadow-md">
                    Хватит откладывать жизнь на потом!
                </p>
                <div className="mt-8">
                    <CTAButton text="Начать трансформацию" href="#purchase-1" size="large" />
                </div>
                <p className="mt-8 text-lg text-text-primary font-bold border-2 border-primary px-6 py-3 rounded-lg shadow-lg bg-background/70">
                    Уже более <span className="text-accent-2 text-2xl">1500</span> участниц получили результат
                </p>
            </div>
        </header>
    );
};